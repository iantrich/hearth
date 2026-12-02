"""Text messages from a BlueBubbles server: the webhook, the backfill and expiring old text.

One ``BlueBubblesRuntime`` per loaded CRM. When the owner switches BlueBubbles on (the
integration's options), Hearth listens on a webhook whose id is a per-CRM secret, and the
BlueBubbles server posts every new message to it. A backfill reads past messages through the
server's REST API. Either way messages land in the review inbox (see ``messages``); Claude
reviews them and logs the conversations worth logging.

Logs hold only exception type names and counts, never a message, an address or the server
password (which BlueBubbles takes in the query string, so a URL is never logged either).
"""

from __future__ import annotations

import asyncio
import logging
from datetime import datetime, timedelta
from typing import TYPE_CHECKING, Any

import aiohttp
from aiohttp import web
from homeassistant.components import webhook
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import CALLBACK_TYPE, HomeAssistant
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.aiohttp_client import async_get_clientsession
from homeassistant.helpers.event import async_track_time_interval
from homeassistant.helpers.network import NoURLAvailableError
from homeassistant.util import dt as dt_util

from .const import (
    CONF_BB_ENABLED,
    CONF_BB_PASSWORD,
    CONF_BB_URL,
    CONF_BB_VERIFY_SSL,
    CONF_WEBHOOK_ID,
    LLM_API_NAME,
)
from .messages import IncomingMessage, parse_message

if TYPE_CHECKING:
    from . import HearthRuntime

_LOGGER = logging.getLogger(__name__)

EXPIRE_EVERY = timedelta(hours=6)
NEW_MESSAGE = "new-message"
PAGE_SIZE = 500
MAX_BACKFILL_MESSAGES = 50_000
MAX_BACKFILL_DAYS = 3_650
REQUEST_TIMEOUT = 60
QUERY_PATH = "/api/v1/message/query"
_QUERY_WITH = ["chat", "chat.participants", "handle", "attachment"]

NOT_CONFIGURED = (
    "Set the BlueBubbles server address and password in Hearth's options (Settings > Devices & "
    "services > Hearth > Configure) before backfilling."
)


class BackfillFailed(HomeAssistantError):
    """The BlueBubbles server could not be read; the message is plain and holds no data."""


def webhook_url(hass: HomeAssistant, webhook_id: str) -> str:
    """The full webhook URL when Home Assistant knows its address, else its path."""
    try:
        return webhook.async_generate_url(hass, webhook_id)
    except NoURLAvailableError:
        return webhook.async_generate_path(webhook_id)


class BlueBubblesRuntime:
    """Receives one CRM's messages and keeps their text from outstaying its welcome."""

    def __init__(self, hass: HomeAssistant, entry: ConfigEntry, runtime: HearthRuntime) -> None:
        self._hass = hass
        self._entry = entry
        self._runtime = runtime
        self._unsubs: list[CALLBACK_TYPE] = []
        self._webhook_id: str | None = None

    @property
    def enabled(self) -> bool:
        return bool(self._entry.options.get(CONF_BB_ENABLED))

    async def async_start(self) -> None:
        """Expire old text now and periodically; listen on the webhook when switched on."""
        await self._expire()
        self._unsubs.append(
            async_track_time_interval(self._hass, self._expire, EXPIRE_EVERY)
        )
        webhook_id = self._entry.data.get(CONF_WEBHOOK_ID)
        if self.enabled and webhook_id:
            webhook.async_register(
                self._hass,
                "hearth_crm",
                f"{LLM_API_NAME} messages",
                webhook_id,
                self._handle_webhook,
                allowed_methods=["POST"],
            )
            self._webhook_id = webhook_id

    async def stop(self) -> None:
        if self._webhook_id is not None:
            webhook.async_unregister(self._hass, self._webhook_id)
            self._webhook_id = None
        while self._unsubs:
            self._unsubs.pop()()

    async def _expire(self, _now: datetime | None = None) -> None:
        try:
            expired = await self._hass.async_add_executor_job(
                self._runtime.service.expire_message_text
            )
        except Exception as err:  # retried on the next interval
            _LOGGER.warning("Could not expire old message text (%s)", type(err).__name__)
            return
        if expired:
            _LOGGER.debug("Dropped the text of %d old messages", expired)

    async def _handle_webhook(
        self, hass: HomeAssistant, webhook_id: str, request: web.Request
    ) -> web.Response:
        try:
            body = await request.json()
        except ValueError:
            return web.Response(status=400)
        if not isinstance(body, dict) or body.get("type") != NEW_MESSAGE:
            return web.Response(status=200)  # other events (read receipts, typing...) are ignored
        message = parse_message(body.get("data"))
        if message is None:
            return web.Response(status=200)
        try:
            await self._store([message])
        except Exception as err:
            _LOGGER.warning("Could not store a BlueBubbles message (%s)", type(err).__name__)
            return web.Response(status=503)
        return web.Response(status=200)

    async def _store(self, messages: list[IncomingMessage], *, reviewed: bool = False) -> int:
        return await self._hass.async_add_executor_job(
            lambda: self._runtime.service.add_messages(messages, reviewed=reviewed)
        )

    async def backfill(self, days: int, *, mark_reviewed: bool = False) -> dict[str, Any]:
        """Fetch the last ``days`` of messages from the server and keep the new ones.

        With ``mark_reviewed`` they only count (their text is dropped at once) instead of
        waiting in the inbox for Claude.
        """
        options = self._entry.options
        url = (options.get(CONF_BB_URL) or "").strip().rstrip("/")
        password = options.get(CONF_BB_PASSWORD) or ""
        if not url or not password:
            raise BackfillFailed(NOT_CONFIGURED)
        after = dt_util.utcnow() - timedelta(days=days)
        session = async_get_clientsession(
            self._hass, verify_ssl=bool(options.get(CONF_BB_VERIFY_SSL, True))
        )
        fetched = added = 0
        offset = 0
        truncated = False
        while True:
            page = await _query(session, url, password, after, offset)
            parsed = [m for m in (parse_message(raw) for raw in page) if m is not None]
            added += await self._store(parsed, reviewed=mark_reviewed)
            fetched += len(page)
            offset += len(page)
            if len(page) < PAGE_SIZE:
                break
            if fetched >= MAX_BACKFILL_MESSAGES:
                truncated = True
                break
        return {"fetched": fetched, "added": added, "truncated": truncated}


async def _query(
    session: aiohttp.ClientSession, url: str, password: str, after: datetime, offset: int
) -> list[Any]:
    """One page of messages sent after ``after``, oldest first."""
    body = {
        "limit": PAGE_SIZE,
        "offset": offset,
        "after": int(after.timestamp() * 1000),
        "sort": "ASC",
        "with": _QUERY_WITH,
    }
    try:
        async with asyncio.timeout(REQUEST_TIMEOUT):
            async with session.post(
                f"{url}{QUERY_PATH}", params={"password": password}, json=body
            ) as resp:
                if resp.status in (401, 403):
                    raise BackfillFailed(
                        "The BlueBubbles server refused the password. Check it in Hearth's options."
                    )
                if resp.status != 200:
                    raise BackfillFailed(
                        f"The BlueBubbles server answered with HTTP {resp.status}."
                    )
                payload = await resp.json(content_type=None)
    except BackfillFailed:
        raise
    except TimeoutError:
        raise BackfillFailed("The BlueBubbles server did not answer in time.") from None
    except (aiohttp.ClientError, ValueError) as err:
        # The exception text can hold the URL, and with it the password: name the type only.
        raise BackfillFailed(
            f"Could not reach the BlueBubbles server ({type(err).__name__}). Check its address."
        ) from None
    data = payload.get("data") if isinstance(payload, dict) else None
    if not isinstance(data, list):
        raise BackfillFailed("The BlueBubbles server sent an answer Hearth does not understand.")
    return data
