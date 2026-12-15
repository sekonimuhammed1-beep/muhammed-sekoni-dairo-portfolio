// Vercel serverless function: POST /api/contact
// Sends the contact form to your inbox through Resend. The API key is read from
// environment variables on the server and never reaches the browser.
//
// Required env vars:  RESEND_API_KEY, CONTACT_EMAIL
// Optional env vars:  CONTACT_FROM (default "Portfolio Contact <onboarding@resend.dev>"), ALLOWED_ORIGINS (comma separated)

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const MIN_FILL_MS = 2500;
const hits = new Map(); // best-effort per-instance rate limit

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

export function validate(b) {
  const errors = {};
  const name = String(b.name ?? "").trim();
  const email = String(b.email ?? "").trim();
  const subject = String(b.subject ?? "").trim();
  const message = String(b.message ?? "").trim();
  if (name.length < 2 || name.length > 80) errors.name = "Enter your name (2 to 80 characters).";
  if (!EMAIL_RE.test(email) || email.length > 254) errors.email = "Enter a valid email address.";
  if (subject.length < 3 || subject.length > 120) errors.subject = "Enter a subject (3 to 120 characters).";
  if (message.length < 10 || message.length > 3000) errors.message = "Write a message (10 to 3000 characters).";
  return { errors, clean: { name, email, subject, message } };
}

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 500) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW_MS)) hits.delete(k);
  return list.length > MAX_PER_WINDOW;
}

function originAllowed(req) {
  const origin = req.headers.origin;
  if (!origin) return true; // non-browser callers are still covered by validation and rate limiting
  const allowed = (process.env.ALLOWED_ORIGINS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const host = req.headers.host;
  try {
    const o = new URL(origin);
    if (o.host === host) return true;
    return allowed.includes(o.origin);
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ ok: false, message: "Method not allowed." });
  }
  if (!originAllowed(req)) return res.status(403).json({ ok: false, message: "Request not allowed." });

  const parsedBody = typeof req.body === "string" ? safeParse(req.body) : req.body;
  // Only accept a JSON object. JSON "null", arrays, and primitive values
  // must not cause property-access errors in the serverless function.
  const body =
    parsedBody && typeof parsedBody === "object" && !Array.isArray(parsedBody)
      ? parsedBody
      : {};

  // Spam checks. Bots get a fake success so they do not learn what tripped them.
  if (body.company_website) return res.status(200).json({ ok: true });
  if (typeof body.elapsed === "number" && body.elapsed < MIN_FILL_MS) {
    return res.status(429).json({ ok: false, message: "That was very fast. Please wait a moment and send again." });
  }

  const ip = String(req.headers["x-forwarded-for"] || req.socket?.remoteAddress || "unknown").split(",")[0].trim();
  if (rateLimited(ip)) return res.status(429).json({ ok: false, message: "Too many messages. Please try again in a few minutes." });

  const { errors, clean } = validate(body);
  if (Object.keys(errors).length) return res.status(400).json({ ok: false, errors });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form is not configured: set RESEND_API_KEY and CONTACT_EMAIL.");
    return res.status(503).json({ ok: false, message: "The contact form isn't set up yet." });
  }

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "Portfolio Contact <onboarding@resend.dev>",
        to: [to],
        reply_to: clean.email,
        subject: `[Portfolio] ${clean.subject.replace(/[\r\n]+/g, " ")}`,
        text: `From: ${clean.name} <${clean.email}>\n\n${clean.message}`,
        html: `<p><strong>From:</strong> ${esc(clean.name)} &lt;${esc(clean.email)}&gt;</p><p><strong>Subject:</strong> ${esc(
          clean.subject
        )}</p><hr><p style="white-space:pre-wrap">${esc(clean.message)}</p>`,
      }),
    });
    if (!r.ok) {
      console.error("Resend error", r.status, await r.text().catch(() => ""));
      return res.status(502).json({ ok: false, message: "The message could not be delivered." });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Resend request failed", err);
    return res.status(502).json({ ok: false, message: "The message could not be delivered." });
  }
}

function safeParse(s) {
  try {
    return JSON.parse(s);
  } catch {
    return {};
  }
}
