# Pricing and Metering Assumptions

## Metric Primitives
Every API response generates a `UsageEvent` entry.
- `event_type = "analysis_fetch"`
- `event_type = "monitor_run"`

## Pricing Model (Alpha)
- **Tiers based on Analysis volume**, not seats.
- **Base Tier**: $99/mo for 10,000 analyses and 50 monitors.
- **Overage**: $0.01 per additional analysis.

## Revenue Hooks
- Usage data is stored locally in `usage_events` table.
- A future CRON job must synchronize the `SUM(count)` grouped by `workspace_id` to Stripe via the Stripe Metered Billing API hourly.
- Upon `invoice.payment_failed` webhook from Stripe, we toggle `Workspace.is_active = False`.
