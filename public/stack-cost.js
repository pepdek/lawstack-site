(function () {
  var form = document.querySelector('[data-stack-cost]');
  if (!form) return;

  var totalEl = form.querySelector('[data-stack-total]');
  var noteEl = form.querySelector('[data-stack-note]');

  function money(value) {
    return '$' + String(value);
  }

  function selectedAmount(name) {
    var field = form.querySelector('input[name="' + name + '"]:checked');
    if (!field) return { amount: 0, quote: false, label: '' };
    return {
      amount: Number(field.getAttribute('data-amount') || '0'),
      quote: field.getAttribute('data-quote') === 'true',
      label: field.getAttribute('data-label') || '',
    };
  }

  function update() {
    var practice = selectedAmount('practice');
    var payments = selectedAmount('payments');
    var reception = selectedAmount('reception');
    var quotes = [practice, payments, reception].filter(function (item) {
      return item.quote;
    });
    var total = practice.amount + payments.amount + reception.amount;
    if (totalEl) totalEl.textContent = money(total) + '/month';
    if (noteEl) {
      if (quotes.length) {
        noteEl.textContent =
          'Quote-only lines are left out of this total: ' +
          quotes
            .map(function (item) {
              return item.label;
            })
            .join(', ') +
          '. Confirm every figure on the vendor site before you buy.';
      } else {
        noteEl.textContent =
          'This total uses published starting or listed monthly fees checked on December 29, 2026. Processing percentages, higher tiers, and insurance quotes are not included.';
      }
    }
  }

  form.addEventListener('change', update);
  update();
})();
