(() => {
  const container = document.querySelector('[data-lead-challenge]');
  if (!container) return;
  let widget;
  window.leadChallenge = {
    response() { return widget === undefined ? '' : window.turnstile.getResponse(widget); },
    reset() { if (widget !== undefined) window.turnstile.reset(widget); },
  };
  window.renderLeadChallenge = async () => {
    try {
      const url = new URL(container.dataset.endpoint, location.href);
      url.searchParams.set('challenge', '1');
      const response = await fetch(url);
      if (!response.ok) throw new Error('Challenge unavailable');
      const { sitekey } = await response.json();
      if (!sitekey) throw new Error('Missing sitekey');
      widget = window.turnstile.render(container, { sitekey, action: container.dataset.leadChallenge });
    } catch {
      container.textContent = document.documentElement.lang === 'ht'
        ? 'Verifikasyon an pa disponib. Tanpri eseye ankò pita.'
        : 'Verification is unavailable. Please try again later.';
    }
  };
  const script = document.createElement('script');
  script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?onload=renderLeadChallenge&render=explicit';
  script.async = true;
  document.head.append(script);
})();
