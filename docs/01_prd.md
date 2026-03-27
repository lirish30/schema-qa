# Phase 1: Product Requirements Document (PRD)

## Objective
Define the product experience, core features, and success metrics for the Schema QA and Monitoring API MVP.

## Mission
Build an API-first platform that accepts a URL, HTML, or CMS JSON and performs lifecycle management for structured data: classification, extraction, validation, and post-deploy drift monitoring.

## Core Features
1. **Intelligent Extraction:** Deterministic parser (BeautifulSoup/lxml) that extracts visible entities and key fields. Avoids AI halucinations where possible.
2. **Page Classification:** Confidently identifies the page intent (e.g., Product vs. Category/Breadcrumb vs. Article).
3. **Validation Engine:** Multi-layered validation:
   - Layer 1: Syntax & Graph Validity (JSON parsing, blank node resolution).
   - Layer 2: Schema.org Logic (Checking vocabulary relationships).
   - Layer 3: Google Feature Eligibility (Checking against Google Search Central guidelines).
   - Layer 4: Visible-Content Consistency (Ensuring hidden text isn't marked up).
4. **Actionable Output:** Returning structured evidence. Every issue must have severity, code, explanation, evidence, and remediation URL/step.
5. **Drift Monitoring:** Semantic diffing of the markup graph out of schedule, ignoring noisy/volatile fields when configured, alerting on meaningful breakages.
6. **Billing & Integration:** Usage metering primitives ready for integration with Stripe and incoming webhooks.

## Success Metrics
- **Performance:** Synchronous HTML validation `< 500ms`. Asynchronous URL fetches under `< 3s` average.
- **Accuracy:** > 99% accuracy on matching known Schema.org vocabulary constraints and Google Rich Result required fields.
- **Reliability:** 99.9% uptime for core API endpoints.
- **Adoption Quality:** Time-to-first-successful-analysis API call `< 5 minutes` for a new developer.

## Issue Taxonomy (V1)
Issues are grouped into explicitly defined families:
- `missing_required`: Google feature requirements.
- `missing_recommended`: Google feature enhancements.
- `unsupported_for_google`: Uses valid schema.org but irrelevant for SERPs.
- `deprecated_or_superseded`: Outdated properties.
- `irrelevant_for_page_type`: Providing Recipe schema on a Product page.
- `hidden_or_not_visible`: Schema data doesn't match rendered DOM text.
- `content_mismatch`: Value exists but severely conflicts with page.
- `duplicate_or_conflicting_graph`: Conflicting root nodes.
- `invalid_format_or_type`: Wrong scalar types or ISO formats.
- `fetch_or_render_failure`: Network or SSRF blocks.
- `monitor_drift`: Baseline vs Current difference.
- `deployment_risk`: Advice flags for developers.
