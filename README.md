# Nexora

Nexora is a responsive digital studio website for website, app/PWA and business-software enquiries.

## Live website
https://kitasupport21-hash.github.io/Nexora/

## Main pages
- `index.html` — public website, interactive portfolio section and project enquiry form
- `demos.html` — three interactive browser tools: ShopFlow, BookFlow and SiteForge
- `privacy.html` — privacy information for enquiries
- `terms.html` — website terms of use

## Languages
- Public website, Privacy Policy and Terms support English (`EN`) and Indonesian (`ID`).
- The visitor's language preference is saved in the browser.
- The private admin dashboard also has `EN` / `ID` language controls, and the selected language is saved in the browser.

## Portfolio demos
- The portfolio contains three interactive browser-based business tools.
- ShopFlow manages a product catalogue, stock, cart, customer orders and order status locally.
- BookFlow manages service menus, customer appointments, time-slot conflicts and appointment status locally.
- SiteForge edits business details, renders a live website preview and exports a standalone HTML website.
- ShopFlow and BookFlow save their records in browser storage on the current device. SiteForge saves its draft in browser storage and generates an HTML file. These tools do not sync with a cloud database; ShopFlow does not process payments and BookFlow does not send automatic reminders.

## Enquiry flow
1. A visitor fills the project enquiry form.
2. The visitor chooses WhatsApp or Email.
3. On choosing an option, the website sends the entered name, email, service and project details to the Nexora Cloudflare Worker API for private storage.
4. The selected communication app opens with a prepared message. The visitor must review it and press Send; opening the app does not itself send the message.
5. The enquiry can be reviewed in the private admin dashboard. The admin dashboard supports English and Indonesian.

Enquiry submissions do not have an hourly per-IP cap. Each browser form submission sends a unique request ID; a database unique index makes safe retries and repeated taps idempotent without blocking genuine new enquiries.

## TapProof QA

- `tapproof.html` explains Nexora’s Android Chrome mobile website QA pilot service, what is checked, deliverables and current coverage limits.
- `tapproof-report-template.html` is a blank printable report template; it contains no fabricated client result or pass claim.
- Initial offer is a proposed USD 19 pilot for up to three pages and one key enquiry/booking journey, confirmed against scope before acceptance. Testing requires the site owner’s permission and uses approved test data.

## Backend
See [backend/README.md](backend/README.md) for Cloudflare Worker, D1 database, API and admin setup.

## Important launch checks
- Test the live enquiry form and confirm a test record appears in the admin dashboard.
- Confirm status changes (New, In Progress, Completed) save after refresh.
- Keep admin secrets private; never commit them to GitHub or share them in screenshots.
- Review the privacy policy and terms against the actual business practices before promoting the site.
- The browser tools are interactive local experiences, not cloud-hosted SaaS products. Online payments, shared multi-device records, automated reminders and domain publishing require separate integrations.


## Client portal

The bilingual client portal is available at `portal.html` and uses `portal.js` with the Nexora Worker API. It includes a project scope guide (indicative only), project request submission with one-time project code/access key, secure status lookup, support tickets and asynchronous replies, public approved reviews with moderation, and a searchable EN/ID help center. The project code/access key and support ticket code/access key must be saved by the requester; access keys are not recoverable by administrators because only hashes are stored. Retry-response records are encrypted before storage and automatically expired after 24 hours when a new idempotent submission is checked. Admin API routes are protected by the existing session login. Admins can edit both English and Indonesian help article titles and content, then publish or unpublish each article; only published articles appear in the public portal. The cost guide is not a fixed quote or delivery commitment.


## Project workspace, quotations and notifications

The client portal's project tracking section includes a credential-protected workspace with bilingual milestones, change requests, client notifications and issued quotations. Clients authenticate with their project code and one-time access key; the access key is stored as a secret-derived hash and is never returned by admin APIs. Admins manage milestones, review change requests, and issue quotations from the authenticated project card in the admin dashboard. Quotations are stored as issued records and can be printed or saved as PDF from the client portal. Notifications are in-portal only; no email, WhatsApp or push delivery is implied.

The public case-studies.html page contains illustrative concept case studies only. It does not claim completed client engagements, endorsements or measured outcomes. The page is included in sitemap.xml.

## Admin dashboard tools
- The private admin dashboard supports English and Indonesian, record search, status filters and date-range filters for enquiries, projects, support tickets and reviews.
- Each of those four sections can export the currently filtered records as CSV. Exported fields omit values whose names indicate hashes, secrets, passwords or access keys.
- Project status/internal notes, support replies and review moderation are managed from the dashboard. Admin API endpoints require an authenticated admin session.


## Project credentials and access-key rotation

Each newly submitted project receives a fresh cryptographically random project code and access key. The access key is stored only as a secret-derived hash; the plaintext key is shown once to the requester. Admins can regenerate a project's access key from that project's admin card. Regeneration immediately invalidates the previous key and updates the protected workspace credentials for that project's change requests and notifications. The existing project code remains stable for that same project so its history, milestones and quotations stay linked; a newly created project receives a new code and key. Regenerated keys are shown once and must be securely shared with the client.


## Public website trust and portfolio sections

The home page includes an About section, expanded service deliverables and a "Built by Nexora" showcase. The showcase labels the public website and client portal as Nexora-owned live builds and describes the admin dashboard as a private internal system; it does not claim these are external client projects. ShopFlow and ClassDesk remain clearly identified as concept demos. Animations and reduced-motion accessibility support are retained.
