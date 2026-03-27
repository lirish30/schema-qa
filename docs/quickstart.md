# Quickstart

Here is how you can use the Schema QA API in your applications.

## cURL Example

```bash
curl -X POST "http://localhost:8000/v1/analyses/" \
     -H "X-API-Key: YOUR_API_KEY" \
     -H "Content-Type: application/json" \
     -d '{"url":"https://example.com/product/123", "page_type_hint":"product_detail"}'
```

Returns a `job_id` that you can poll using `GET /v1/analyses/{job_id}`.

## Python Example (using httpx)

```python
import httpx
import time

API_KEY = "YOUR_API_KEY"
HEADERS = {"X-API-Key": API_KEY}

def analyze_url(url: str):
    # 1. Start job
    resp = httpx.post(
        "http://localhost:8000/v1/analyses/",
        json={"url": url, "page_type_hint": "product_detail"},
        headers=HEADERS
    )
    job_id = resp.json()["job_id"]
    
    # 2. Poll for completion
    while True:
        status_resp = httpx.get(f"http://localhost:8000/v1/analyses/{job_id}", headers=HEADERS)
        if status_resp.status_code != 200:
            time.sleep(2)
            continue
            
        data = status_resp.json()
        if data["status"] in ["completed", "failed"]:
            print(data["results"])
            break
        time.sleep(2)
```
