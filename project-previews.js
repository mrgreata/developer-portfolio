for (const toggle of document.querySelectorAll('[data-project-preview-toggle]')) {
  toggle.hidden = false;
  toggle.addEventListener('click', () => {
    const active = toggle.getAttribute('aria-pressed') === 'true';
    toggle.setAttribute('aria-pressed', String(!active));
  });
}
