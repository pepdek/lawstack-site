const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('#site-nav');

function setOpen(open) {
  nav?.classList.toggle('open', open);
  toggle?.setAttribute('aria-expanded', open ? 'true' : 'false');
}

toggle?.addEventListener('click', () => {
  setOpen(!nav?.classList.contains('open'));
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    setOpen(false);
    toggle?.focus();
  }
});
