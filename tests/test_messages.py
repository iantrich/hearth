"""Parsing BlueBubbles messages, matching them to people, the inbox and the counts (pure)."""

from __future__ import annotations

from datetime import UTC, date, datetime, timedelta, timezone

import pytest

from custom_components.hearth_crm.messages import (
    ChatInfo,
    HandleCounts,
    StoredMessage,
    build_inbox,
    conversation_id,
    normalize_handle,
    parse_conversation_id,
    parse_message,
    person_message_stats,
)
from custom_components.hearth_crm.models import Person

T0 = datetime(2026, 1, 5, 12, 0, tzinfo=UTC)
MS = int(T0.timestamp() * 1000)
DIRECT = "iMessage;-;+15550100101"
GROUP = "iMessage;+;chat42"


def person(pid: str, name: str, **kw) -> Person:
    return Person(id=pid, name=name, created_at=T0, updated_at=T0, **kw)


def raw(**kw) -> dict:
    base = {
        "guid": "m-1",
        "text": "Hi there",
        "isFromMe": False,
        "handle": {"address": "+15550100101"},
        "dateCreated": MS,
        "chats": [{"guid": DIRECT, "style": 45, "displayName": "", "participants": []}],
        "attachments": [],
        "associatedMessageType": None,
        "itemType": 0,
    }
    return base | kw


@pytest.mark.parametrize(
    ("address", "expected"),
    [
        ("+1 (555) 010-0101", "5550100101"),
        ("555-010-0101", "5550100101"),
        ("555-0101", "5550101"),
        ("Alex@Example.com ", "alex@example.com"),
        ("", None),
        (None, None),
        ("no digits", None),
    ],
)
def test_normalize_handle(address, expected):
    assert normalize_handle(address) == expected


def test_parse_a_direct_message():
    message = parse_message(raw())
    assert message is not None
    assert message.sender == "+15550100101"
    assert message.sent_at == T0
    assert message.text == "Hi there"
    assert not message.chat.is_group
    assert message.counterpart == "5550100101"


def test_my_direct_message_counts_toward_the_other_person():
    message = parse_message(raw(isFromMe=True, handle=None))
    assert message.sender is None
    assert message.counterpart == "5550100101"


def test_group_messages_count_toward_their_sender_and_mine_toward_nobody():
    chats = [{"guid": GROUP, "style": 43, "displayName": "Book Club",
              "participants": [{"address": "+15550100101"}, {"address": "sam@example.com"}]}]
    theirs = parse_message(raw(chats=chats, handle={"address": "sam@example.com"}))
    mine = parse_message(raw(chats=chats, isFromMe=True, handle=None))
    assert theirs.chat == ChatInfo(GROUP, "Book Club", True, ("+15550100101", "sam@example.com"))
    assert theirs.counterpart == "sam@example.com"
    assert mine.counterpart is None


@pytest.mark.parametrize(
    "changes",
    [
        {"guid": None},
        {"chats": []},
        {"dateCreated": None},
        {"itemType": 2},
        {"isSystemMessage": True},
        {"dateRetracted": MS},
    ],
)
def test_skipped_messages(changes):
    assert parse_message(raw(**changes)) is None


def test_reactions_and_attachments_are_marked_and_placeholders_stripped():
    message = parse_message(
        raw(text="￼", attachments=[{"mimeType": "image/jpeg"}], associatedMessageType="love")
    )
    assert message.text is None
    assert message.attachments == 1
    assert message.is_reaction


def test_conversation_ids_round_trip():
    text = conversation_id(GROUP, date(2026, 1, 5), 17)
    assert parse_conversation_id(text) == (GROUP, date(2026, 1, 5), 17)
    for bad in ("", "nope", "a|2026-01-05|x", "a|bad|3", "|2026-01-05|3", "a|2026-01-05|0"):
        with pytest.raises(ValueError):
            parse_conversation_id(bad)


def stored(mid: int, chat: str, sender: str | None, at: datetime, text: str = "hey", **kw):
    return StoredMessage(
        id=mid, guid=f"g{mid}", chat_guid=chat, sender=sender, is_from_me=sender is None,
        sent_at=at, text=text, attachments=kw.get("attachments", 0),
        is_reaction=kw.get("is_reaction", False),
    )


PEOPLE = [
    person("me", "Robin Example", phone="555 010 9999"),
    person("p1", "Alex Example", phone="(555) 010-0101"),
    person("p2", "Sam Sample", email="SAM@example.com"),
]


def test_inbox_groups_by_chat_and_local_day_and_matches_people():
    tz = timezone(timedelta(hours=-5))
    late = datetime(2026, 1, 6, 3, 0, tzinfo=UTC)  # still Jan 5 at UTC-5
    messages = [
        stored(1, DIRECT, "+15550100101", T0),
        stored(2, DIRECT, None, T0 + timedelta(minutes=5), "sure"),
        stored(3, DIRECT, "+15550100101", late, "night", is_reaction=True),
        stored(4, DIRECT, "+15550100101", late + timedelta(days=1), "next day"),
    ]
    inbox = build_inbox(messages, {}, PEOPLE, tz=tz, limit=10, max_messages=100,
                        include_unknown=False, me_person_id="me")
    first, second = inbox["conversations"]
    assert first["conversation_id"] == conversation_id(DIRECT, date(2026, 1, 5), 3)
    assert first["participants"] == [
        {"handle": "+15550100101", "people": [{"id": "p1", "name": "Alex Example"}]}
    ]
    assert first["message_count"] == 2 and first["from_me"] == 1 and first["from_others"] == 1
    assert [m["from"] for m in first["messages"]] == ["Alex Example", "me", "Alex Example"]
    assert first["messages"][0]["time"] == "07:00"
    assert first["messages"][2]["reaction"] is True
    assert second["date"] == "2026-01-06"


def test_inbox_skips_unknown_only_conversations_unless_asked_and_caps():
    stranger = "iMessage;-;+15550199999"
    messages = [stored(1, stranger, "+15550199999", T0)] + [
        stored(i, GROUP, "sam@example.com", T0 + timedelta(minutes=i)) for i in range(2, 6)
    ]
    chats = {GROUP: ChatInfo(GROUP, "Book Club", True, ("sam@example.com", "+15550188888"))}
    inbox = build_inbox(messages, chats, PEOPLE, tz=UTC, limit=10, max_messages=2,
                        include_unknown=False)
    assert inbox["skipped_unknown_only"] == 1
    (convo,) = inbox["conversations"]
    assert convo["chat_name"] == "Book Club"
    assert convo["omitted_earlier"] == 2 and len(convo["messages"]) == 2
    assert [p["people"] for p in convo["participants"]] == [
        [{"id": "p2", "name": "Sam Sample"}], []
    ]

    both = build_inbox(messages, chats, PEOPLE, tz=UTC, limit=1, max_messages=2,
                       include_unknown=True)
    assert both["returned"] == 1 and both["remaining"] == 1


def test_person_stats_sum_over_handles():
    alex = person("p1", "Alex", phone="555-010-0101", email="alex@example.com")
    counts = {
        "5550100101": HandleCounts(T0, 2, 5, 9),
        "alex@example.com": HandleCounts(T0 + timedelta(days=1), 1, 1, 1),
    }
    assert person_message_stats([alex, PEOPLE[2]], counts) == {
        "p1": {
            "last_message_at": (T0 + timedelta(days=1)).isoformat(),
            "messages_30d": 3,
            "messages_365d": 6,
            "messages_total": 10,
        }
    }
