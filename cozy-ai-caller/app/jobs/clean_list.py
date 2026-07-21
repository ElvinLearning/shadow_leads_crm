"""
Nightly list hygiene. Two-stage:
  1. Free syntactic check (Google's libphonenumber) — catches 70-80% of junk.
  2. Paid Twilio carrier lookup ONLY on numbers that pass stage 1 —
     gives line type (mobile/landline/voip), catches the rest, and tells us
     which numbers legally need consent before we can dial them.

Schedule: daily. Re-validate the full CRM quarterly (numbers decay ~2%/mo).
"""
import os

import phonenumbers
from twilio.rest import Client

from app.db import db

_twilio = Client(os.environ["TWILIO_SID"], os.environ["TWILIO_TOKEN"])


def clean_list(batch: int = 500):
    updated = 0
    for lead in db.query(
        "SELECT * FROM contacts WHERE phone_status IS NULL "
        "OR phone_status = 'unvalidated' LIMIT %s", (batch,)
    ):
        raw = (lead.get("phone") or "").strip()
        if not raw:
            db.update_lead(lead["id"], phone_status="invalid"); updated += 1; continue

        # Stage 1 — syntactic (free)
        try:
            parsed = phonenumbers.parse(raw, "US")
        except phonenumbers.NumberParseException:
            db.update_lead(lead["id"], phone_status="invalid"); updated += 1; continue

        if not phonenumbers.is_valid_number(parsed):
            db.update_lead(lead["id"], phone_status="invalid"); updated += 1; continue

        e164 = phonenumbers.format_number(
            parsed, phonenumbers.PhoneNumberFormat.E164
        )

        # Stage 2 — carrier + line type (paid, worth it)
        try:
            look = _twilio.lookups.v2.phone_numbers(e164).fetch(
                fields="line_type_intelligence"
            )
            line_type = (look.line_type_intelligence or {}).get("type")
        except Exception as e:
            # Lookup failed — keep as syntactically valid but flag for retry
            db.update_lead(lead["id"], phone=e164, phone_status="lookup_retry",
                           last_skip_reason=f"lookup_error:{e}")
            updated += 1; continue

        status = {
            "landline": "valid_landline",   # TCPA-exempt (business, published)
            "mobile": "valid_mobile",       # needs consent before dialing
            "voip": "review_voip",          # ambiguous — review manually
        }.get(line_type, "review_voip")

        db.update_lead(lead["id"], phone=e164, phone_status=status,
                       line_type=line_type)
        updated += 1

    return {"updated": updated}


if __name__ == "__main__":
    print(clean_list())
