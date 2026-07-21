"""
Flask entrypoint for the AI-caller service.

Mounts the Retell webhook blueprint and a health check. This is the process you
deploy (Railway/Render/etc.) and point the Retell dashboard webhook at:

    https://<your-app>/webhooks/retell

Run locally:   python -m app.server
Run in prod:   gunicorn "app.server:create_app()" --bind 0.0.0.0:$PORT

The campaign launcher and the nightly jobs are separate entrypoints run on a
schedule (see README / INTEGRATION.md), not part of this web process.
"""
import os

from flask import Flask, jsonify

from app.webhooks.retell import retell_bp


def create_app() -> Flask:
    app = Flask(__name__)
    app.register_blueprint(retell_bp)

    @app.get("/health")
    def health():
        return jsonify(status="ok", service="cozy-ai-caller")

    return app


if __name__ == "__main__":
    port = int(os.environ.get("PORT", "8080"))
    create_app().run(host="0.0.0.0", port=port)
