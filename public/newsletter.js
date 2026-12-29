const form = document.querySelector('form[data-newsletter-live="false"]');
form?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = form.querySelector('[data-newsletter-status]');
  if (status) {
    status.textContent =
      'Signup is not connected yet. No email was stored. Check back after the newsletter provider is configured.';
  }
});
