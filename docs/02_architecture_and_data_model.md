# Phase 2: Architecture and Data Model

## Objective
Establish the system architecture, technology stack, and core relational data model that supports tenant isolation, async processing, and strict structured data tracking.

## Technology Stack
- **Language:** Python 3.12
- **Web Framework:** FastAPI (with Pydantic v2 core)
- **Database:** PostgreSQL (SQLAlchemy 2, Alembic migrations)
- **Caching/Queue:** Redis + Celery
- **Scraping Engine:** Playwright (for JS), httpx (for raw), BeautifulSoup/lxml (parsing)
- **DevOps:** Docker Compose, GitHub Actions, OpenTelemetry, S3-compatible storage.
- **Billing:** Stripe webhooks synchronization.

## System Architecture Overview
The system relies on an API layer handling authentication and routing. Fast synchronous validation happens entirely in memory. Full URL analysis triggers an asynchronous Celery task pipeline:
`API -> Job Row -> Redis Queue -> Worker (Fetch) -> Worker (Extract/Validate) -> DB Update -> Webhook Trigger`.

## Core Data Model
### Identities & Multitenancy
- **Workspace:** The billing and isolation boundary constraint.
- **User:** Member of a workspace.
- **ApiKey:** Hashed at rest, associated with a Workspace. Provides programmatic access.

### Core Domain
- **Site:** Represents a domain name / project.
- **AnalysisJob:** Tracks the state and metadata of a single request (status, URL/HTML input).
- **FetchSnapshot / RenderSnapshot:** S3 pointers or raw blobs of the HTTP payload and post-JS DOM.
- **ExtractionResult:** Output of the deterministic extractor.
- **ExistingMarkupGraph:** The validated RDF/JSON-LD graph currently active on the page.
- **SuggestedMarkupGraph:** The ideal generated JSON-LD for the target page type.
- **ValidationResult:** The umbrella record holding an analysis pass.
- **Issue:** Findings mapped to a ValidationResult (contains issue codes, severity, evidence).
- **DeploymentRecommendation:** Steps and flags provided to the developer.

### Monitoring & Usage
- **Monitor:** A scheduled verification constraint on a Site + URL + PageType.
- **MonitorRun:** History of executions for a Monitor.
- **Alert:** Triggered instances when a MonitorRun discovers semantic drift.
- **UsageEvent:** Atomic records for metered billing.
- **WebhookEndpoint:** Customer-defined endpoints receiving async job completion and alerts.
- **AuditLog:** Security record of key mutations (API keys, Monitors, Webhooks).
