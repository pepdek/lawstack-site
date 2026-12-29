(function () {
  var script = document.currentScript;
  if (!script) return;
  var ga = script.getAttribute('data-ga') || '';
  var cf = script.getAttribute('data-cf') || '';

  function track(eventName, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params || {});
    }
  }

  if (ga) {
    var gtagScript = document.createElement('script');
    gtagScript.async = true;
    gtagScript.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(ga);
    document.head.appendChild(gtagScript);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', ga, { anonymize_ip: true });
  }

  if (cf) {
    var beacon = document.createElement('script');
    beacon.defer = true;
    beacon.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    beacon.setAttribute('data-cf-beacon', JSON.stringify({ token: cf }));
    document.head.appendChild(beacon);
  }

  document.addEventListener('DOMContentLoaded', function () {
    // 1. view_item on product, bundle, and full-stack pages
    var viewEl = document.querySelector('[data-ga-view-item]');
    if (viewEl) {
      try {
        var item = JSON.parse(viewEl.getAttribute('data-ga-view-item') || '{}');
        if (item && item.item_id) {
          track('view_item', {
            currency: 'USD',
            value: Number(item.price) || 0,
            items: [{
              item_id: item.item_id,
              item_name: item.item_name || item.item_id,
              item_category: item.item_category || 'store',
              price: Number(item.price) || 0,
              quantity: 1,
            }],
          });
        }
      } catch (e) {}
    }

    // 2. purchase on /thank-you/?item=<slug>
    var purchaseEl = document.querySelector('[data-ga-purchase-catalog]');
    if (purchaseEl) {
      try {
        var params = new URLSearchParams(window.location.search);
        var slug = params.get('item') || '';
        var catalog = JSON.parse(purchaseEl.getAttribute('data-ga-purchase-catalog') || '{}');
        var purchased = catalog[slug];
        var dedupKey = 'ls_purchase_' + slug;
        if (purchased && !sessionStorage.getItem(dedupKey)) {
          sessionStorage.setItem(dedupKey, '1');
          var txId = 'ls-' + Date.now() + '-' + slug.slice(0, 16);
          track('purchase', {
            transaction_id: txId,
            currency: 'USD',
            value: Number(purchased.price) || 0,
            items: [{
              item_id: slug,
              item_name: purchased.name || slug,
              price: Number(purchased.price) || 0,
              quantity: 1,
            }],
          });
        }
      } catch (e) {}
    }

    // 3. Newsletter form submit -> generate_lead + sign_up
    var forms = document.querySelectorAll('form[data-newsletter-live]');
    forms.forEach(function (form) {
      form.addEventListener('submit', function () {
        var isLive = form.getAttribute('data-newsletter-live') === 'true';
        track('generate_lead', { method: 'newsletter', live: isLive });
        track('sign_up', { method: 'newsletter', live: isLive });
      });
    });

    // 4. Delegated click tracking: begin_checkout, affiliate_click, select_item, file_download
    document.addEventListener('click', function (ev) {
      var target = ev.target && ev.target.closest ? ev.target.closest('a') : null;
      if (!target) return;

      var checkoutId = target.getAttribute('data-ga-checkout-id');
      if (checkoutId) {
        var price = Number(target.getAttribute('data-ga-checkout-price')) || 0;
        var name = target.getAttribute('data-ga-checkout-name') || checkoutId;
        track('begin_checkout', {
          currency: 'USD',
          value: price,
          items: [{
            item_id: checkoutId,
            item_name: name,
            price: price,
            quantity: 1,
          }],
        });
        return;
      }

      var vendorId = target.getAttribute('data-ga-vendor-id');
      if (vendorId) {
        track('affiliate_click', {
          vendor: vendorId,
          vendor_name: target.getAttribute('data-ga-vendor-name') || vendorId,
          is_affiliate: target.getAttribute('data-ga-is-affiliate') === 'true',
          link_url: target.href || '',
        });
        return;
      }

      var href = target.getAttribute('href') || '';
      if (/\.(pdf|xlsx|xls|docx|doc|zip|csv|pptx)(\?.*)?$/i.test(href) || /^\/download(\?|$)/i.test(href)) {
        track('file_download', {
          file_name: href.split('/').pop() || href,
          link_url: target.href || href,
        });
        return;
      }

      if (/^\/store\/(bundles\/)?[a-z0-9-]+\/?$/i.test(href) && href !== '/store/bundles/') {
        var slugPart = href.replace(/^\/store\/(bundles\/)?/, '').replace(/\/$/, '');
        track('select_item', {
          item_list_name: 'LawStack Store',
          items: [{
            item_id: slugPart,
            item_name: (target.textContent || slugPart).trim().slice(0, 100),
          }],
        });
      }
    });
  });
})();
