# Nexora enquiry backend (Cloudflare Worker + D1)

This folder contains the server-side source for Nexora enquiry storage and a password-protected admin API. It is separate from GitHub Pages: GitHub Pages cannot execute backend code.

## What it provides
- Public `POST /api/enquiries` to validate and save a project enquiry in D1.
- Admin `POST /api/login` and `POST /api/logout`.
- Admin-only `GET /api/enquiries` (latest 200).
- Admin-only `PATCH /api/enquiries/:id` to set status to New, In Progress, or Completed.
- HttpOnly, Secure, SameSite=Strict signed session cookie (12-hour expiry).
- Origin check, request-size limit, field validation, and a honeypot field.

## Required Cloudflare setup
This is custom Nexora backend code, but it needs a hosting/runtime provider. The included deployment target is Cloudflare Workers + D1. This is not a third-party business API integration; Cloudflare hosts/runs the server and database. A Cloudflare account and user-controlled deployment are required. Nothing is live until deployed and tested.

1. Create a D1 database named `nexora-db`.
2. Run `schema.sql` against that database.
3. Create a Worker and upload `worker.js`.
4. Bind the D1 database to the Worker using binding name `DB`.
5. Set Worker variables/secrets:
   - `ALLOWED_ORIGIN` = `https://kitasupport21-hash.github.io`
   - Secret `ADMIN_PASSWORD` = a long, unique admin password.
   - Secret `SESSION_SECRET` = a randomly generated secret of at least 32 characters.
6. Give the Worker a public URL, for example `https://nexora-api.<your-subdomain>.workers.dev`.
7. Configure the website to use that exact API URL, then test submission and admin login before collecting real customer data.

## Security and privacy notes
- Never put `ADMIN_PASSWORD` or `SESSION_SECRET` in website files or GitHub.
- This API stores the name, email, requested service, project details, status and creation time. It does not store a phone number or IP address.
- Limit access to the Worker dashboard and database. Use a strong unique password and rotate secrets if exposed.
- Add a privacy notice explaining what is collected, why, who can access it, and how deletion requests are handled before enabling live collection.
- This starter does not yet include password reset, multiple admin accounts, email notifications, exports, or automated deletion/retention. Add these before scaling.
- No customer data is sent to WhatsApp or email by this backend. The admin reviews enquiries in the dashboard/API.

## Local checks
Review the code and SQL before deployment. Do not accept live enquiries into this backend until the Worker, D1 binding, secrets, origin and website API integration are all configured and tested.
