(function () {
  var container = document.querySelector('[data-ga-purchase-catalog]');
  var heading = document.querySelector('[data-order-heading]');
  var lede = document.querySelector('[data-order-lede]');
  var loadingBox = document.querySelector('[data-order-loading]');
  var readyBox = document.querySelector('[data-order-ready]');
  var errorBox = document.querySelector('[data-order-error]');
  var errorMsg = document.querySelector('[data-order-error-msg]');
  var itemTarget = document.querySelector('[data-purchased-item]');
  var listEl = document.querySelector('[data-download-list]');
  var expiryEl = document.querySelector('[data-order-expiry]');

  if (!container) return;

  function showError(msg) {
    if (heading) heading.textContent = 'Download unavailable';
    if (lede) lede.textContent = 'We could not unlock a download for this link.';
    if (loadingBox) loadingBox.hidden = true;
    if (readyBox) readyBox.hidden = true;
    if (errorBox) errorBox.hidden = false;
    if (errorMsg && msg) errorMsg.textContent = msg;
  }

  function firePurchaseEvent(order) {
    try {
      var dedupKey = 'ls_purchase_' + order.sessionId;
      if (sessionStorage.getItem(dedupKey)) return;
      sessionStorage.setItem(dedupKey, '1');
      if (typeof window.gtag === 'function') {
        window.gtag('event', 'purchase', {
          transaction_id: order.sessionId,
          currency: 'USD',
          value: Number(order.price) || 0,
          items: [{
            item_id: order.slug,
            item_name: order.name || order.slug,
            price: Number(order.price) || 0,
            quantity: 1,
          }],
        });
      }
    } catch (e) {}
  }

  function showAgent(agent) {
    var box = document.querySelector('[data-agent]');
    var script = document.querySelector('[data-agent-script]');
    var copy = document.querySelector('[data-agent-copy]');
    var file = document.querySelector('[data-agent-file]');
    var status = document.querySelector('[data-agent-status]');
    if (!box || !script || !agent || !agent.script) return;
    script.value = agent.script;
    if (file) file.href = agent.fileUrl;
    if (copy) {
      copy.addEventListener('click', function () {
        function done() {
          if (status) status.textContent = 'Copied. Paste it into a new chat with your assistant.';
        }
        function fallback() {
          script.focus();
          script.select();
          var ok = false;
          try { ok = document.execCommand('copy'); } catch (e) {}
          if (ok) done();
          else if (status) status.textContent = 'The script is selected. Press Ctrl+C or Cmd+C to copy it.';
        }
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(script.value).then(done, fallback);
        } else {
          fallback();
        }
      });
    }
    box.hidden = false;
  }

  function showReady(order) {
    if (heading) heading.textContent = 'Thanks! Your files are ready.';
    if (lede) {
      lede.textContent = 'Your payment was confirmed through Stripe. Start with the script, or download your files below.';
    }
    if (itemTarget) {
      itemTarget.textContent = order.name + ' ($' + order.price + ')';
    }
    if (listEl) {
      listEl.innerHTML = '';
      (order.downloads || []).forEach(function (dl, idx) {
        var a = document.createElement('a');
        a.href = dl.url;
        a.className = idx === 0 ? 'btn btn-primary' : 'btn btn-secondary';
        a.textContent = (idx === 0 ? 'Download: ' : '') + dl.label;
        a.setAttribute('download', dl.filename || '');
        listEl.appendChild(a);
      });
    }
    if (expiryEl && order.expiresAt) {
      try {
        var expDate = new Date(order.expiresAt * 1000).toLocaleDateString(undefined, {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        });
        expiryEl.innerHTML =
          'Your download links work for <strong>30 days</strong> (through <strong>' +
          expDate +
          '</strong>). Bookmark this page if you want to download again later.';
      } catch (e) {}
    }
    showAgent(order.agent);
    if (loadingBox) loadingBox.hidden = true;
    if (errorBox) errorBox.hidden = true;
    if (readyBox) readyBox.hidden = false;
    firePurchaseEvent(order);
    try {
      window.dispatchEvent(new CustomEvent('lawstack:order-confirmed', { detail: order }));
    } catch (e) {}
  }

  var params = new URLSearchParams(window.location.search);
  var sessionId = window.__lawstackSessionId || params.get('session_id') || '';
  try {
    if (!sessionId) sessionId = sessionStorage.getItem('ls_thank_you_session') || '';
    if (sessionId) {
      window.__lawstackSessionId = sessionId;
      sessionStorage.setItem('ls_thank_you_session', sessionId);
    }
    if (params.get('session_id')) {
      params.delete('session_id');
      var next = window.location.pathname + (params.toString() ? '?' + params.toString() : '') + window.location.hash;
      window.history.replaceState({}, '', next);
    }
  } catch (e) {}

  var saveBox = document.querySelector('[data-save-link]');
  var saveInput = document.querySelector('[data-save-order-link]');
  if (sessionId && saveBox && saveInput) {
    saveInput.value = window.location.origin + '/thank-you/?session_id=' + encodeURIComponent(sessionId);
    saveBox.hidden = false;
  }

  if (!sessionId) {
    showError('No order ID was found in this URL. Check your Stripe confirmation or email team@lawstack.co.');
    return;
  }

  var attempts = 0;
  var maxAttempts = 6;

  function fetchOrder() {
    attempts++;
    fetch('/api/order?session_id=' + encodeURIComponent(sessionId), {
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
      .then(function (resp) {
        return resp.json().then(function (data) {
          return { status: resp.status, data: data };
        });
      })
      .then(function (res) {
        if (res.status === 200 && res.data && res.data.ok) {
          showReady(res.data);
          return;
        }
        if (res.status === 404 && res.data && res.data.pending && attempts < maxAttempts) {
          setTimeout(fetchOrder, 1500);
          return;
        }
        showError((res.data && res.data.message) || 'We could not verify this order.');
      })
      .catch(function () {
        if (attempts < maxAttempts) {
          setTimeout(fetchOrder, 1500);
        } else {
          showError('Could not reach the download server. Please refresh or email team@lawstack.co.');
        }
      });
  }

  fetchOrder();
})();
