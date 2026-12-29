# AGENTS.md

Guidance for coding agents working on **Hearth** (`hearth_crm`), a personal CRM built as a Home Assistant custom integration with a Lit/TypeScript sidebar panel, an MCP-exposed Home Assistant LLM API, optional one-way Google Contacts sync, Companion app notifications, and optional BlueBubbles text-message ingestion.

## Project Overview

- **Integration domain:** `hearth_crm` (HACS-installable; requires Home Assistant `>=2026.10.0`, developed/tested against `2026.10.2`, CI runs Python `3.14`).
- **Multi-user isolation:** One config entry and one SQLite database per Home Assistant user, stored under `/config/hearth_crm/<owner_user_id>/` (`hearth_crm.db`, `photos/<sha256>`, `imports/`, `exports/`, `import_report.md`, `import_report_failed.md`).
- **Core entities:** `person`, `household`, `contact_group` (+ `group_member`), `relationship`, `interaction` (+ `interaction_person`), and `reminder`. BlueBubbles messages live in separate `message` and `message_chat` tables outside the CRM dataset.
- **Not yet shipped:** Dashboard cards and Home Assistant sensor/calendar entities.

## Repository Layout

```text
custom_components/hearth_crm/
├── __init__.py              # Integration setup/unload, HearthRuntime wiring, reload on options change
├── const.py                 # Domain, paths, LLM prefix, Google OAuth & BlueBubbles constants
├── models.py                # Plain dataclasses (Place, Person, Household, ContactGroup, Relationship, Interaction, Reminder, CRMData)
├── enums.py                 # StrEnums (ConnectionType + inverses, InteractionType, ReminderUnit)
├── db.py / db_entities.py   # SQLite schema (WAL, FK ON), CRMRepository, locking/backup gate, change_log, message tables
├── serialize.py             # Strict JSON-dict codecs for models
├── naming.py                # Household auto-naming & relationship labels
├── reminders.py             # Local wall-clock repeat math, due_occurrence, completion & reminder states
├── derive.py                # Contact urgency, birthdays/ages, and build_snapshot()
├── service.py               # HearthService: single validated write path, MAX_TEXT_LENGTHS, Pillow photo processing, settings
├── photos.py / photo_urls.py# Content-addressed SHA-256 PhotoStore & cached signed photo URLs
├── bundle.py / import_report.py # Zip bundle read/write/validation & Markdown review report
├── access.py / changes.py   # Per-user entry resolution, owner/admin checks, HA dispatcher change notices
├── actions.py / services.yaml # HA actions: import, export, confirm_cutover, google_sync, bluebubbles_backfill
├── websocket.py             # 21 hearth_crm/* websocket commands for the panel/cards
├── http.py                  # Authenticated views: GET /api/hearth_crm/photos/{owner}/{hash}, POST /api/hearth_crm/import
├── panel.py                 # Registers /hearth custom panel & serves www/hearth-panel.js?v=<manifest version>
├── backup.py                # async_pre_backup / async_post_backup hooks pausing DB writes
├── config_flow.py           # User/self-service CRM creation, Google OAuth reconfigure/reauth, BlueBubbles OptionsFlow
├── application_credentials.py # Google OAuth2 authorization server metadata
├── llm_api.py / llm_base.py / llm_logic.py # HA LLM API ("hearth_crm") & pure search/fuzzy/ordering helpers
├── llm_tools_{read,people,links,reminders,messages}.py # 27 hearth_crm__* tools exposed via HA MCP server
├── google_{link,client,payload,sync,runtime}.py # One-way People API sync, pacing, safety probes & scheduling
├── notifications.py         # Daily birthday/log nudges & per-minute due reminder delivery via mobile_app
├── messages.py / bluebubbles.py # BlueBubbles payload parsing, handle matching, inbox/counts, webhook & backfill
├── strings.json / translations/en.json # Config/options flow & service UI strings (must stay identical)
└── www/hearth-panel.js      # COMMITTED Vite bundle built from frontend/

frontend/                    # Lit 3 + TypeScript + Vite + Vitest (Node >=20)
├── src/
│   ├── hearth-panel.ts      # <hearth-panel> LitElement root
│   ├── api.ts               # HearthApi wrapper over hass.connection + /api/hearth_crm/import
│   ├── store.ts / storeWrites.ts # Panel state, live WS subscription, per-user offline cache, diffed writes
│   ├── router.ts / shell.ts # History API routing under /hearth, layout shell, tab/back depth tracking
│   ├── types.ts             # Mirrors Python snapshot/API JSON (snake_case)
│   ├── forms/               # Drafts store, bound fields, photo resizing, person picker, confirm dialogs
│   ├── logic/               # Pure UI sorting/filtering/formatting helpers
│   └── views/               # Screen & sheet templates
└── test/                    # Vitest + happy-dom unit/component tests (including limits.test.ts)

skills/hearth-crm/SKILL.md   # Public Claude operating skill (tested for 1:1 parity with LLM tools)
tests/                       # Pytest suite (pure unit tests + pytest-homeassistant-custom-component)
docs/                        # GitHub Pages site (privacy/terms for Google OAuth consent screen)
```

## Development, Build, and Test Commands

### Backend (Python)
Create a virtualenv matching CI (`.github/workflows/validate.yml`) and run pytest with `-p no:anyio`:
```sh
python3 -m venv .venv
.venv/bin/pip install homeassistant==2026.10.2 pytest-homeassistant-custom-component==0.13.373 home-assistant-frontend==20260930.4 habluetooth==7.1.2 mcp==1.28.1 aiohttp_sse==2.2.0 anyio==4.14.2 hassil==3.12.1 home-assistant-intents==2026.10.6 gazetteer-matcher==1.1.0
.venv/bin/pytest -p no:anyio
```
- Always pass `-p no:anyio` when running `pytest`.
- CI also runs `hassfest` and `hacs/action` validation on every push and PR.

### Frontend (Node >= 20)
```sh
cd frontend
npm install
npm run typecheck   # tsc --noEmit
npm test            # vitest run
npm run build       # builds ../custom_components/hearth_crm/www/hearth-panel.js
```
- **Always rebuild and commit `custom_components/hearth_crm/www/hearth-panel.js`** after any change in `frontend/src/`. HACS installs do not run a frontend build.

### Release / Version Bumps
- `panel.py` appends `?v=<manifest.json version>` to `hearth-panel.js` for cache busting. Whenever panel changes are released, bump `"version"` in `custom_components/hearth_crm/manifest.json`.
- Update the version references in `README.md` and `tests/test_skill.py` (`test_version_is_*` asserts the exact `manifest.json` version).

## Architecture & Key Invariants

### 1. Strict Pure-Python vs. Home Assistant Layering
- Keep core domain modules free of Home Assistant imports and async I/O: `models.py`, `enums.py`, `db.py`, `db_entities.py`, `serialize.py`, `naming.py`, `reminders.py`, `derive.py`, `service.py`, `photos.py`, `bundle.py`, `import_report.py`, `llm_logic.py`, `google_payload.py`, and `messages.py`.
- All HA-layer code (`websocket.py`, `actions.py`, `http.py`, `llm_tools_*.py`, `google_runtime.py`, `notifications.py`, `bluebubbles.py`) must run synchronous `HearthService` / `CRMRepository` / file calls via `hass.async_add_executor_job`.

### 2. Single Write Path & Change Notices
- Every CRM mutation must go through `HearthService` (`service.py`), which owns input validation, `MAX_TEXT_LENGTHS`, referential checks, ID/timestamp assignment, photo processing, and its `_write_lock`.
- After every committed write, emit `notify_change(hass, entry, source=..., entity=..., entity_id=..., action=...)` with the proper source (`"panel"`, `"claude"`, `"import"`, `"sync"`). Open panels refresh via `SIGNAL_CHANGED`, and `GoogleRuntime` debounces automatic syncs (ignoring `source == "sync"`).

### 3. Database Locking & Backup Coordination
- `CRMRepository` (`db.py`) uses two locks with a strict acquisition order: `_write_gate` first, then `_conn_lock`. Never hold `_conn_lock` while waiting for `_write_gate`.
- `backup.py` holds `_write_gate` across Home Assistant backups (`begin_backup` / `end_backup`) and flushes WAL. Reads only take `_conn_lock` so they keep working during backups; writers wait up to `WRITE_GATE_TIMEOUT` (10 s) and then raise `BackupInProgress`.

### 4. Schema Validation (`probatio`, not `voluptuous`)
- Home Assistant 2026.10+ uses **`probatio`** for websocket schemas, service schemas, config flow schemas, and LLM tool parameter schemas. Follow existing `probatio` usage rather than introducing `voluptuous`.
- Home Assistant does not validate LLM tool arguments automatically; `HearthTool.async_call` runs `self.parameters(tool_input.tool_args)` explicitly.

### 5. Per-User Isolation & Authorization
- Websocket commands (`websocket.py`), bundle uploads (`POST /api/hearth_crm/import`), and LLM tools (`llm_base.py`) **always** resolve the CRM from the caller's `user_id` via `entry_for_user(hass, user_id)`. Never accept a `config_entry_id` or `owner_user_id` from these callers.
- `HearthPhotoView` (`http.py`) checks `user.id != owner_user_id and not user.is_admin` **before** checking whether the entry or photo exists (403, not 404, to prevent probing).
- HA actions (`actions.py`): `import`, `confirm_cutover`, and `google_sync` require a signed-in owner or admin (`async_check_owner_or_admin`, refusing automations with `user_id is None`). `export` and `bluebubbles_backfill` also allow automations (`user_id is None`).

### 6. Server-Computed Derived Values
- `derive.py` (`build_snapshot`), `naming.py`, `reminders.py`, and `messages.py` are the single source of truth for:
  - Household generated names and `name_status` (`generated`, `override`, `needs_name`, `not_a_household`)
  - Relationship labels and `inverse_type`
  - Contact urgency (`CLOSE_FRIEND_CADENCE_DAYS = 42`, `DUE_SOON_WINDOW_DAYS = 7`)
  - `days_until_birthday`, `age`, `reminder.state` (`done`, `someday`, `overdue`, `due_today`, `upcoming`), `due_date`, `due_time`
  - `message_stats` (`messages_30d`, `messages_365d`, `messages_total`, `last_message_at`)
- Never recompute these rules in the frontend or in LLM tools; consume the values returned in the snapshot.

### 7. Cross-File Parity Enforced by Tests / CI
- **Text limits (`service.py` ↔ `frontend/`):** `frontend/test/limits.test.ts` parses `MAX_TEXT_LENGTHS` directly from `custom_components/hearth_crm/service.py` and verifies that every panel input/textarea `maxlength` matches it. Update both together when adding or changing text fields.
- **LLM tools ↔ `skills/hearth-crm/SKILL.md`:** `tests/test_skill.py` enforces:
  - Every tool in `llm_api.TOOL_CLASSES` is named in `SKILL.md` and vice versa.
  - All tool names start with `TOOL_PREFIX` (`hearth_crm__`; required by HA).
  - `llm_api.API_PROMPT` only names real tools and stays `<= 2500` characters.
  - `SKILL.md` stays generic: no "Notion" mentions, no UUIDs or 32-char hex IDs, and no URLs other than the placeholder `https://<your Home Assistant address>/api/mcp/hearth_crm`.
- **Translations:** Keep `custom_components/hearth_crm/strings.json` and `custom_components/hearth_crm/translations/en.json` byte-for-byte identical (checked by `hassfest`).

### 8. Privacy & Safe Logging
- **Never log PII, secrets, tokens, or message contents.** In `google_*.py`, `notifications.py`, `bluebubbles.py`, and `config_flow.py`, log only exception type names (`type(err).__name__`), counts, or entity IDs.
- **Google OAuth requests:** Never call `resp.raise_for_status()` on `GoogleLink.request` responses—the resulting `aiohttp` error carries `request_info.headers` containing the bearer token.
- **BlueBubbles requests:** The server password is sent in the URL query string (`?password=...`), so never log URLs or raw `aiohttp.ClientError` messages.
- **Persistent notifications** are visible to all HA users; keep import failure notifications brief and write details to `import_report_failed.md` and the HA log.

### 9. Subsystem-Specific Rules
- **Bundles & Cutover:** Bundles (`hearth-bundle` v1) contain `bundle.json` + `photos/<sha256>`. Imports replace all CRM tables + `me_person_id` atomically, keep `change_log` and other `meta` keys (`cutover_confirmed`, notification/Google settings), and never touch `message` / `message_chat`. Imports are refused if local edits exist since the last import (unless `replace_existing=True`) or permanently once `cutover_confirmed` is set.
- **LLM API (`llm_*.py`):**
  - Every `HearthTool` sets an explicit `ToolAnnotations` preset (`READ_ONLY`, `WRITE_ADDITIVE`, `WRITE_UPDATE`, `WRITE_DESTRUCTIVE`).
  - Only `hearth_crm__get_person` accepts `"me"` as a person ID.
  - Deleting people, households, or groups is intentionally **not** exposed to LLMs (panel-only).
  - Once `crm.notify(...)` marks `crm.committed = True`, subsequent errors must raise `SAVED_NO_REPLY`, never claim "Nothing was changed".
- **Google Contacts Sync (`google_*.py`):**
  - Strictly one-way (Hearth → Google), never deletes Google contacts/photos, never matches existing contacts by name/phone/email.
  - Gated by: connected OAuth + `cutover_confirmed` + `google_sync_enabled` (dry-run previews bypass the gate and make no network calls).
  - Real runs are single-flight (`GoogleRuntime._lock`), write-ahead `ERROR_CREATE_UNCERTAIN` prevents duplicate creates after ambiguous failures, and `MISMATCH_PROBE = 5` aborts before marking contacts missing if the link has never been verified (`META_GOOGLE_LINK_VERIFIED`).
- **BlueBubbles (`messages.py`, `bluebubbles.py`):**
  - Secret `webhook_id` is generated once and persisted in `entry.data`; user-editable settings live in `entry.options`. `async_setup_entry` reloads only when `entry.options` change (so Google OAuth token refreshes in `entry.data` do not reload the entry).
  - Message writes take `_write_gate` (for backup safety) but are **never** written to `change_log` (so they do not block imports as local edits).
  - Message `text` is purged when marked reviewed or after `TEXT_RETENTION_DAYS` (30 days); metadata stays for per-person `message_stats`.
- **Reminders (`reminders.py`, `notifications.py`):**
  - Repeating schedules compute occurrence `k` from `anchor_at` in local wall-clock time to prevent DST/month-end drift.
  - Daily birthday/log notifications skip missed times if HA was down; due reminders are checked at startup and every 60 s and retried until delivered (tracked via `notified_for` without bumping `updated_at` or `change_log`).

### 10. Frontend Panel Conventions (`frontend/src/`)
- `HearthPanel` uses a custom `hassChanged` check so unrelated Home Assistant entity state updates do not trigger re-renders; only `hass.user.id` and `hass.connection` changes matter.
- `Store` is scoped per HA user and caches snapshots in `localStorage` (`hearth_crm:snapshot:<userId>`), clearing any other user's cache on start.
- Websocket subscriptions pass `{ resubscribe: false }` and track `connEpoch` so a stale unsubscribe handle from a dropped socket never cancels another HA subscription after reconnect.
- Forms store drafts in `Store.drafts` (`forms/drafts.ts`) and diff submitted fields against both the opening `base` and current `snapshot` (`storeWrites.ts`) so concurrent edits from elsewhere are preserved.
- Photos are resized in-browser (`forms/photoPicker.ts`) to `<= 1024 px` before base64 upload over websocket (backend cap: `MAX_PHOTO_BYTES = 3_000_000`, `4_000_000` base64 chars, keeping under HA's ~4 MiB WS frame limit).

## Testing Conventions

- **Invented data only:** Never put real personal data, real names, real emails/phones, or real URLs in tests or fixtures (follow `tests/conftest.py` and `frontend/test/fixtures.ts`).
- Prefer fast pure-Python unit tests for domain logic (`tests/test_derive.py`, `test_naming.py`, `test_reminders.py`, `test_llm_logic.py`, `test_google_payload.py`, `test_messages.py`) and HA-backed tests for integration wiring (`test_websocket.py`, `test_actions.py`, `test_http.py`, `test_config_flow.py`, `test_llm_api.py`, `test_google_runtime.py`, `test_notifications.py`, `test_bluebubbles.py`).
- When modifying frontend forms or text limits, always run `cd frontend && npm run typecheck && npm test` (especially `test/limits.test.ts`).
