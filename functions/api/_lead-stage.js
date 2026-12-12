// Route exact, protected staging aliases away from all production bindings.
export function leadEnvironment(request, env, productionOrigins, allowConnect) {
  const actual = new URL(request.url).origin;
  const claimed = request.headers.get('Origin');
  const publicOrigins = ['https://meshieldfinancial.com', 'https://www.meshieldfinancial.com'];
  if (publicOrigins.includes(actual)) return { env, origins: productionOrigins, staged: false };
  const website = env.LEAD_STAGE_WEBSITE_ORIGIN;
  const connect = env.LEAD_STAGE_CONNECT_ORIGIN;
  if (env.LEAD_STAGE_ENABLED !== 'true' ||
      !/^https:\/\/[a-z0-9-]+\.meshieldfinancial-site\.pages\.dev$/.test(website || '') ||
      !/^https:\/\/[a-z0-9-]+\.me-shield-connect\.pages\.dev$/.test(connect || '') ||
      actual !== website || (claimed && claimed !== website && !(allowConnect && claimed === connect))) return null;
  const origins = allowConnect ? [website, connect] : [website];
  return { staged: true, origins, env: {
    LEAD_PROTECTION_DB: env.LEAD_STAGE_DB,
    LEAD_PROTECTION_HASH_SECRET: env.LEAD_STAGE_HASH_SECRET,
    LEAD_TURNSTILE_SITE_KEY: env.LEAD_STAGE_TURNSTILE_SITE_KEY,
    LEAD_TURNSTILE_SECRET: env.LEAD_STAGE_TURNSTILE_SECRET,
    LEAD_TURNSTILE_HOSTNAMES: origins.map(value => new URL(value).hostname).join(','),
  } };
}
