"""
The legal heart of the system. Every rule here maps to a real TCPA requirement.
If you change one of these, you're changing your legal exposure — be deliberate.
"""
from datetime import datetime
from zoneinfo import ZoneInfo


# Federal calling window: 8am–9pm in the RECIPIENT's local time.
CALL_WINDOW_START = 8   # 8:00 am
CALL_WINDOW_END = 21    # 9:00 pm


def within_calling_window(timezone: str, now_utc: datetime | None = None) -> bool:
    """True if it's currently 8am–9pm in the lead's timezone."""
    if not timezone:
        return False  # no timezone = we can't prove we're compliant = don't call
    now_utc = now_utc or datetime.now(ZoneInfo("UTC"))
    local = now_utc.astimezone(ZoneInfo(timezone))
    return CALL_WINDOW_START <= local.hour < CALL_WINDOW_END


def is_dialable(lead: dict, now_utc: datetime | None = None) -> tuple[bool, str]:
    """
    Single source of truth for "may we legally dial this lead right now?"
    Returns (ok, reason). reason is only meaningful when ok is False —
    log it so you have an audit trail of WHY a lead was skipped.
    """
    # 1. Number must be validated and reachable.
    if lead.get("phone_status") not in ("valid_landline", "valid_mobile"):
        return False, f"phone_status={lead.get('phone_status')}"

    # 2. Never dial anything suppressed — per-lead opt-out OR national DNC hit.
    if lead.get("dnc"):
        return False, "on_dnc"

    # 3. Mobiles require prior express written consent. Landlines (business,
    #    published) are exempt. This is the single most litigated line.
    if lead["phone_status"] == "valid_mobile" and not lead.get("consent"):
        return False, "mobile_without_consent"

    # 4. Calling window, recipient local time.
    if not within_calling_window(lead.get("timezone"), now_utc):
        return False, "outside_calling_window"

    return True, "ok"
