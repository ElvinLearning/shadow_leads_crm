# National DNC Registry — one-time setup

The scrub job (`app/jobs/dnc_scrub.py`) needs the actual registry data. Code can't
skip this part — you have to register your organization with the FTC first. Here's
the real process:

## 1. Register your organization (one time)
- Go to **telemarketing.donotcall.gov** (the Telemarketer side, not the consumer site).
- Create an organization account. You'll get a **SAN** (Subscription Account Number).
- The first **5 area codes are free**; nationwide access is paid (annual fee scaled
  by number of area codes). For a local/regional agency, start with the area codes
  you actually dial.

## 2. Download the data (every ≤31 days)
- Log in and download the flat files for your area codes. They're plain text,
  one phone number per line, one file per area code.
- Drop them into the directory the job reads: `DNC_DATA_DIR` (default `/data/dnc`).
  On Railway, attach a volume and point `DNC_DATA_DIR` at it, or sync the files in
  during your weekly job.

## 3. State registries (several states now run their own)
- A handful of states (e.g. TX, and others expanding in 2025-2026) run stricter
  state DNC lists with private rights of action. If you dial into those states,
  register + download those too and drop them in the same `DNC_DATA_DIR` — the job
  loads every `*.txt` in that folder, federal and state alike.

## 4. Never lapse past 31 days
- The job stamps `last_dnc_scrub_at` each run. Schedule it **weekly** so you're
  always comfortably inside the 31-day window. If the files are missing the job
  refuses to run rather than let you dial an un-scrubbed list.

## What this does and doesn't cover
- ✅ Suppresses anyone on the federal (and any state) registry you've loaded.
- ✅ Suppresses per-lead opt-outs (handled live by the call webhook).
- ❌ Does **not** replace a TCPA attorney's review of your consent flow and your
  plan for dialing mobiles. Get that before go-live — the scaffolding here makes
  that review fast and cheap.
