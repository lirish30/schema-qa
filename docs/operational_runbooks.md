# Operational Runbooks

## Incident: Celery Queue Backlog
**Symptom:** API returns 202 quickly, but `job_id` status remains "pending" for > 5 minutes.
**Action:**
1. Check Redis memory usage: `redis-cli info memory`
2. Check Celery worker logs for CrashLoopBackOff.
3. Scale up `worker` instances in Docker Swarm or K8s.

## Incident: Postgres Storage Fast Growth
**Symptom:** Disk usage exceeds 80%.
**Action:**
1. Truncate old `FetchSnapshot` and `RenderSnapshot` rows. 
2. Long term fix: Change the column to an S3 URL and offload storage.

## Incident: Playwright Zombie Processes
**Symptom:** Worker nodes run out of memory.
**Action:**
1. Identify memory limit reached.
2. Restart worker container. 
3. Code fix: Ensure `browser.close()` is universally hit in the `finally` block of `fetch_url` tasks.
