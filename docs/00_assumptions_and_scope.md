# Phase 0: Assumptions and Final Scope

## Objective
Establish the boundaries, target audience, and explicit non-goals for the Schema QA and Monitoring API MVP, ensuring strict alignment with the founder's vision.

## Target Audience & Primary Wedge
**Audience:** Mid-market ecommerce teams and agencies using modern stacks (Shopify, Next.js, headless commerce).
**Primary Wedge:** Pre-deploy structured data QA and post-deploy drift monitoring. 
**Secondary Feature:** Generating recommended JSON-LD.

## Non-Negotiable Rules
1. **No SEO snake oil:** Never promise rankings, traffic, or guaranteed rich results.
2. **No Google display guarantees:** Valid markup does not force Google to show a rich snippet.
3. **No auto-deployment:** The MVP strictly provides recommendations, diffs, and instructions. It does not auto-inject JSON-LD into live sites.
4. **FAQ/QA limits:** `FAQPage` and `QAPage` support is **validation-only** and clearly labeled as limited-value for most sites (due to recent Google changes). Do not market it as a major win.
5. **No HowTo:** Excluded entirely from the MVP.
6. **Strictly Structured Data:** Ignore broad technical SEO checks (e.g., core web vitals, generic meta tags without schema relevance) to maintain focus.

## Supported Page Types
- `product_detail`
- `product_variant_group`
- `breadcrumb`
- `organization`
- `website`
- `webpage`
- `article`
- `faqpage` (Validate only)
- `qapage` (Validate only, conditional on formatting)

## Security & Operations Assumptions
- **Arbitrary Fetching:** Handled carefully as high-risk execution. SSRF protections are mandatory.
- **Tenant Isolation:** Public unauthenticated analyzer runs separately from authenticated workloads.
- **AI Usage:** Only used as a safe, controlled fallback for extraction/mapping when deterministic mapping fails or for human-readable explanations. Never for core logic or final rule validation.
