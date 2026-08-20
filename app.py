"""Flask entry point for the Ghofran Arkan master's celebration site."""
import os

from flask import Flask, render_template, url_for
from werkzeug.middleware.proxy_fix import ProxyFix


def create_app() -> Flask:
    app = Flask(__name__)
    # Hosted platforms terminate HTTPS before forwarding to Gunicorn.  Trust the
    # single platform proxy so Open Graph's external image URL stays HTTPS.
    app.wsgi_app = ProxyFix(app.wsgi_app, x_proto=1, x_host=1)

    @app.get("/")
    def index():
        # Absolute URLs let social services resolve Open Graph assets correctly.
        return render_template(
            "index.html",
            preview_url=url_for("static", filename="images/preview.jpg", _external=True),
        )

    return app


app = create_app()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")), debug=True)
