"""
Receives call-ended events from Retell. Verifies the signature, logs the
transcript (your legal record), and routes on disposition.

Mount this on your Flask app:  app.register_blueprint(retell_bp)
Register the URL in Retell dashboard: https://<app>.railway.app/webhooks/retell
"""
import hmac
import hashlib
import os

from flask import Blueprint, request, abort

from app.core.notify import notify_hot_lead
from app.db import db

retell_bp = Blueprint("retell", __name__)
RETELL_WEBHOOK_SECRET = os.environ["RETELL_WEBHOOK_SECRET"]


def _verify(req):
    """Always verify before trusting a webhook payload."""
    sig = req.headers.get("X-Retell-Signature", "")
    expected = hmac.new(
        RETELL_WEBHOOK_SECRET.encode(), req.get_data(), hashlib.sha256
    ).hexdigest()
    if not hmac.compare_digest(sig, expected):
        abort(401)


@retell_bp.route("/webhooks/retell", methods=["POST"])
def retell_webhook():
    _verify(request)
    event = request.get_json(force=True)

    if event.get("event") != "call_ended":
        return "", 200

    call = event["call"]
    lead_id = (call.get("metadata") or {}).get("lead_id")
    if not lead_id:
        return "", 200  # not one of ours

    analysis = call.get("call_analysis", {}) or {}
    disposition = (analysis.get("custom_analysis_data") or {}).get(
        "disposition", "unknown"
    )

    # 1. ALWAYS log — transcript + recording + outcome are your legal defense.
    db.update_lead(
        lead_id,
        transcript=call.get("transcript"),
        recording_url=call.get("recording_url"),
        call_summary=analysis.get("call_summary"),
        disposition=disposition,
        call_ended_at=call.get("end_timestamp"),
    )

    # 2. Route on outcome.
    if disposition == "hot":
        notify_hot_lead(lead_id, call, analysis)
    elif disposition == "optout":
        # Immediate, permanent suppression. Non-negotiable under TCPA.
        db.update_lead(lead_id, dnc=True, dnc_reason="caller_optout",
                       dnc_at=call.get("end_timestamp"))
    # "warm" and "not_interested" need no extra action — disposition write is enough.

    return "", 200
