"""Check locally generated deliveries against the Messagio Python SDK."""
import hashlib
import hmac
import json
import secrets
import time

from msgmcp import verify_webhook_signature


def accept(payload: bytes, headers: dict, secret: str) -> dict:
    if not verify_webhook_signature(payload, secret, headers=headers):
        raise ValueError("Invalid webhook signature")
    return json.loads(payload.decode("utf-8"))


if __name__ == "__main__":
    secret = "whsec_" + secrets.token_urlsafe(32)
    payload = b'{ "event": "example" }'
    timestamp = str(int(time.time()))
    digest = hmac.new(secret.encode(), timestamp.encode() + b"." + payload, hashlib.sha256).hexdigest()
    headers = {"Msgmcp-Timestamp": timestamp, "Msgmcp-Signature": "v1=" + digest}
    assert accept(payload, headers, secret) == {"event": "example"}
    try:
        accept(payload + b" ", headers, secret)
    except ValueError:
        print("Verified original delivery and rejected modified bytes.")
    else:
        raise AssertionError("Unexpected signature match")
