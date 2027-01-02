(function () {
  var form = document.querySelector('form[data-subscribe]');
  if (!form) return;

  var status = form.querySelector('[data-subscribe-status]');
  var success = document.querySelector('[data-subscribe-success]');
  var pdfLink = document.querySelector('[data-subscribe-pdf]');
  var htmlLink = document.querySelector('[data-subscribe-html]');
  var submit = form.querySelector('button[type="submit"]');

  function setStatus(text) {
    if (status) status.textContent = text || '';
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

  function trackLead() {
    try {
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'generate_lead', { method: 'free_checklist', currency: 'USD', value: 0 });
      }
    } catch (e) {}
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    setStatus('');

    var email = (form.querySelector('[name="email"]') || {}).value || '';
    var consentBox = form.querySelector('[name="consent"]');
    var honeypot = (form.querySelector('[name="website"]') || {}).value || '';
    var consent = Boolean(consentBox && consentBox.checked);

    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailOk || !consent) {
      setStatus('Enter a valid email address and check the consent box.');
      return;
    }

    if (submit) submit.disabled = true;
    setStatus('Saving your signup…');

    var payload = Object.assign(
      {
        email: email,
        consent: true,
        website: honeypot,
        source: window.location.pathname || '/free-checklist/',
      },
      utmParams(),
    );

    fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
      .then(function (resp) {
        return resp.json().then(function (data) {
          return { ok: resp.ok, data: data };
        });
      })
      .then(function (res) {
        if (!res.ok || !res.data || !res.data.ok) {
          setStatus((res.data && res.data.message) || 'The signup could not be saved. Email team@lawstack.co.');
          if (submit) submit.disabled = false;
          return;
        }
        form.hidden = true;
        if (success) {
          success.hidden = false;
          success.scrollIntoView({ block: 'nearest' });
        }
        if (pdfLink && res.data.downloadUrl) pdfLink.href = res.data.downloadUrl;
        if (htmlLink && res.data.printableUrl) htmlLink.href = res.data.printableUrl;
        setStatus('');
        trackLead();
      })
      .catch(function () {
        setStatus('Could not reach the signup server. Try again or email team@lawstack.co.');
        if (submit) submit.disabled = false;
      });
  });
})();
