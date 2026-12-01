"""Constants for Hearth."""

from datetime import timedelta

DOMAIN = "hearth_crm"
DATA_DIR = "hearth_crm"
DB_FILE = "hearth_crm.db"
PHOTOS_DIR = "photos"

CONF_OWNER_USER_ID = "owner_user_id"
IMPORT_REPORT_FILE = "import_report.md"
IMPORT_REPORT_FAILED_FILE = "import_report_failed.md"
EXPORTS_DIR = "exports"
IMPORTS_DIR = "imports"

SIGNAL_CHANGED = "hearth_crm_changed_{}"

PANEL_URL_PATH = "hearth"
STATIC_URL = "/hearth_crm_static"
PANEL_ELEMENT = "hearth-panel"
PANEL_MODULE = "hearth-panel.js"

# The LLM API Claude reaches through Home Assistant's MCP server, at /api/mcp/hearth_crm.
LLM_API_ID = "hearth_crm"
LLM_API_NAME = "Hearth"
# Tool names must start with the domain and two underscores; Home Assistant stops accepting
# unprefixed names in 2027.3.
TOOL_PREFIX = f"{DOMAIN}__"

# Google Contacts sync. Hearth asks for read and write access to the owner's contacts and a
# refresh token (access_type=offline, prompt=consent), so the sync keeps working unattended.
# ``openid`` adds nothing but a stable id for the signed-in account (no name, email or photo):
# the People API's own ``people/me`` needs the broader ``profile`` scope.
GOOGLE_SCOPE = "https://www.googleapis.com/auth/contacts openid"
OAUTH2_AUTHORIZE = "https://accounts.google.com/o/oauth2/v2/auth"
OAUTH2_TOKEN = "https://oauth2.googleapis.com/token"
# The Google account a CRM is linked to (its OpenID ``sub``), so reconnecting with a
# different account is refused instead of orphaning every stored google_contact_id.
CONF_GOOGLE_ACCOUNT_ID = "google_account_id"
GOOGLE_USERINFO = "https://openidconnect.googleapis.com/v1/userinfo"

# When the sync runs on its own: shortly after setup, once edits settle, and hourly.
GOOGLE_STARTUP_DELAY_SECONDS = 30
GOOGLE_DEBOUNCE_SECONDS = 60
GOOGLE_SWEEP_INTERVAL = timedelta(hours=1)
# The change-log and change-notice source of the sync's own writes.
SYNC_SOURCE = "sync"

# BlueBubbles: text messages arrive by webhook (each CRM has its own secret webhook id) and
# past ones by backfill through the BlueBubbles server's REST API. All of these live in the
# entry's options except the webhook id, which is generated once and kept in its data.
CONF_WEBHOOK_ID = "webhook_id"
CONF_BB_ENABLED = "bluebubbles_enabled"
CONF_BB_URL = "bluebubbles_url"
CONF_BB_PASSWORD = "bluebubbles_password"
CONF_BB_VERIFY_SSL = "bluebubbles_verify_ssl"
