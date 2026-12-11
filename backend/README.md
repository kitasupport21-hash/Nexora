# Nexora backend

This document describes the currently deployed Cloudflare Worker and D1-backed features. The Worker is the API for the public Nexora website, client portal and private admin dashboard.

## Deployed resources

- Cloudflare Worker: `nexora-api`
- Worker URL: https://nexora-api.nexora-digital-hq-2026.workers.dev
- Health endpoint: https://nexora-api.nexora-digital-hq-2026.workers.dev/api/health
- Admin dashboard: https://nexora-api.nexora-digital-hq-2026.workers.dev/admin
- D1 database: `nexora-db` (APAC)
- Worker database binding: `DB`
- Required secret bindings: `ADMIN_PASSWORD` and `SESSION_SECRET`

The live Worker source and D1 schema were checked against the deployed Cloudflare resources on 2026-12-11. Never put secret values in this repository or in chat. Secret values cannot be read back from the dashboard/API.

## API routes

### Public routes

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Health response |
| POST | `/api/login` | Admin login; establishes a protected session |
| POST | `/api/logout` | Ends the admin session |
| POST | `/api/enquiries` | Validates and stores a website enquiry |
| GET | `/api/help` | Returns published bilingual help articles only |
| GET | `/api/reviews` | Returns approved public reviews only |
| POST | `/api/reviews` | Submits a review for moderation |
| POST | `/api/projects` | Creates a client project request and one-time credentials |
| POST | `/api/projects/track` | Looks up project status using its reference/access credentials |
| POST | `/api/support/tickets` | Creates a support ticket and one-time credentials |
| POST | `/api/support/lookup` | Looks up a support ticket using its credentials |
| POST | `/api/support/reply` | Adds a customer reply to a support ticket |

### Admin-only routes

These routes require a valid authenticated admin session. The dashboard is served at `/admin`.

| Method | Route | Purpose |
| --- | --- | --- |
| GET | `/api/enquiries` | Lists recent enquiries |
| GET | `/api/projects` | Lists project requests |
| GET | `/api/support/tickets` | Lists tickets with their message threads |
| GET | `/api/admin/reviews` | Lists reviews for moderation |
| GET | `/api/admin/help` | Lists all help articles, including unpublished drafts |
| GET | `/api/analytics` | Reads stored analytics events |
| PATCH | `/api/enquiries/:id` | Updates an enquiry status |
| PATCH | `/api/projects/:id` | Updates a project status/admin note |
| PATCH | `/api/support/tickets/:id` | Updates a support ticket status |
| PATCH | `/api/admin/reviews/:id` | Moderates a review |
| PATCH | `/api/admin/help/:id` | Edits bilingual help content and publish state |
| POST | `/api/support/reply` | Admin reply is accepted only with an authenticated session |

The dashboard supports English and Bahasa Indonesia. Help articles can be edited in both languages and published/unpublished; the public endpoint returns only published articles.

## Data and one-time credentials

D1 contains the tables `enquiries`, `enquiry_rate_limits`, `project_requests`, `support_tickets`, `support_messages`, `reviews`, `help_articles`, `analytics_events`, and `public_rate_limits`, and `submission_idempotency` (plus Cloudflare's internal `_cf_KV` table).

Project submissions include a persistent client request ID. The backend stores the original project response against that ID so a retry after a timeout or page refresh does not create another project. The idempotency record stores the temporary original response (including one-time credentials) encrypted with AES-GCM using key material derived from `SESSION_SECRET`. Cached idempotency responses expire after 24 hours and expired rows are deleted the next time a matching idempotent route is checked. Project and support access credentials are shown to the requester at creation time. Only a derived access hash is stored; administrators cannot recover the original access key. The requester must save the displayed code and key securely.

The website's project cost guide is indicative only, not a fixed quote or delivery commitment. The public Demos page runs three browser-based tools: ShopFlow saves product, stock and order records locally; BookFlow saves services and appointments locally and checks overlapping time slots; SiteForge generates a standalone HTML website. These records remain in the current browser on the current device and are not sent to this Worker or synchronised across devices. ShopFlow does not process payments, BookFlow does not send automated reminders, and SiteForge does not publish a domain automatically.

## Abuse controls and session security

- Public enquiry submission has no hourly per-IP submission cap. Each form submission sends a unique `request_id`; the D1 unique index on `enquiries.request_id` prevents duplicate records when the same request is retried. Genuine new submissions use a fresh ID and are accepted.
- Project creation: no hourly submission cap; repeated retries with the same request ID return the original saved credentials instead of creating another project.
- Project tracking: thirty per IP per hour.
- Support ticket creation: five per IP per hour.
- Support lookup: thirty per IP per hour.
- Support replies: twelve per IP per hour.
- Review submission: four per IP per hour.
- Rate-limit storage uses a secret-derived IP hash rather than storing the raw IP address.
- Admin login attempts are limited to ten per IP per hour; the limit stores only a secret-derived IP hash.
- Admin endpoints are behind the session authentication guard.
- Admin session cookie is HttpOnly, Secure and SameSite=Strict, with a 12-hour expiry.
- Public help exposes published articles only; public reviews expose approved reviews only.

These are implementation notes, not a substitute for an independent penetration test or privacy/legal review.

## Final launch checks

1. Open the health endpoint in a browser and confirm it returns an `ok` response.
2. Open `/admin` and sign in using the private `ADMIN_PASSWORD`.
3. On the live site, submit a clearly labelled test enquiry and verify it appears in the dashboard; then remove/resolve the test record according to your retention policy.
4. In the client portal, test project submission/tracking and support ticket creation/lookup/reply using test data; verify both the customer and admin views.
5. Test review moderation and help article publish/unpublish in both English and Indonesian.
6. Check the site on an Android phone and test language switching, keyboard focus and all primary buttons.
7. Review the privacy notice, customer-data retention and operational support process before collecting real customer data.

A successful code check or deployment does not prove that every browser workflow works. Complete the live browser checks above before broad promotion.