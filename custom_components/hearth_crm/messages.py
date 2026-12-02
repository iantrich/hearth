"""Text messages from BlueBubbles: parsing, matching to people, the review inbox and counts.

Pure: no Home Assistant imports and no I/O, so every rule here is unit-testable.

Hearth keeps each message it receives (from the BlueBubbles webhook or a backfill) in its own
table, outside the CRM data: a bundle never carries messages, and an import never touches them.
A message's text is kept only until Claude has reviewed its conversation (or
``TEXT_RETENTION_DAYS`` after it arrived, whichever is first); after that only who, when and
how many are kept, which is what the per-person counts are built from.

A message "counts toward" one handle (a normalised phone number or email address), its
``counterpart``: the other person in a one-to-one chat (both directions), or the sender of a
group message. Your own group messages count toward nobody, and reactions (tapbacks) are kept
for context but never counted.
"""

from __future__ import annotations

import re
from collections import defaultdict
from collections.abc import Iterable
from dataclasses import dataclass, field
from datetime import UTC, date, datetime, timedelta, tzinfo
from typing import Any

from .models import Person

# How long a message's text is kept when its conversation is never reviewed.
TEXT_RETENTION_DAYS = 30
MAX_TEXT_LENGTH = 4_000
_PHONE_DIGITS = 10
_OBJECT_REPLACEMENT = "￼"  # iMessage's placeholder for an inline attachment
_CONVERSATION_SEP = "|"


# -- handles ---------------------------------------------------------------------------------


def normalize_handle(address: str | None) -> str | None:
    """A comparable form of a phone number or email address, or None when it holds neither.

    Emails are lowercased. Phone numbers keep their digits, and only the last ten when there are
    more, so "+1 (555) 010-0101" and "555-010-0101" match.
    """
    text = (address or "").strip()
    if not text:
        return None
    if "@" in text:
        return text.casefold()
    digits = re.sub(r"\D", "", text)
    if not digits:
        return None
    return digits[-_PHONE_DIGITS:]


def person_handles(person: Person) -> set[str]:
    """Every normalised handle a person can be reached at."""
    handles = (
        normalize_handle(value)
        for value in (person.phone, person.phone2, person.email, person.email2)
    )
    return {h for h in handles if h}


def handle_index(people: Iterable[Person]) -> dict[str, list[Person]]:
    """Normalised handle to the people who have it (a shared landline maps to several)."""
    index: dict[str, list[Person]] = defaultdict(list)
    for person in people:
        for handle in person_handles(person):
            index[handle].append(person)
    for matches in index.values():
        matches.sort(key=lambda p: (p.name.casefold(), p.id))
    return dict(index)


# -- parsing BlueBubbles payloads --------------------------------------------------------------


@dataclass(frozen=True)
class ChatInfo:
    guid: str
    name: str | None
    is_group: bool
    participants: tuple[str, ...]  # raw addresses, as BlueBubbles gave them


@dataclass(frozen=True)
class IncomingMessage:
    guid: str
    chat: ChatInfo
    sender: str | None  # raw address; None when the user sent it
    is_from_me: bool
    sent_at: datetime  # aware, UTC
    text: str | None
    attachments: int
    is_reaction: bool

    @property
    def counterpart(self) -> str | None:
        """The normalised handle this message counts toward (see the module docstring)."""
        if self.chat.is_group:
            return None if self.is_from_me else normalize_handle(self.sender)
        peer = _direct_peer(self.chat.guid)
        if peer is None and not self.is_from_me:
            peer = self.sender
        if peer is None and self.chat.participants:
            peer = self.chat.participants[0]
        return normalize_handle(peer)


def _direct_peer(chat_guid: str) -> str | None:
    """The other party of a one-to-one chat guid such as ``iMessage;-;+15550100101``."""
    _, sep, peer = chat_guid.partition(";-;")
    return peer or None if sep else None


def _is_group(chat_guid: str, style: Any) -> bool:
    if style == 43:  # BlueBubbles' group chat style (45 is one-to-one)
        return True
    if style == 45:
        return False
    return ";+;" in chat_guid


def _address(handle: Any) -> str | None:
    if isinstance(handle, dict):
        address = handle.get("address")
        return address.strip() if isinstance(address, str) and address.strip() else None
    return None


def parse_chat(raw: Any) -> ChatInfo | None:
    """A BlueBubbles chat object, or None when it has no guid."""
    if not isinstance(raw, dict):
        return None
    guid = raw.get("guid")
    if not isinstance(guid, str) or not guid:
        return None
    name = raw.get("displayName")
    participants = raw.get("participants")
    addresses = tuple(
        a for a in (_address(p) for p in participants or [] if isinstance(participants, list)) if a
    )
    return ChatInfo(
        guid=guid,
        name=name.strip() or None if isinstance(name, str) else None,
        is_group=_is_group(guid, raw.get("style")),
        participants=addresses,
    )


def parse_message(raw: Any) -> IncomingMessage | None:
    """A BlueBubbles message object, or None for anything Hearth does not keep.

    Kept: ordinary messages and reactions with a guid, a chat and a send time. Skipped: system
    items (renames, people added or removed), retracted messages and anything malformed.
    """
    if not isinstance(raw, dict):
        return None
    guid = raw.get("guid")
    if not isinstance(guid, str) or not guid:
        return None
    if raw.get("itemType") not in (None, 0) or raw.get("isSystemMessage") or raw.get("dateRetracted"):
        return None
    chats = raw.get("chats")
    chat = parse_chat(chats[0]) if isinstance(chats, list) and chats else None
    if chat is None:
        return None
    created = raw.get("dateCreated")
    if isinstance(created, bool) or not isinstance(created, int | float) or created <= 0:
        return None
    try:
        sent_at = datetime.fromtimestamp(created / 1000, UTC)
    except (OverflowError, OSError, ValueError):
        return None
    is_from_me = bool(raw.get("isFromMe"))
    attachments = raw.get("attachments")
    count = len(attachments) if isinstance(attachments, list) else 0
    return IncomingMessage(
        guid=guid,
        chat=chat,
        sender=None if is_from_me else _address(raw.get("handle")),
        is_from_me=is_from_me,
        sent_at=sent_at,
        text=_clean_text(raw.get("text")),
        attachments=count,
        is_reaction=bool(raw.get("associatedMessageType")),
    )


def _clean_text(text: Any) -> str | None:
    if not isinstance(text, str):
        return None
    cleaned = text.replace(_OBJECT_REPLACEMENT, "").strip()
    return cleaned[:MAX_TEXT_LENGTH] or None


# -- stored messages and the review inbox ------------------------------------------------------


@dataclass(frozen=True)
class StoredMessage:
    id: int
    guid: str
    chat_guid: str
    sender: str | None
    is_from_me: bool
    sent_at: datetime
    text: str | None
    attachments: int
    is_reaction: bool


def conversation_id(chat_guid: str, day: date, through_id: int) -> str:
    """The id Claude marks a conversation reviewed by: one chat, one local day, up to a message."""
    return _CONVERSATION_SEP.join((chat_guid, day.isoformat(), str(through_id)))


def parse_conversation_id(text: str) -> tuple[str, date, int]:
    """``(chat_guid, day, through_id)``; ValueError when ``text`` is not a conversation id."""
    chat_guid, sep, rest = text.rpartition(_CONVERSATION_SEP)
    chat_guid, sep2, day = chat_guid.rpartition(_CONVERSATION_SEP)
    if not (sep and sep2 and chat_guid):
        raise ValueError("not a conversation id")
    through = int(rest)
    if through < 1:
        raise ValueError("not a conversation id")
    return chat_guid, date.fromisoformat(day), through


def _person_refs(people: list[Person]) -> list[dict]:
    return [{"id": p.id, "name": p.name} for p in people]


@dataclass
class _Conversation:
    chat_guid: str
    day: date
    messages: list[StoredMessage] = field(default_factory=list)


def build_inbox(
    messages: list[StoredMessage],
    chats: dict[str, ChatInfo],
    people: list[Person],
    *,
    tz: tzinfo,
    limit: int,
    max_messages: int,
    include_unknown: bool,
    me_person_id: str | None = None,
) -> dict:
    """Unreviewed messages as conversations (one chat on one local day), oldest first.

    A conversation is shown when at least one of its people is in the CRM, unless
    ``include_unknown``. Only the latest ``max_messages`` of a long conversation are shown.
    """
    index = handle_index(p for p in people if p.id != me_person_id)
    groups: dict[tuple[str, date], _Conversation] = {}
    for message in sorted(messages, key=lambda m: (m.sent_at, m.id)):
        day = message.sent_at.astimezone(tz).date()
        key = (message.chat_guid, day)
        groups.setdefault(key, _Conversation(message.chat_guid, day)).messages.append(message)

    shown: list[dict] = []
    remaining = 0
    unknown_only = 0
    for convo in groups.values():
        chat = chats.get(convo.chat_guid) or ChatInfo(
            convo.chat_guid, None, _is_group(convo.chat_guid, None), ()
        )
        handles = _participants(chat, convo.messages)
        participants = [
            {"handle": raw, "people": _person_refs(index.get(norm, []))}
            for norm, raw in handles.items()
        ]
        if not include_unknown and not any(p["people"] for p in participants):
            unknown_only += 1
            continue
        if len(shown) >= limit:
            remaining += 1
            continue
        visible = convo.messages[-max_messages:]
        shown.append(
            {
                "conversation_id": conversation_id(
                    convo.chat_guid, convo.day, max(m.id for m in convo.messages)
                ),
                "date": convo.day.isoformat(),
                "chat_name": chat.name,
                "is_group": chat.is_group,
                "participants": participants,
                "message_count": sum(1 for m in convo.messages if not m.is_reaction),
                "from_me": sum(1 for m in convo.messages if m.is_from_me and not m.is_reaction),
                "from_others": sum(
                    1 for m in convo.messages if not m.is_from_me and not m.is_reaction
                ),
                "omitted_earlier": len(convo.messages) - len(visible),
                "messages": [_message_row(m, index, tz) for m in visible],
            }
        )
    return {
        "conversations": shown,
        "returned": len(shown),
        "remaining": remaining,
        "skipped_unknown_only": unknown_only,
    }


def _participants(chat: ChatInfo, messages: list[StoredMessage]) -> dict[str, str]:
    """Normalised handle to a raw address for everyone but the user, in a stable order."""
    raw: list[str] = list(chat.participants)
    if not chat.is_group and (peer := _direct_peer(chat.guid)):
        raw.insert(0, peer)
    raw.extend(m.sender for m in messages if m.sender)
    found: dict[str, str] = {}
    for address in raw:
        norm = normalize_handle(address)
        if norm and norm not in found:
            found[norm] = address
    return found


def _message_row(message: StoredMessage, index: dict[str, list[Person]], tz: tzinfo) -> dict:
    if message.is_from_me:
        sender: str = "me"
        refs: list[dict] = []
    else:
        refs = _person_refs(index.get(normalize_handle(message.sender) or "", []))
        sender = " / ".join(r["name"] for r in refs) or message.sender or "unknown"
    row: dict[str, Any] = {
        "time": message.sent_at.astimezone(tz).strftime("%H:%M"),
        "from": sender,
        "from_person_ids": [r["id"] for r in refs],
        "text": message.text,
    }
    if message.attachments:
        row["attachments"] = message.attachments
    if message.is_reaction:
        row["reaction"] = True
    return row


# -- counts ------------------------------------------------------------------------------------


@dataclass(frozen=True)
class HandleCounts:
    last_at: datetime | None
    last_30_days: int
    last_365_days: int
    total: int


EMPTY_STATS = {
    "last_message_at": None,
    "messages_30d": 0,
    "messages_365d": 0,
    "messages_total": 0,
}


def count_windows(now: datetime) -> tuple[datetime, datetime]:
    """The starts of the 30 and 365 day windows the counts use."""
    return now - timedelta(days=30), now - timedelta(days=365)


def person_message_stats(
    people: list[Person], counts: dict[str, HandleCounts]
) -> dict[str, dict]:
    """Each person's counts, summed over their handles, for people with any messages."""
    stats: dict[str, dict] = {}
    for person in people:
        rows = [counts[h] for h in person_handles(person) if h in counts]
        if not rows:
            continue
        last = max((r.last_at for r in rows if r.last_at), default=None)
        stats[person.id] = {
            "last_message_at": last.isoformat() if last else None,
            "messages_30d": sum(r.last_30_days for r in rows),
            "messages_365d": sum(r.last_365_days for r in rows),
            "messages_total": sum(r.total for r in rows),
        }
    return stats
