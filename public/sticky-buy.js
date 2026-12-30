(function () {
  var bar = document.querySelector('[data-sticky-buy]');
  if (!bar) return;

  var selector = bar.getAttribute('data-observe') || '[data-buy-target]';
  var targets = document.querySelectorAll(selector);
  var mobile = window.matchMedia('(max-width: 719px)');
  var visibleTargets = new Set();

  function setVisible(visible) {
    if (!mobile.matches) {
      bar.hidden = true;
      document.body.classList.remove('has-sticky-buy');
      return;
    }
    bar.hidden = !visible;
    document.body.classList.toggle('has-sticky-buy', visible);
  }

  if (!targets.length || !('IntersectionObserver' in window)) {
    setVisible(true);
    mobile.addEventListener('change', function () {
      setVisible(true);
    });
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) visibleTargets.add(entry.target);
        else visibleTargets.delete(entry.target);
      });
      setVisible(visibleTargets.size === 0);
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 },
  );
  targets.forEach(function (target) {
    observer.observe(target);
  });
  mobile.addEventListener('change', function () {
    if (!mobile.matches) setVisible(false);
  });
})();
