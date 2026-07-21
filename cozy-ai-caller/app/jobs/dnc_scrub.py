"""
National Do-Not-Call Registry scrub.

LEGAL: For anything that counts as telemarketing you MUST scrub your list
against the National DNC Registry and honor it. The registry must be checked
at least every 31 days. Register your org (Subscription Account Number / SAN)
at telemarketing.donotcall.gov — see docs/DNC_SETUP.md. Access is per-area-code;
the first 5 area codes are free, and org registration is required.

This job assumes you've downloaded the current DNC dataset for your area codes
to a local/attached path (the registry distributes flat files of numbers, one
per line, per area code). We load them into a fast lookup set and suppress any
matching lead. It also re-checks the *state* DNC lists if you drop those files
in the same directory (several states now run their own, stricter registries).

Run: weekly (well inside the 31-day window). Never let it lapse past 31 days.
"""
import os
import glob

from app.db import db

DNC_DATA_DIR = os.environ.get("DNC_DATA_DIR", "/data/dnc")


def _load_dnc_numbers() -> set[str]:
    """Load all downloaded DNC flat files (federal + any state files) into a set."""
    numbers: set[str] = set()
    for path in glob.glob(os.path.join(DNC_DATA_DIR, "*.txt")):
        with open(path) as f:
            for line in f:
                digits = "".join(c for c in line if c.isdigit())
                if len(digits) == 10:               # US NANP, 10 digits
                    numbers.add(digits)
                elif len(digits) == 11 and digits[0] == "1":
                    numbers.add(digits[1:])          # strip leading country code
    return numbers


def dnc_scrub() -> dict:
    dnc = _load_dnc_numbers()
    if not dnc:
        raise RuntimeError(
            f"No DNC files found in {DNC_DATA_DIR}. Download the current registry "
            f"for your area codes first — see docs/DNC_SETUP.md. Refusing to run "
            f"so you don't dial an un-scrubbed list."
        )

    suppressed = 0
    for lead in db.query(
        "SELECT id, phone FROM contacts WHERE dnc = false AND phone IS NOT NULL"
    ):
        digits = "".join(c for c in (lead["phone"] or "") if c.isdigit())
        digits = digits[1:] if len(digits) == 11 and digits[0] == "1" else digits
        if digits in dnc:
            db.update_lead(lead["id"], dnc=True, dnc_reason="national_registry")
            suppressed += 1

    # Stamp the scrub time so you can prove you're inside the 31-day window.
    db.set_meta("last_dnc_scrub_at", "now()")
    return {"suppressed": suppressed, "registry_size": len(dnc)}


if __name__ == "__main__":
    print(dnc_scrub())
