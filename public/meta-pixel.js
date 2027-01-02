(function () {
  var CONSENT_KEY = 'ls_meta_consent';
  var CHECKOUT_KEY = 'ls_meta_checkout_id';
  var path = window.location.pathname || '/';

  function captureThankYouSession() {
    if (path.indexOf('/thank-you') !== 0) return;
    try {
      var params = new URLSearchParams(window.location.search);
      var sessionId = params.get('session_id') || '';
      if (sessionId) {
        window.__lawstackSessionId = sessionId;
        sessionStorage.setItem('ls_thank_you_session', sessionId);
        params.delete('session_id');
        var next = window.location.pathname + (params.toString() ? '?' + params.toString() : '') + window.location.hash;
        window.history.replaceState({}, '', next);
      } else if (!window.__lawstackSessionId) {
        window.__lawstackSessionId = sessionStorage.getItem('ls_thank_you_session') || '';
      }
    } catch (e) {}
  }

  captureThankYouSession();

  function blockedPath() {
    return (
      path.indexOf('/agent') === 0 ||
      path.indexOf('/download') === 0 ||
      path.indexOf('/api') === 0
    );
  }

  function isProductionHost() {
    var host = window.location.hostname;
    return host === 'lawstack.co' || host === 'www.lawstack.co';
  }

  function gpcOn() {
    return navigator.globalPrivacyControl === true;
  }

  function readConsent() {
    try {
      return localStorage.getItem(CONSENT_KEY) || '';
    } catch (e) {
      return '';
    }
  }

  function writeConsent(value) {
    try {
      localStorage.setItem(CONSENT_KEY, value);
    } catch (e) {}
  }

  function cookie(name) {
    var parts = ('; ' + document.cookie).split('; ' + name + '=');
    if (parts.length < 2) return '';
    return decodeURIComponent(parts.pop().split(';').shift() || '');
  }

  function utmParams() {
    var params = new URLSearchParams(window.location.search);
    var keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'];
    var out = {};
    keys.forEach(function (key) {
      var value = params.get(key);
      if (value) out[key] = value.slice(0, 120);
    });
    return out;
  }

  function hidePrivacyChoices() {
    document.querySelectorAll('[data-privacy-choices]').forEach(function (el) {
      el.hidden = true;
    });
  }

  function showPrivacyChoices() {
    document.querySelectorAll('[data-privacy-choices]').forEach(function (el) {
      el.hidden = false;
    });
  }

  function banner() {
    return document.querySelector('[data-consent-banner]');
  }

  function showBanner() {
    var el = banner();
    if (el) el.hidden = false;
  }

  function hideBanner() {
    var el = banner();
    if (el) el.hidden = true;
  }

  function ensureBanner() {
    if (banner()) return;
    var wrap = document.createElement('div');
    wrap.className = 'consent-banner';
    wrap.setAttribute('data-consent-banner', '');
    wrap.setAttribute('role', 'dialog');
    wrap.setAttribute('aria-labelledby', 'consent-banner-title');
    wrap.hidden = true;
    wrap.innerHTML =
      '<div class="wrap consent-banner-inner">' +
      '<p id="consent-banner-title"><strong>Advertising measurement.</strong> With your permission, LawStack uses Meta to measure ad visits and purchases. You can change this later in Privacy choices.</p>' +
      '<p class="small" data-consent-gpc hidden>Your browser’s Global Privacy Control is on, so advertising measurement stays off.</p>' +
      '<div class="consent-banner-actions">' +
      '<button type="button" class="btn btn-secondary" data-consent-decline>Decline</button>' +
      '<button type="button" class="btn btn-secondary" data-consent-accept>Accept</button>' +
      '<button type="button" class="btn btn-secondary" data-consent-close hidden>Close</button>' +
      '</div></div>';
    document.body.appendChild(wrap);
    wrap.querySelector('[data-consent-accept]').addEventListener('click', function () {
      if (gpcOn()) {
        writeConsent('declined');
        hideBanner();
        return;
      }
      writeConsent('accepted');
      hideBanner();
      startTracking();
    });
    wrap.querySelector('[data-consent-decline]').addEventListener('click', function () {
      writeConsent('declined');
      hideBanner();
    });
    wrap.querySelector('[data-consent-close]').addEventListener('click', function () {
      hideBanner();
    });
  }

  function liveStripeLinks() {
    return Array.prototype.slice.call(document.querySelectorAll('a[data-ga-checkout-id]')).filter(function (link) {
      var href = link.getAttribute('href') || '';
      return href.indexOf('https://buy.stripe.com/') === 0;
    });
  }

  function appendCheckoutId(id) {
    if (!id) return;
    liveStripeLinks().forEach(function (link) {
      try {
        var url = new URL(link.href);
        url.searchParams.set('client_reference_id', id);
        link.href = url.toString();
      } catch (e) {}
    });
  }

  function storeCheckoutAttribution() {
    var existing = '';
    try {
      existing = localStorage.getItem(CHECKOUT_KEY) || '';
    } catch (e) {}
    if (existing) {
      appendCheckoutId(existing);
      return Promise.resolve(existing);
    }
    return fetch('/api/meta-checkout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(
        Object.assign(
          {
            consent: true,
            fbc: cookie('_fbc'),
            fbp: cookie('_fbp'),
          },
          utmParams(),
        ),
      ),
    })
      .then(function (resp) {
        return resp.json();
      })
      .then(function (data) {
        if (data && data.ok && data.id) {
          try {
            localStorage.setItem(CHECKOUT_KEY, data.id);
          } catch (e) {}
          appendCheckoutId(data.id);
          return data.id;
        }
        return '';
      })
      .catch(function () {
        return '';
      });
  }

  function track(eventName, params, eventId) {
    if (typeof window.fbq !== 'function') return;
    if (eventId) window.fbq('track', eventName, params || {}, { eventID: eventId });
    else window.fbq('track', eventName, params || {});
  }

  function fireStandardEvents() {
    var viewEl = document.querySelector('[data-ga-view-item]');
    if (viewEl) {
      try {
        var item = JSON.parse(viewEl.getAttribute('data-ga-view-item') || '{}');
        if (item && item.item_id) {
          track('ViewContent', {
            content_ids: [item.item_id],
            content_name: item.item_name || item.item_id,
            content_type: 'product',
            value: Number(item.price) || 0,
            currency: 'USD',
          });
        }
      } catch (e) {}
    }

    document.addEventListener('click', function (ev) {
      var target = ev.target && ev.target.closest ? ev.target.closest('a') : null;
      if (!target) return;
      var href = target.getAttribute('href') || '';
      if (href.indexOf('https://buy.stripe.com/') !== 0) return;
      var checkoutId = target.getAttribute('data-ga-checkout-id');
      if (!checkoutId) return;
      var price = Number(target.getAttribute('data-ga-checkout-price')) || 0;
      var name = target.getAttribute('data-ga-checkout-name') || checkoutId;
      track('InitiateCheckout', {
        content_ids: [checkoutId],
        content_name: name,
        content_type: 'product',
        value: price,
        currency: 'USD',
        num_items: 1,
      });
    });
  }

  function firePurchase(order) {
    if (!order || !order.event_id) return;
    var dedupKey = 'ls_meta_purchase_' + order.event_id;
    try {
      if (localStorage.getItem(dedupKey)) return;
      localStorage.setItem(dedupKey, '1');
    } catch (e) {}
    var value = order.amountTotal != null ? Number(order.amountTotal) : Number(order.price) || 0;
    var currency = (order.currency || 'USD').toUpperCase();
    track(
      'Purchase',
      {
        content_ids: [order.slug],
        content_name: order.name || order.slug,
        content_type: 'product',
        value: value,
        currency: currency,
      },
      order.event_id,
    );
  }

  var pixelId = '';
  var started = false;

  function loadPixel() {
    if (started || !pixelId) return;
    started = true;
    window.fbq =
      window.fbq ||
      function () {
        window.fbq.q = window.fbq.q || [];
        window.fbq.q.push(arguments);
      };
    window.fbq.l = 1 * new Date();
    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://connect.facebook.net/en_US/fbevents.js';
    script.onload = function () {
      window.fbq('set', 'autoConfig', false, pixelId);
      window.fbq('init', pixelId);
      window.fbq('track', 'PageView');
      fireStandardEvents();
      if (window.__lawstackPaidOrder) firePurchase(window.__lawstackPaidOrder);
    };
    document.head.appendChild(script);
  }

  function startTracking() {
    if (gpcOn() || readConsent() !== 'accepted') return;
    storeCheckoutAttribution().then(function () {
      loadPixel();
    });
  }

  window.lawstackPrivacyChoices = function () {
    ensureBanner();
    var wrap = banner();
    var gpcNote = wrap && wrap.querySelector('[data-consent-gpc]');
    var accept = wrap && wrap.querySelector('[data-consent-accept]');
    var decline = wrap && wrap.querySelector('[data-consent-decline]');
    var close = wrap && wrap.querySelector('[data-consent-close]');
    if (gpcOn()) {
      if (gpcNote) gpcNote.hidden = false;
      if (accept) accept.hidden = true;
      if (decline) decline.hidden = true;
      if (close) close.hidden = false;
    } else {
      if (gpcNote) gpcNote.hidden = true;
      if (accept) accept.hidden = false;
      if (decline) decline.hidden = false;
      if (close) close.hidden = true;
    }
    showBanner();
  };

  window.addEventListener('lawstack:order-confirmed', function (ev) {
    window.__lawstackPaidOrder = ev.detail || null;
    if (started) firePurchase(window.__lawstackPaidOrder);
  });

  document.addEventListener('click', function (ev) {
    var link = ev.target && ev.target.closest ? ev.target.closest('[data-privacy-choices]') : null;
    if (!link) return;
    ev.preventDefault();
    window.lawstackPrivacyChoices();
  });

  if (!isProductionHost() || blockedPath()) {
    hidePrivacyChoices();
    return;
  }

  fetch('/api/meta-config', { headers: { Accept: 'application/json' }, cache: 'no-store' })
    .then(function (resp) {
      return resp.json();
    })
    .then(function (cfg) {
      if (!cfg || !cfg.enabled || !cfg.pixelId) {
        hidePrivacyChoices();
        return;
      }
      pixelId = String(cfg.pixelId);
      showPrivacyChoices();
      ensureBanner();
      if (gpcOn()) {
        writeConsent('declined');
        hideBanner();
        return;
      }
      var choice = readConsent();
      if (choice === 'accepted') startTracking();
      else if (choice !== 'declined') showBanner();
    })
    .catch(function () {
      hidePrivacyChoices();
    });
})();
