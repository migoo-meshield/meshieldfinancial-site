const MAX_BYTES = 16 * 1024;
const WINDOW_MS = 10 * 60 * 1000;

export async function readLeadBody(request) {
  const reader = request.body?.getReader();
  if (!reader) throw new Error('missing_body');
  const decoder = new TextDecoder('utf-8', { fatal: true });
  let size = 0;
  let text = '';
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BYTES) throw new Error('body_too_large');
      text += decoder.decode(value, { stream: true });
    }
    return JSON.parse(text + decoder.decode());
  } catch (error) {
    await reader.cancel().catch(() => {});
    throw error;
  } finally {
    reader.releaseLock();
  }
}

export function configuredLeadHosts(env) {
  return new Set(String(env.LEAD_TURNSTILE_HOSTNAMES || '').split(',').map(value => value.trim()).filter(Boolean));
}

export async function protectLead(request, env, { action, email, message, service, token, diagnostics = false }) {
  const ip = request.headers.get('CF-Connecting-IP');
  const hosts = configuredLeadHosts(env);
  if (!env.LEAD_PROTECTION_DB || !env.LEAD_PROTECTION_HASH_SECRET || !env.LEAD_TURNSTILE_SECRET || !hosts.size || !ip) {
    return { status: 503, error: 'verification_unavailable' };
  }
  if (typeof token !== 'string' || !token || token.length > 2048) return { status: 403, error: 'verification_required' };

  const db = env.LEAD_PROTECTION_DB;
  const now = Date.now();
  let phase = 'staging_ingress';
  const unavailable = diagnostic => ({ status: 503, error: 'verification_unavailable', ...(diagnostics ? { diagnostic } : {}) });
  try {
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey('raw', encoder.encode(env.LEAD_PROTECTION_HASH_SECRET),
      { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
    const digest = async fields => Array.from(new Uint8Array(
      await crypto.subtle.sign('HMAC', key, encoder.encode(JSON.stringify(fields))),
    ), byte => byte.toString(16).padStart(2, '0')).join('');

    const window = Math.floor(now / WINDOW_MS);
    const ipKey = await digest(['rate', ip, window]);
    const rate = await db.prepare(
      'INSERT INTO lead_ingress (key, expires_at, hits) VALUES (?, ?, 1) ' +
      'ON CONFLICT(key) DO UPDATE SET hits = hits + 1 WHERE hits < 12 RETURNING hits',
    ).bind(ipKey, (window + 1) * WINDOW_MS).first();
    if (!rate) return { status: 429, error: 'rate_limited' };

    phase = 'staging_siteverify_request';
    const verification = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST', redirect: diagnostics ? 'manual' : 'error', signal: AbortSignal.timeout(5000),
      body: new URLSearchParams({ secret: env.LEAD_TURNSTILE_SECRET, response: token, remoteip: ip }),
    });
    if (!verification.ok) {
      if (diagnostics && verification.headers.get('CF-Mitigated') === 'challenge') return unavailable('staging_siteverify_challenged');
      const edge = diagnostics ? verification.headers.get('CF-Error-Type') || '' : '';
      return unavailable(/^[0-9]{3,4}$/.test(edge) ? 'staging_siteverify_cf_' + edge : 'staging_siteverify_http_' + verification.status);
    }
    phase = 'staging_siteverify_response';
    const result = await verification.json();
    if (!result.success || result.action !== action || !hosts.has(result.hostname)) {
      return { status: 403, error: 'verification_failed' };
    }

    phase = 'staging_dedupe';
    const id = await digest(['duplicate', email, service, message.normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim()]);
    const claim = await db.prepare(
      'INSERT INTO lead_ingress (key, expires_at, hits) VALUES (?, ?, 1) ' +
      'ON CONFLICT(key) DO UPDATE SET expires_at = excluded.expires_at WHERE lead_ingress.expires_at <= ? RETURNING key',
    ).bind(id, now + WINDOW_MS, now).first();
    // Delete a bounded batch using the expiration index.
    await db.prepare('DELETE FROM lead_ingress WHERE key IN (SELECT key FROM lead_ingress WHERE expires_at <= ? LIMIT 30)')
      .bind(now).run().catch(() => {});
    return claim ? { fingerprint: id } : { status: 409, error: 'duplicate_submission' };
  } catch {
    return unavailable(phase);
  }
}
