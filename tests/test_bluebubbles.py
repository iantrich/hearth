"""BlueBubbles end to end: options, the webhook, backfill, Claude's inbox tools and the counts."""

from __future__ import annotations

from datetime import UTC, datetime, timedelta

import pytest
from homeassistant.auth.const import GROUP_ID_USER
from homeassistant.core import Context
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers import llm
from homeassistant.util import dt as dt_util

from custom_components.hearth_crm.const import (
    CONF_BB_ENABLED,
    CONF_BB_PASSWORD,
    CONF_BB_URL,
    CONF_BB_VERIFY_SSL,
    CONF_WEBHOOK_ID,
    DOMAIN,
    LLM_API_ID,
    TOOL_PREFIX,
)
from custom_components.hearth_crm.llm_base import ToolError

SERVER = "http://bluebubbles.invalid:1234"
DIRECT = "iMessage;-;+15550100101"
GROUP = "iMessage;+;chat42"


@pytest.fixture(autouse=True)
def _custom_integrations(enable_custom_integrations):
    """Let Home Assistant find this integration."""


def context_for(user_id):
    return llm.LLMContext(
        platform="test", context=Context(user_id=user_id), language="en",
        assistant="conversation", device_id=None,
    )


async def run(hass, user, tool, **args):
    api = await llm.async_get_api(hass, LLM_API_ID, context_for(user.id))
    result = await api.async_call_tool(
        llm.ToolInput(tool_name=f"{TOOL_PREFIX}{tool}", tool_args=args)
    )
    return result.data


def bb_message(guid: str, text: str, *, at: datetime, chat: str = DIRECT, mine=False,
               sender="+15550100101", participants=()):
    return {
        "guid": guid,
        "text": text,
        "isFromMe": mine,
        "handle": None if mine else {"address": sender},
        "dateCreated": int(at.timestamp() * 1000),
        "chats": [{
            "guid": chat,
            "style": 43 if ";+;" in chat else 45,
            "displayName": "Book Club" if ";+;" in chat else "",
            "participants": [{"address": a} for a in participants],
        }],
        "attachments": [],
        "associatedMessageType": None,
        "itemType": 0,
    }


async def set_options(hass, entry, **values):
    result = await hass.config_entries.options.async_init(entry.entry_id)
    assert result["type"] is FlowResultType.FORM
    assert "/api/webhook/" in result["description_placeholders"]["webhook_url"]
    result = await hass.config_entries.options.async_configure(
        result["flow_id"],
        {CONF_BB_ENABLED: True, CONF_BB_VERIFY_SSL: True} | values,
    )
    assert result["type"] is FlowResultType.CREATE_ENTRY
    await hass.async_block_till_done()
    return hass.config_entries.async_get_entry(entry.entry_id)


@pytest.fixture
async def crm(hass, add_crm):
    """Robin's CRM with Alex (a phone) and Sam (an email); BlueBubbles switched on."""
    user = await hass.auth.async_create_user("Robin Example", group_ids=[GROUP_ID_USER])
    entry = await add_crm(user)
    service = entry.runtime_data.service

    def build():
        me = service.create("person", {"name": "Robin Example"}, "panel")["id"]
        service.set_settings({"me_person_id": me}, "panel")
        return {
            "alex": service.create(
                "person", {"name": "Alex Example", "phone": "(555) 010-0101"}, "panel"
            )["id"],
            "sam": service.create(
                "person", {"name": "Sam Sample", "email": "sam@example.com"}, "panel"
            )["id"],
        }

    ids = await hass.async_add_executor_job(build)
    entry = await set_options(hass, entry, **{CONF_BB_URL: SERVER, CONF_BB_PASSWORD: "s3cret"})
    return user, ids, entry


async def post(hass_client_no_auth, entry, body):
    client = await hass_client_no_auth()
    return await client.post(f"/api/webhook/{entry.data[CONF_WEBHOOK_ID]}", json=body)


async def test_setup_generates_a_secret_webhook_id(hass, add_crm, hass_admin_user):
    entry = await add_crm(hass_admin_user)
    webhook_id = entry.data[CONF_WEBHOOK_ID]
    assert len(webhook_id) == 64
    await hass.config_entries.async_reload(entry.entry_id)
    await hass.async_block_till_done()
    assert hass.config_entries.async_get_entry(entry.entry_id).data[CONF_WEBHOOK_ID] == webhook_id


async def test_the_webhook_is_closed_until_switched_on(hass, add_crm, hass_admin_user,
                                                       hass_client_no_auth):
    entry = await add_crm(hass_admin_user)
    now = dt_util.utcnow()
    resp = await post(hass_client_no_auth, entry,
                      {"type": "new-message", "data": bb_message("m1", "hi", at=now)})
    inbox = await hass.async_add_executor_job(
        lambda: entry.runtime_data.service.message_inbox(
            limit=10, max_messages=10, include_unknown=True)
    )
    assert inbox["conversations"] == []
    assert resp.status == 200  # Home Assistant answers unknown webhooks without saying so


async def test_options_keep_the_password_when_left_empty(hass, crm):
    _, _, entry = crm
    entry = await set_options(hass, entry, **{CONF_BB_URL: f" {SERVER} "})
    assert entry.options[CONF_BB_PASSWORD] == "s3cret"
    assert entry.options[CONF_BB_URL] == SERVER


async def test_webhook_messages_reach_claude_and_review_drops_the_text(
    hass, crm, hass_client_no_auth
):
    user, ids, entry = crm
    now = dt_util.utcnow().replace(microsecond=0)
    for guid, text, mine in (("m1", "Lunch Thursday?", False), ("m2", "Yes!", True)):
        resp = await post(hass_client_no_auth, entry, {
            "type": "new-message", "data": bb_message(guid, text, at=now, mine=mine)})
        assert resp.status == 200
    # Duplicates, other events and junk are ignored.
    await post(hass_client_no_auth, entry, {
        "type": "new-message", "data": bb_message("m1", "dup", at=now)})
    await post(hass_client_no_auth, entry, {"type": "typing-indicator", "data": {}})
    await post(hass_client_no_auth, entry, {"type": "new-message", "data": {"guid": 3}})

    out = await run(hass, user, "list_message_conversations")
    (convo,) = out["conversations"]
    assert [m["text"] for m in convo["messages"]] == ["Lunch Thursday?", "Yes!"]
    assert convo["participants"][0]["people"] == [{"id": ids["alex"], "name": "Alex Example"}]

    # A message that arrives after the listing is not marked with it.
    later = now + timedelta(seconds=1)
    await post(hass_client_no_auth, entry, {
        "type": "new-message", "data": bb_message("m3", "See you", at=later)})
    marked = await run(hass, user, "mark_conversations_reviewed",
                       conversation_ids=[convo["conversation_id"]])
    assert marked == {"messages_marked": 2, "conversations": 1}
    out = await run(hass, user, "list_message_conversations")
    assert [m["text"] for m in out["conversations"][0]["messages"]] == ["See you"]

    person = await run(hass, user, "get_person", person_id=ids["alex"])
    assert person["message_stats"]["messages_30d"] == 3
    assert person["message_stats"]["messages_total"] == 3

    with pytest.raises(ToolError, match="conversation_ids"):
        await run(hass, user, "mark_conversations_reviewed", conversation_ids=["bogus"])


async def test_messages_are_not_crm_changes(hass, crm, hass_client_no_auth):
    _, _, entry = crm
    repo = entry.runtime_data.repo
    before = await hass.async_add_executor_job(lambda: repo.changes(1)[0].id)
    await post(hass_client_no_auth, entry, {
        "type": "new-message", "data": bb_message("m1", "hi", at=dt_util.utcnow())})
    after = await hass.async_add_executor_job(lambda: repo.changes(1)[0].id)
    assert after == before


async def test_old_text_expires_even_when_never_reviewed(hass, crm, hass_client_no_auth):
    user, _, entry = crm
    await post(hass_client_no_auth, entry, {
        "type": "new-message", "data": bb_message("m1", "hi", at=dt_util.utcnow())})
    service = entry.runtime_data.service
    real_now = service._now
    service._now = lambda: real_now() + timedelta(days=31)
    try:
        assert await hass.async_add_executor_job(service.expire_message_text) == 1
    finally:
        service._now = real_now
    out = await run(hass, user, "list_message_conversations")
    assert out["conversations"] == []


async def test_backfill_pages_through_the_server(hass, crm, aioclient_mock):
    user, ids, entry = crm
    now = dt_util.utcnow()
    page = [
        bb_message(f"b{i}", f"old {i}", at=now - timedelta(days=2), chat=GROUP,
                   sender="sam@example.com", participants=("sam@example.com", "+15550100101"))
        for i in range(3)
    ]
    aioclient_mock.post(f"{SERVER}/api/v1/message/query", json={"status": 200, "data": page})

    result = await hass.services.async_call(
        DOMAIN, "bluebubbles_backfill", {"config_entry_id": entry.entry_id, "days": 7},
        blocking=True, return_response=True,
    )
    assert result == {"fetched": 3, "added": 3, "truncated": False}
    (call,) = aioclient_mock.mock_calls
    assert call[2]["with"] == ["chat", "chat.participants", "handle", "attachment"]
    assert call[1].query["password"] == "s3cret"

    out = await run(hass, user, "list_message_conversations")
    (convo,) = out["conversations"]
    assert convo["is_group"] and convo["chat_name"] == "Book Club"
    assert {p["handle"] for p in convo["participants"]} == {"sam@example.com", "+15550100101"}
    sam = await run(hass, user, "get_person", person_id=ids["sam"])
    alex = await run(hass, user, "get_person", person_id=ids["alex"])
    assert sam["message_stats"]["messages_30d"] == 3
    assert alex["message_stats"]["messages_total"] == 0  # group messages count for the sender


async def test_backfill_marked_reviewed_only_counts(hass, crm, aioclient_mock):
    user, ids, entry = crm
    aioclient_mock.post(f"{SERVER}/api/v1/message/query", json={
        "data": [bb_message("b1", "old", at=dt_util.utcnow() - timedelta(days=40))]})
    await hass.services.async_call(
        DOMAIN, "bluebubbles_backfill",
        {"config_entry_id": entry.entry_id, "days": 60, "mark_reviewed": True},
        blocking=True, return_response=True,
    )
    assert (await run(hass, user, "list_message_conversations"))["conversations"] == []
    alex = await run(hass, user, "get_person", person_id=ids["alex"])
    assert alex["message_stats"]["messages_30d"] == 0
    assert alex["message_stats"]["messages_365d"] == 1


@pytest.mark.parametrize(
    ("status", "match"), [(401, "password"), (500, "HTTP 500")]
)
async def test_backfill_errors_are_plain(hass, crm, aioclient_mock, status, match):
    _, _, entry = crm
    aioclient_mock.post(f"{SERVER}/api/v1/message/query", status=status)
    with pytest.raises(HomeAssistantError, match=match) as err:
        await hass.services.async_call(
            DOMAIN, "bluebubbles_backfill", {"config_entry_id": entry.entry_id},
            blocking=True, return_response=True,
        )
    assert "s3cret" not in str(err.value)


async def test_backfill_needs_a_server(hass, add_crm, hass_admin_user):
    entry = await add_crm(hass_admin_user)
    with pytest.raises(HomeAssistantError, match="server address and password"):
        await hass.services.async_call(
            DOMAIN, "bluebubbles_backfill", {"config_entry_id": entry.entry_id},
            blocking=True, return_response=True,
        )


async def test_a_data_update_does_not_reload(hass, crm):
    _, _, entry = crm
    runtime = entry.runtime_data
    hass.config_entries.async_update_entry(entry, data={**entry.data, "token": {"x": 1}})
    await hass.async_block_till_done()
    assert entry.runtime_data is runtime
