"""
Data layer for the AI-caller, wired to shadow_leads_crm's MySQL database.

The CRM is a TypeScript/Drizzle app on MySQL; this module reuses the SAME
database via DATABASE_URL and operates on the existing `contacts` table (which
IS the leads table — the module's original `leads` references are mapped to
`contacts`). Compliance/call-tracking columns are added by
`migrations/001_add_compliance_columns.py`.

Only five methods are used by the rest of the package: query, execute,
get_lead, update_lead, set_meta.

Notes on the adaptation:
- Placeholders are `%s` with a tuple (PyMySQL native), matching the original
  shim's call style.
- Rows come back as dicts. We add a derived `first_name` (from `contacts.name`)
  because the call script personalizes on first name.
- `update_lead(..., field="now()")` maps the literal string "now()" to SQL
  NOW(); every other value is bound as a parameter.
"""
import os
import urllib.parse

import pymysql
from pymysql.cursors import DictCursor


def _connect():
    url = os.environ["DATABASE_URL"]
    p = urllib.parse.urlparse(url)
    kwargs = dict(
        host=p.hostname or "localhost",
        port=p.port or 3306,
        user=urllib.parse.unquote(p.username or ""),
        password=urllib.parse.unquote(p.password or ""),
        database=(p.path or "/").lstrip("/"),
        cursorclass=DictCursor,
        autocommit=True,
        charset="utf8mb4",
    )
    # Many managed MySQL providers require TLS. Opt in with DATABASE_SSL=1.
    if os.environ.get("DATABASE_SSL", "").lower() in ("1", "true", "yes"):
        kwargs["ssl"] = {"ssl": {}}
    return pymysql.connect(**kwargs)


def _add_first_name(row):
    """Derive first_name from the contact's `name` for script personalization."""
    if row is not None and "first_name" not in row:
        name = (row.get("name") or "").strip()
        row["first_name"] = name.split()[0] if name else ""
    return row


class _DB:
    def query(self, sql, params=None):
        """Return a list of dict rows."""
        conn = _connect()
        try:
            with conn.cursor() as cur:
                cur.execute(sql, params or ())
                return [_add_first_name(r) for r in cur.fetchall()]
        finally:
            conn.close()

    def execute(self, sql, params=None):
        """Run a statement (DDL/DML), no return."""
        conn = _connect()
        try:
            with conn.cursor() as cur:
                cur.execute(sql, params or ())
        finally:
            conn.close()

    def get_lead(self, lead_id):
        """Return one contact row as a dict (with derived first_name)."""
        conn = _connect()
        try:
            with conn.cursor() as cur:
                cur.execute("SELECT * FROM contacts WHERE id = %s", (lead_id,))
                row = cur.fetchone()
                return _add_first_name(row) if row else None
        finally:
            conn.close()

    def update_lead(self, lead_id, **fields):
        """UPDATE contacts SET <fields> WHERE id = lead_id.

        A value equal to the literal string "now()" is written as SQL NOW()
        rather than bound as a parameter (matches the original call style).
        """
        if not fields:
            return
        set_parts, params = [], []
        for col, val in fields.items():
            if val == "now()":
                set_parts.append(f"`{col}` = NOW()")
            else:
                set_parts.append(f"`{col}` = %s")
                params.append(val)
        params.append(lead_id)
        sql = f"UPDATE contacts SET {', '.join(set_parts)} WHERE id = %s"
        conn = _connect()
        try:
            with conn.cursor() as cur:
                cur.execute(sql, tuple(params))
        finally:
            conn.close()

    def set_meta(self, key, value):
        """Store a small key/value (used for the last_dnc_scrub_at stamp)."""
        conn = _connect()
        try:
            with conn.cursor() as cur:
                cur.execute(
                    "CREATE TABLE IF NOT EXISTS app_meta ("
                    "  `k` varchar(191) NOT NULL PRIMARY KEY,"
                    "  `v` text,"
                    "  `updated_at` timestamp NOT NULL DEFAULT CURRENT_TIMESTAMP"
                    "    ON UPDATE CURRENT_TIMESTAMP"
                    ") ENGINE=InnoDB DEFAULT CHARSET=utf8mb4"
                )
                if value == "now()":
                    cur.execute(
                        "INSERT INTO app_meta (`k`, `v`) VALUES (%s, NOW())"
                        " ON DUPLICATE KEY UPDATE `v` = NOW()",
                        (key,),
                    )
                else:
                    cur.execute(
                        "INSERT INTO app_meta (`k`, `v`) VALUES (%s, %s)"
                        " ON DUPLICATE KEY UPDATE `v` = VALUES(`v`)",
                        (key, value),
                    )
        finally:
            conn.close()


db = _DB()
