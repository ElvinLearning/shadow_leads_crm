"""
Adds the compliance + call-tracking columns to the CRM's `contacts` table
(which is the leads table in shadow_leads_crm).

MySQL dialect. MySQL has no reliable `ADD COLUMN IF NOT EXISTS` / `CREATE INDEX
IF NOT EXISTS`, so each change is guarded against information_schema — this makes
the migration idempotent and safe to re-run.

Timestamp columns we set ourselves (via NOW()) are TIMESTAMP. Columns that
receive Retell's epoch-millisecond values (call_ended_at, dnc_at when stamped
from a webhook) are BIGINT so the raw millisecond value stores cleanly.

Run once: python -m migrations.001_add_compliance_columns
"""
from app.db import db

TABLE = "contacts"

# column_name -> column definition (used only when the column is missing)
COLUMNS = {
    # --- consent (legal permission to dial mobiles) ---
    "consent": "TINYINT(1) NOT NULL DEFAULT 0",
    "consent_text": "TEXT",
    "consent_ts": "TIMESTAMP NULL",
    "consent_ip": "VARCHAR(64)",
    "consent_source_url": "TEXT",
    # --- suppression (opt-outs + DNC) ---
    "dnc": "TINYINT(1) NOT NULL DEFAULT 0",
    "dnc_reason": "VARCHAR(255)",
    "dnc_at": "BIGINT NULL",  # epoch ms from the call webhook
    # --- phone validation / carrier ---
    "phone_status": "VARCHAR(32) DEFAULT 'unvalidated'",
    "line_type": "VARCHAR(32)",
    "timezone": "VARCHAR(64)",
    # --- call tracking / audit trail ---
    "retell_call_id": "VARCHAR(128)",
    "last_call_at": "TIMESTAMP NULL",
    "last_skip_reason": "VARCHAR(255)",
    "disposition": "VARCHAR(32)",
    "transcript": "MEDIUMTEXT",
    "recording_url": "TEXT",
    "call_summary": "TEXT",
    "call_ended_at": "BIGINT NULL",  # epoch ms from Retell
}

# index_name -> column it covers
INDEXES = {
    "idx_contacts_phone_status": "phone_status",
    "idx_contacts_dnc": "dnc",
}


def _column_exists(col: str) -> bool:
    rows = db.query(
        "SELECT 1 FROM information_schema.COLUMNS "
        "WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = %s AND COLUMN_NAME = %s",
        (TABLE, col),
    )
    return len(rows) > 0


def _index_exists(idx: str) -> bool:
    rows = db.query(
        "SELECT 1 FROM information_schema.STATISTICS "
        "WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = %s AND INDEX_NAME = %s",
        (TABLE, idx),
    )
    return len(rows) > 0


def run():
    for col, ddl in COLUMNS.items():
        if _column_exists(col):
            print(f"  skip (exists): {col}")
            continue
        db.execute(f"ALTER TABLE `{TABLE}` ADD COLUMN `{col}` {ddl}")
        print(f"  ok: added {col}")

    for idx, col in INDEXES.items():
        if _index_exists(idx):
            print(f"  skip (exists): {idx}")
            continue
        db.execute(f"CREATE INDEX `{idx}` ON `{TABLE}` (`{col}`)")
        print(f"  ok: created {idx}")

    print("Migration 001 complete.")


if __name__ == "__main__":
    run()
