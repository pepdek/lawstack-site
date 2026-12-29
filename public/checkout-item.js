const item = new URLSearchParams(window.location.search).get('item');
const target = document.querySelector('[data-checkout-item]');
if (item && target) target.textContent = item;
