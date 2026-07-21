"""
Campaign launcher. Pulls eligible leads, personalizes each, fires to Retell.
Compliance is enforced HERE, right before the dial — never trust that the
upstream query was enough.
"""
import os
import requests

from app.core.compliance import is_dialable
from app.core.script import render_agent_vars
from app.db import db  # your existing shadow_leads_crm db module

RETELL_API_KEY = os.environ["RETELL_API_KEY"]
RETELL_AGENT_ID = os.environ["RETELL_AGENT_ID"]
RETELL_FROM_NUMBER = os.environ["RETELL_FROM_NUMBER"]  # your registered caller ID
RETELL_BASE = "https://api.retellai.com"


def launch_campaign(limit: int = 100) -> dict:
    """
    Dial up to `limit` eligible leads. Returns a summary.
    Double-checks is_dialable() per lead even though the query pre-filters —
    belt and suspenders on the thing that keeps you out of court.
    """
    candidates = db.query("""
        SELECT * FROM contacts
        WHERE phone_status IN ('valid_landline', 'valid_mobile')
          AND dnc = false
          AND last_call_at IS NULL          -- don't re-hit within a campaign
        LIMIT %s
    """, (limit,))

    dialed, skipped = 0, 0
    for lead in candidates:
        ok, reason = is_dialable(lead)
        if not ok:
            db.update_lead(lead["id"], last_skip_reason=reason)
            skipped += 1
            continue

        payload = {
            "from_number": RETELL_FROM_NUMBER,
            "to_number": lead["phone"],
            "override_agent_id": RETELL_AGENT_ID,
            "retell_llm_dynamic_variables": render_agent_vars(lead),
            "metadata": {"lead_id": lead["id"]},  # comes back in the webhook
        }
        r = requests.post(
            f"{RETELL_BASE}/v2/create-phone-call",
            headers={"Authorization": f"Bearer {RETELL_API_KEY}"},
            json=payload, timeout=15,
        )
        if r.status_code == 201:
            db.update_lead(lead["id"], last_call_at="now()",
                           retell_call_id=r.json().get("call_id"))
            dialed += 1
        else:
            db.update_lead(lead["id"], last_skip_reason=f"retell_{r.status_code}")
            skipped += 1

    return {"dialed": dialed, "skipped": skipped, "considered": len(candidates)}


if __name__ == "__main__":
    print(launch_campaign())
