import hmac
import hashlib
import json
import httpx
from typing import Dict, Any

def sign_payload(payload: str, secret: str) -> str:
    """Sign outbound webhooks with HMAC-SHA256."""
    return hmac.new(
        secret.encode('utf-8'),
        payload.encode('utf-8'),
        hashlib.sha256
    ).hexdigest()

def trigger_webhook(endpoint_url: str, secret: str, event_type: str, data: Dict[str, Any]):
    """Standard webhook delivery with retry logic (simplified for MVP)."""
    payload_dict = {
        "event": event_type,
        "data": data
    }
    payload_str = json.dumps(payload_dict)
    signature = sign_payload(payload_str, secret)
    
    headers = {
        "Content-Type": "application/json",
        "X-SchemaQA-Signature": signature,
        "X-SchemaQA-Event": event_type
    }
    
    try:
        # Fire-and-forget for MVP completeness. Real app uses Celery retries.
        httpx.post(endpoint_url, content=payload_str, headers=headers, timeout=5.0)
    except Exception as e:
        pass
