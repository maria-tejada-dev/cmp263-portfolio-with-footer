document.documentElement.classList.add('js-ready');

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('#primary-nav');

menuButton.addEventListener('click', () => {
  const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('is-open', !isOpen);
});

// Close the phone menu after selecting a destination.
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

// Keep the navigation usable if the viewport grows while the mobile menu is open.
window.addEventListener('resize', () => {
  if (window.innerWidth > 820) {
    nav.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
  }
});

// Animate project cards subtly as they enter view; show them immediately if unsupported.
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(item => revealObserver.observe(item));
} else {
  revealItems.forEach(item => item.classList.add('is-visible'));
}

// Lets you preview a portrait from your computer without uploading it anywhere.
const portraitInput = document.querySelector('#portrait-upload');
const portraitPreview = document.querySelector('#portrait-preview');
let currentPreviewUrl = null;

portraitInput.addEventListener('change', event => {
  const file = event.target.files && event.target.files[0];
  if (!file || !file.type.startsWith('image/')) return;
  if (currentPreviewUrl) URL.revokeObjectURL(currentPreviewUrl);
  currentPreviewUrl = URL.createObjectURL(file);
  portraitPreview.src = currentPreviewUrl;
  portraitPreview.alt = 'Self-portrait selected for Maria Tejada-Martinez’s portfolio';
});

document.querySelector('#year').textContent = new Date().getFullYear();
