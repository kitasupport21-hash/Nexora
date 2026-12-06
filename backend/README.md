# Nexora enquiry backend

## Provisioned resources
- Cloudflare D1 database: `nexora-db` (APAC)
- Worker: `nexora-api`
- Worker URL: `https://nexora-api.nexora-digital-hq-2026.workers.dev`
- Database binding: `DB`
- Database schema: `schema.sql` has been applied successfully.
- Worker source: `worker.js` deployed successfully.

## Current deployment status
The database and Worker are created. Cloudflare reports both required secret bindings (`ADMIN_PASSWORD` and `SESSION_SECRET`) as present, alongside the `DB` binding. The admin dashboard login has been opened successfully, two test enquiries were saved, and a status change to `In Progress` was confirmed to persist after refresh and in D1. Secret values are not readable through this check. The public health endpoint and a fresh live-site enquiry still need a separate final check. This is not a full security audit.

## Finish configuration in Cloudflare
1. Open Cloudflare Dashboard → **Workers & Pages** → **nexora-api**.
2. Open **Settings** → **Variables and Secrets**.
3. If either secret binding is missing, add it as a **Secret** value (not a plain text variable):
   - `ADMIN_PASSWORD`: choose a long, unique password and keep it private.
   - `SESSION_SECRET`: generate a random secret with at least 32 bytes of entropy and keep it private.
4. Save/deploy the updated Worker.
5. Test `https://nexora-api.nexora-digital-hq-2026.workers.dev/api/health`; it should return `{"ok":true}`.
6. Open `https://nexora-api.nexora-digital-hq-2026.workers.dev/admin` and log in with the ADMIN_PASSWORD you created.
7. Submit a fresh test enquiry from the live Nexora website. Confirm it appears in the admin dashboard and test each status (New, In Progress, Completed).

Never share either secret in chat, screenshots, source files, or GitHub. If either is exposed, rotate it immediately.

## API
- Public `POST /api/enquiries`: validates and stores name, email, service, details, status and timestamp in D1.
- Public `GET /api/health`: health response.
- Admin `POST /api/login` and `POST /api/logout`.
- Admin-only `GET /api/enquiries`: latest 200 records.
- Admin-only `PATCH /api/enquiries/:id`: update status to New, In Progress, or Completed.
- Admin UI: `/admin`.

## Privacy and security
- The website does not print the WhatsApp number as visible text. The WhatsApp destination remains encoded in the link so customers can start a chat.
- The email address is public by design.
- The enquiry API stores customer name, email, service and project details. Publish a privacy notice and explain retention/access before collecting real enquiries.
- Admin uses an HttpOnly, Secure, SameSite=Strict signed session cookie with a 12-hour expiry.
- The API has basic input validation, a body size limit, a honeypot field, and an origin allow-list for the public site.
- This starter does not include password reset, multiple admin users, automated deletion/retention, notifications, or exports.
- Do not treat this as a fully audited production security system. Review, test and add rate limiting/abuse protection before promoting it widely.
