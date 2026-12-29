(function () {
  var container = document.querySelector('[data-ga-purchase-catalog]');
  var target = document.querySelector('[data-purchased-item]');
  if (!container || !target) return;
  try {
    var params = new URLSearchParams(window.location.search);
    var slug = params.get('item') || '';
    var catalog = JSON.parse(container.getAttribute('data-ga-purchase-catalog') || '{}');
    if (slug && catalog[slug]) {
      target.textContent = catalog[slug].name + ' ($' + catalog[slug].price + ')';
    }
  } catch (e) {}
})();
