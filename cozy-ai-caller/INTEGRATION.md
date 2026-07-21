# Integration notes — cozy-ai-caller ↔ shadow_leads_crm

This module was adapted from its original (Postgres / `leads` table / unimplemented
shim) to run against **this CRM's MySQL database and `contacts` table**.

## What was wired up
- **`app/db.py`** — real MySQL adapter using `DATABASE_URL` (the same var the CRM
  server uses). Operates on `contacts`. Rows get a derived `first_name` from
  `contacts.name`. `update_lead(..., col="now()")` maps to SQL `NOW()`.
- **`migrations/001_add_compliance_columns.py`** — rewritten for MySQL, targets
  `contacts`, idempotent via `information_schema` (MySQL has no reliable
  `ADD COLUMN IF NOT EXISTS`). Retell epoch-ms fields (`call_ended_at`, `dnc_at`)
  are `BIGINT`; timestamps we set ourselves are `TIMESTAMP`.
- **`app/server.py`** — Flask entrypoint that mounts the Retell webhook + `/health`.
- SQL in `launch.py`, `clean_list.py`, `dnc_scrub.py` now reads `contacts`.

> The compliance columns live on `contacts`. The CRM's TypeScript/Drizzle schema
> does **not** model them, so Drizzle ignores them — the two coexist fine on the
> same table. If you later want them typed in the CRM, add them to
> `drizzle/schema.ts` too.

## Setup
```bash
cd cozy-ai-caller
pip install -r requirements.txt

# same DATABASE_URL the CRM uses (mysql://user:pass@host:port/dbname)
export DATABASE_URL="mysql://..."
export DATABASE_SSL=1            # if your MySQL host requires TLS

python -m migrations.001_add_compliance_columns
```

Env vars the runtime needs (set in your host, never in the repo):
`RETELL_API_KEY`, `RETELL_WEBHOOK_SECRET`, `RETELL_AGENT_ID`, `RETELL_FROM_NUMBER`,
`TWILIO_SID`, `TWILIO_TOKEN`, `TWILIO_SMS_FROM`, `ALERT_SMS_TO`,
`SLACK_WEBHOOK_URL`, `DNC_DATA_DIR` (see `docs/DNC_SETUP.md`).

## Processes
- **Web (webhook):** `gunicorn "app.server:create_app()" --bind 0.0.0.0:$PORT`
  → register `https://<app>/webhooks/retell` in the Retell dashboard.
- **Nightly cron:** `python -m app.jobs.clean_list`
- **Weekly cron (≤31 days):** `python -m app.jobs.dnc_scrub`
- **Launch a campaign:** `python -m app.core.launch`

## ⚠️ Read before you dial a single number
This is a **separate calling channel** and runs opposite to the DM/email pivot the
CRM was rebuilt around — that's fine, but it's a deliberate, separate flow.

1. **It cannot dial the scraped shortlist** (`references/cozy-leads-shortlist.csv`).
   Those contacts have no consent, unknown/mobile line types, and no timezone, so
   `is_dialable()` will (correctly) skip every one. This module is for a **new,
   consented** lead flow — capture consent with `docs/consent_snippet.html`.
2. **Timezone must be populated before anything dials.** `within_calling_window()`
   returns `False` when `contacts.timezone` is empty (fail-safe). `clean_list.py`
   sets phone status/line type but **not** timezone — wire timezone population
   (e.g. from area code) before go-live, or every lead is skipped as
   `outside_calling_window`. This is the one required TODO.
3. **Mobiles need prior express written consent** (the `consent` column, set true
   only via the consent form). Landlines validated by `clean_list.py` are exempt.
4. **DNC scrub must run ≤ every 31 days** and needs the registry files — the job
   refuses to run without them rather than dial an un-scrubbed list.

> Not legal advice. Get a TCPA attorney to review your consent flow and mobile
> plan before go-live — this scaffolding makes that review fast, it doesn't
> replace it.
