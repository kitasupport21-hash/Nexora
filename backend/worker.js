const SESSION_SECONDS = 60 * 60 * 12;
const COOKIE = "__Host-nexora_session";

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
  });
}
function base64url(bytes) {
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}
function fromBase64url(value) {
  const padded = value.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((value.length + 3) % 4);
  return Uint8Array.from(atob(padded), c => c.charCodeAt(0));
}
async function sign(value, secret) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return base64url(new Uint8Array(await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(value))));
}
async function makeSession(secret) {
  const payload = base64url(new TextEncoder().encode(JSON.stringify({ exp: Math.floor(Date.now()/1000) + SESSION_SECONDS })));
  return payload + "." + await sign(payload, secret);
}
async function validSession(request, secret) {
  const cookie = request.headers.get("Cookie") || "";
  const match = cookie.split(";").map(x => x.trim()).find(x => x.startsWith(COOKIE + "="));
  if (!match) return false;
  const token = match.slice(COOKIE.length + 1);
  const parts = token.split(".");
  if (parts.length !== 2) return false;
  const expected = await sign(parts[0], secret);
  if (expected.length !== parts[1].length) return false;
  let diff = 0;
  for (let i=0; i<expected.length; i++) diff |= expected.charCodeAt(i) ^ parts[1].charCodeAt(i);
  if (diff !== 0) return false;
  try { return JSON.parse(new TextDecoder().decode(fromBase64url(parts[0]))).exp > Math.floor(Date.now()/1000); }
  catch { return false; }
}
function cookie(value, maxAge) {
  return `${COOKIE}=${value}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${maxAge}`;
}
function sameOrigin(request, env) {
  const origin = request.headers.get("Origin");
  return !origin || origin === env.ALLOWED_ORIGIN;
}
async function readBody(request) {
  const text = await request.text();
  if (text.length > 16000) throw new Error("Request too large");
  return JSON.parse(text);
}
function clean(value, max) { return String(value || "").trim().slice(0, max); }

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: { "Allow": "GET, POST, PATCH, OPTIONS" } });
    if (!url.pathname.startsWith("/api/")) return json({ error: "Not found" }, 404);
    if (!env.DB || !env.ADMIN_PASSWORD || !env.SESSION_SECRET || !env.ALLOWED_ORIGIN) return json({ error: "Backend is not configured" }, 503);

    try {
      if (request.method !== "GET" && !sameOrigin(request, env)) return json({ error: "Origin not allowed" }, 403);

      if (url.pathname === "/api/health" && request.method === "GET") {
        return json({ ok: true, service: "Nexora enquiry backend" });
      }

      if (url.pathname === "/api/enquiries" && request.method === "POST") {
        const body = await readBody(request);
        if (clean(body.website, 200)) return json({ ok: true }, 202); // honeypot
        const name = clean(body.name, 80);
        const email = clean(body.email, 120);
        const service = clean(body.service, 80);
        const details = clean(body.details, 1500);
        if (!name || !email || !service || !details || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          return json({ error: "Please provide valid enquiry details." }, 400);
        }
        const result = await env.DB.prepare(
          "INSERT INTO enquiries (name,email,service,details,status,created_at) VALUES (?,?,?,?, 'New', datetime('now'))"
        ).bind(name, email, service, details).run();
        return json({ ok: true, id: result.meta.last_row_id }, 201);
      }

      if (url.pathname === "/api/login" && request.method === "POST") {
        const body = await readBody(request);
        const password = clean(body.password, 256);
        if (password !== env.ADMIN_PASSWORD) return json({ error: "Incorrect password." }, 401);
        const session = await makeSession(env.SESSION_SECRET);
        return json({ ok: true }, 200, { "Set-Cookie": cookie(session, SESSION_SECONDS) });
      }

      if (url.pathname === "/api/logout" && request.method === "POST") {
        return json({ ok: true }, 200, { "Set-Cookie": cookie("", 0) });
      }

      if (!await validSession(request, env.SESSION_SECRET)) return json({ error: "Please log in." }, 401);

      if (url.pathname === "/api/enquiries" && request.method === "GET") {
        const result = await env.DB.prepare(
          "SELECT id,name,email,service,details,status,created_at FROM enquiries ORDER BY id DESC LIMIT 200"
        ).all();
        return json({ enquiries: result.results || [] });
      }

      const match = url.pathname.match(/^\/api\/enquiries\/(\d+)$/);
      if (match && request.method === "PATCH") {
        const body = await readBody(request);
        const status = clean(body.status, 30);
        if (!["New", "In Progress", "Completed"].includes(status)) return json({ error: "Invalid status." }, 400);
        const result = await env.DB.prepare("UPDATE enquiries SET status=? WHERE id=?").bind(status, Number(match[1])).run();
        if (!result.meta.changes) return json({ error: "Enquiry not found." }, 404);
        return json({ ok: true });
      }

      return json({ error: "Not found" }, 404);
    } catch (error) {
      return json({ error: error.message === "Request too large" ? error.message : "Server error." }, error.message === "Request too large" ? 413 : 500);
    }
  }
};
