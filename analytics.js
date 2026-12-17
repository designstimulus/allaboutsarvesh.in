(() => {
  const measurementId = 'G-B6BN5620T9';
  const preferenceKey = 'portfolio-analytics';
  let preference;

  try {
    preference = localStorage.getItem(preferenceKey);
  } catch {
    preference = null;
  }

  function startAnalytics() {
    if (document.querySelector('script[data-portfolio-analytics]')) return;

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    tag.dataset.portfolioAnalytics = '';

    window.dataLayer = window.dataLayer || [];
    function gtag() {
      window.dataLayer.push(arguments);
    }

    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', measurementId, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    document.head.append(tag);
  }

  function clearAnalyticsCookies() {
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.split('=')[0].trim();
      if (name !== '_ga' && name !== '_ga_' + measurementId.slice(2)) continue;
      document.cookie = name + '=; Max-Age=0; Path=/';
      document.cookie = name + '=; Max-Age=0; Path=/; Domain=allaboutsarvesh.in';
    }
  }

  const panel = document.createElement('section');
  panel.className = 'analytics-choices';
  panel.setAttribute('aria-labelledby', 'analytics-choices-title');
  panel.hidden = preference === 'accepted' || preference === 'declined';
  panel.innerHTML = `
    <h2 id="analytics-choices-title">Analytics cookies</h2>
    <p>With your permission, this portfolio uses Google Analytics to count visits and see which pages people view. <a href="https://policies.google.com/technologies/partner-sites">How Google uses this data</a>.</p>
    <div class="analytics-choices__actions">
      <button type="button" data-analytics-choice="declined">Decline</button>
      <button type="button" data-analytics-choice="accepted">Allow analytics</button>
    </div>`;

  const settings = document.createElement('button');
  settings.className = 'analytics-settings';
  settings.type = 'button';
  settings.textContent = 'Privacy choices';
  settings.setAttribute('aria-expanded', String(!panel.hidden));
  panel.id = 'portfolio-analytics-choices';
  settings.setAttribute('aria-controls', panel.id);
  const footer = document.querySelector('.portfolio-footer__bottom, .study-footer__bottom')
    || document.querySelector('footer');
  (footer || document.body).append(settings);
  document.body.append(panel);

  let openedFromFooter = false;
  settings.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    settings.setAttribute('aria-expanded', String(!panel.hidden));
    if (!panel.hidden) {
      openedFromFooter = true;
      panel.querySelector('button').focus();
    }
  });

  panel.addEventListener('click', (event) => {
    const choice = event.target.closest('[data-analytics-choice]')?.dataset.analyticsChoice;
    if (!choice) return;

    const previous = preference;
    preference = choice;

    try {
      localStorage.setItem(preferenceKey, choice);
    } catch {
      // The choice still applies on this page when storage is unavailable.
    }

    if (choice === 'accepted') {
      window['ga-disable-' + measurementId] = false;
      startAnalytics();
    } else {
      window['ga-disable-' + measurementId] = true;
      clearAnalyticsCookies();
      if (previous === 'accepted') {
        window.location.reload();
        return;
      }
    }

    panel.hidden = true;
    settings.setAttribute('aria-expanded', 'false');
    // Return focus when this panel was opened from the footer.
    if (openedFromFooter) settings.focus();
  });

  if (preference === 'accepted') startAnalytics();
})();
