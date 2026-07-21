"""Hot-lead alerts: Slack message + SMS to your cell the moment a call qualifies."""
import os
import requests

from twilio.rest import Client

from app.db import db

SLACK_WEBHOOK_URL = os.environ["SLACK_WEBHOOK_URL"]
TWILIO_SID = os.environ["TWILIO_SID"]
TWILIO_TOKEN = os.environ["TWILIO_TOKEN"]
TWILIO_SMS_FROM = os.environ["TWILIO_SMS_FROM"]
ALERT_SMS_TO = os.environ["ALERT_SMS_TO"]  # your personal cell

_twilio = Client(TWILIO_SID, TWILIO_TOKEN)


def notify_hot_lead(lead_id, call, analysis):
    lead = db.get_lead(lead_id)
    summary = analysis.get("call_summary", "(no summary)")
    recording = call.get("recording_url", "(no recording)")

    text = (
        f"🔥 HOT LEAD — Cozy Digital\n"
        f"{lead.get('first_name','')} at {lead.get('company','?')}\n"
        f"📞 {lead.get('phone','')}\n"
        f"📝 {summary}\n"
        f"🎧 {recording}"
    )

    # Slack
    try:
        requests.post(SLACK_WEBHOOK_URL, json={"text": text}, timeout=10)
    except Exception as e:  # notifications should never crash the webhook
        print(f"[notify] slack failed: {e}")

    # SMS to your cell
    try:
        _twilio.messages.create(
            body=text[:1500], from_=TWILIO_SMS_FROM, to=ALERT_SMS_TO
        )
    except Exception as e:
        print(f"[notify] sms failed: {e}")
