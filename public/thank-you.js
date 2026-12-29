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

  function showReady(order) {
    if (heading) heading.textContent = 'Thanks! Your download is ready.';
    if (lede) {
      lede.textContent = 'Your payment was confirmed through Stripe. Download your files below.';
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
    if (loadingBox) loadingBox.hidden = true;
    if (errorBox) errorBox.hidden = true;
    if (readyBox) readyBox.hidden = false;
    firePurchaseEvent(order);
  }

  var params = new URLSearchParams(window.location.search);
  var sessionId = params.get('session_id') || '';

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
