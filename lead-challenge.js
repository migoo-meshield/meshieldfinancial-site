(() => {
  const container = document.querySelector('[data-lead-challenge]');
  if (!container) return;
  let widget, apiTimer;
  let mounting = false, stopped = false;
  const setState = state => { container.dataset.leadVerification = state; };
  const stop = state => {
    if (stopped || widget !== undefined) return;
    stopped = true;
    clearTimeout(apiTimer);
    setState(state);
    container.textContent = document.documentElement.lang === 'ht'
      ? 'Verifikasyon an pa disponib. Tanpri rafrechi paj la epi eseye ankò.'
      : 'Verification is unavailable. Please refresh the page and try again.';
  };
  window.leadChallenge = {
    response() { return widget === undefined ? '' : window.turnstile.getResponse(widget); },
    reset() {
      if (widget !== undefined) {
        setState('awaiting_verification');
        window.turnstile.reset(widget);
      }
    },
  };

  async function mount() {
    if (stopped || mounting || widget !== undefined || typeof window.turnstile?.render !== 'function') return;
    mounting = true;
    setState('fetching_configuration');
    let sitekey;
    try {
      const url = new URL(container.dataset.endpoint, location.href);
      url.searchParams.set('challenge', '1');
      const response = await fetch(url, { signal: AbortSignal.timeout(7000) });
      if (!response.ok) throw new Error('Challenge unavailable');
      ({ sitekey } = await response.json());
      if (typeof sitekey !== 'string' || !sitekey) throw new Error('Missing sitekey');
    } catch {
      stop('configuration_unavailable');
      return;
    }
    if (stopped) return;
    try {
      setState('awaiting_verification');
      widget = window.turnstile.render(container, {
        sitekey, action: container.dataset.leadChallenge,
        callback: () => setState('verified'),
        'expired-callback': () => setState('verification_expired'),
        'timeout-callback': () => setState('verification_timed_out'),
        'error-callback': () => { setState('verification_error'); return false; },
      });
      if (typeof widget !== 'string' || !widget) { widget = undefined; stop('widget_unavailable'); return; }
      clearTimeout(apiTimer);
    } catch {
      stop('widget_unavailable');
    }
  }
  window.renderLeadChallenge = mount;
  const onScriptLoad = () => {
    if (stopped || mounting || widget !== undefined) return;
    if (typeof window.turnstile?.ready === 'function') {
      try { window.turnstile.ready(mount); } catch {
        // The provider first installs a bootstrap stub. Native script load can
        // fire before that stub becomes the real API, where ready() throws.
        // Keep the provider's official onload callback and timeout active.
        if (!stopped && !mounting && widget === undefined) setState('provider_bootstrapping');
      }
    } else if (typeof window.turnstile?.render === 'function') {
      void mount();
    }
  };

  setState('loading_verification');
  apiTimer = setTimeout(() => stop(mounting ? 'configuration_timed_out' : 'script_timed_out'), 12000);
  if (typeof window.turnstile?.render === 'function') { onScriptLoad(); return; }
  const script = document.createElement('script');
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?onload=renderLeadChallenge&render=explicit';
  script.async = true;
  script.addEventListener('load', onScriptLoad, { once: true });
  script.addEventListener('error', () => stop('script_unavailable'), { once: true });
  document.head.append(script);
})();
