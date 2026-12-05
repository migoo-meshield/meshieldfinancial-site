// Shared helper — not a route. Pages ignores files that start with "_".
//
// WHAT THIS DOES
// A bot or a sales person can send a form straight to /api/contact or
// /api/intake without ever loading the page, so the hidden honeypot field
// never catches them. This check looks at WHAT they wrote instead.
//
// Two simple rules, on purpose easy to read and easy to change:
//   1. A web link (http://, https:// or www.) anywhere in the form.
//      Real clients asking about tax or insurance almost never paste links.
//      Sales pitches almost always do (the Dec 3 2026 one did).
//   2. A well-known sales phrase (SEO, backlinks, free trial and the like).
//
// If a submission looks like spam, the endpoint answers "thank you" as usual,
// but nothing goes to Make.com, the lead log, Brevo, the alert or the
// thank-you email. A copy is kept in KV (see recordBlockedSpam) so a real
// lead caught by mistake can still be found.
//
// Make.com is NOT touched by any of this.

const LINK_PATTERN = /(https?:\/\/|www\.)/i;

// Lower case. Matched as whole words or phrases inside the text.
const SALES_PHRASES = [
  "seo",
  "backlink",
  "backlinks",
  "free trial",
  "guest post",
  "link building",
  "rank your website",
  "first page of google",
  "lead generation service"
];

/**
 * Returns a short reason ("link", "sales phrase: seo") when the fields look
 * like spam, or null when they look normal.
 */
export function spamReason(fields) {
  const text = Object.values(fields || {})
    .map((v) => (typeof v === "string" ? v : ""))
    .join(" \n ");

  if (LINK_PATTERN.test(text)) return "link";

  const lower = text.toLowerCase();
  for (const phrase of SALES_PHRASES) {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    if (new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`).test(lower)) {
      return `sales phrase: ${phrase}`;
    }
  }
  return null;
}

/**
 * Keep a copy of a blocked submission. Uses its own key prefix
 * ("blocked-spam:") so it never shows up in the team portal's Failed Leads
 * widget. Never throws. Kept for 90 days.
 */
export async function recordBlockedSpam(env, details) {
  const namespace =
    (env && (env.FAILED_LEADS || env.LEAD_BACKUP_KV || env.CHATBOT_STATS)) || null;
  if (!namespace || typeof namespace.put !== "function") return false;

  const at = new Date().toISOString();
  const key = `blocked-spam:${at}:${crypto.randomUUID().slice(0, 8)}`;
  try {
    await namespace.put(key, JSON.stringify({ ...details, blockedAt: at }), {
      expirationTtl: 90 * 24 * 60 * 60,
    });
    return true;
  } catch (err) {
    return false;
  }
}
