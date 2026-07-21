# Cozy Digital — AI Caller Module

> 🚧 **SKELETON / PARKED — NOT PRODUCTION, NOT WIRED IN.**
> This is exploratory scaffolding for *later*, kept on the `spike/ai-caller-skeleton`
> branch and intentionally **not** merged to `main`. Nothing here runs or dials
> anything today. Before it could ever be used it needs: a Retell account, Twilio,
> National DNC registration, a website **consent/callback flow**, per-`contacts`
> **timezone** population, paid setup, and a TCPA attorney review. It also does
> **not** apply to the scraped lead shortlist (no consent). Treat this as a
> reference design to revisit if/when an opt-in call flow exists — see
> `INTEGRATION.md` for the full caveats.

Bolts onto `shadow_leads_crm`. Handles the full compliant AI cold-calling loop with Retell AI:

1. **List hygiene** — validate + carrier-lookup every number, tag landline/mobile/invalid.
2. **DNC scrubbing** — scrub against the National DNC Registry every 31 days + honor per-lead opt-outs.
3. **Compliant launch** — only dial numbers that are valid, consented (if mobile), not on DNC, and inside 8am–9pm local.
4. **Personalized calls** — one fixed compliant script skeleton; the AI fills dynamic slots per lead.
5. **Hot-lead notify** — webhook back → Slack + SMS the moment a call qualifies.

> ⚠️ **Not legal advice.** The consent + DNC scaffolding here is what makes a TCPA attorney's
> review cheap and fast — get that review before you dial a single mobile number.

## Quick start (Claude Code / Railway)

```bash
# 1. copy this folder into your shadow_leads_crm repo root
# 2. install deps
pip install -r requirements.txt

# 3. run the DB migration to add compliance columns
python -m migrations.001_add_compliance_columns

# 4. set env vars in Railway (NOT in the repo):
#    RETELL_API_KEY, RETELL_WEBHOOK_SECRET, RETELL_AGENT_ID, RETELL_FROM_NUMBER
#    TWILIO_SID, TWILIO_TOKEN, TWILIO_SMS_FROM, ALERT_SMS_TO
#    SLACK_WEBHOOK_URL
#    DNC_ACCOUNT_ID  (from telemarketing.donotcall.gov, see docs/DNC_SETUP.md)

# 5. register the webhook URL in your Retell dashboard:
#    https://<your-app>.railway.app/webhooks/retell

# 6. schedule the jobs (Railway cron):
#    daily  03:00  python -m app.jobs.clean_list
#    weekly Sun    python -m app.jobs.dnc_scrub     # must run at least every 31 days
```

## What each file does

| File | Purpose |
|---|---|
| `app/webhooks/retell.py` | Receives call-ended events, logs transcript, routes hot/warm/optout |
| `app/jobs/clean_list.py` | Nightly phone validation + carrier lookup |
| `app/jobs/dnc_scrub.py` | National DNC Registry scrub (every 31 days) |
| `app/core/compliance.py` | The dialing-eligibility rules — the legal heart of the system |
| `app/core/launch.py` | Builds personalized call payloads and fires the campaign |
| `app/core/script.py` | The fixed compliant script skeleton + dynamic slot logic |
| `app/core/notify.py` | Slack + SMS hot-lead alerts |
| `migrations/001_add_compliance_columns.py` | Adds consent/DNC/phone-status columns |
