document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#primary-nav');
  const mobile = window.matchMedia('(max-width: 820px)');

  function setMenuOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', () => {
    setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  document.querySelector('.site-header').addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  nav.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link || !mobile.matches || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    setMenuOpen(false);
    document.getElementById(link.hash.slice(1))?.focus({ preventScroll: true });
  });

  mobile.addEventListener('change', () => {
    if (mobile.matches && nav.contains(document.activeElement)) toggle.focus();
    if (!mobile.matches && document.activeElement === toggle) nav.querySelector('a').focus();
    setMenuOpen(false);
  });

  document.getElementById('year').textContent = new Date().getFullYear();

  const upload = document.getElementById('portrait-upload');
  const portrait = document.getElementById('portrait-preview');
  let previewUrl;
  upload.addEventListener('change', () => {
    const file = upload.files?.[0];
    if (!file?.type.startsWith('image/')) return;
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    previewUrl = URL.createObjectURL(file);
    portrait.src = previewUrl;
    portrait.alt = 'Selected portrait preview';
  });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    }, { threshold: .08 });
    document.querySelectorAll('.reveal').forEach(card => observer.observe(card));
  } else {
    document.querySelectorAll('.reveal').forEach(card => card.classList.add('is-visible'));
  }

  document.documentElement.classList.add('js-ready');
});
