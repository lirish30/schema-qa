# Launch Checklist

## Pre-Launch
- [ ] Ensure Stripe webhooks are successfully reaching `POST /v1/webhooks/stripe` (requires endpoint addition).
- [ ] Validate Playwright headless stability in the production Docker image.
- [ ] Configure `ENVIRONMENT=production` in `.env`.
- [ ] Ensure Redis persistence is configured for the Celery broker (prevent job drops).
- [ ] Set up basic Datadog or Sentry APM using OpenTelemetry auto-instrumentation.

## Launch Day
- [ ] Create wildcard DNS record for the API domain.
- [ ] Issue core API keys for the 3 Alpha partner agencies.
- [ ] Monitor Postgres connection pooling limits.

## Post-Launch
- [ ] Review raw `FetchSnapshot` storage limits in Postgres. Strongly consider migrating to S3 within Month 1 if volume spikes.
