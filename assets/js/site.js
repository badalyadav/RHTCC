const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const lucideScript = document.querySelector('[data-lucide-script]');

const renderIcons = () => window.lucide?.createIcons();

if (window.lucide) renderIcons();
else lucideScript?.addEventListener('load', renderIcons, { once: true });

if (navToggle && navLinks) {
  const closeMenu = ({ restoreFocus = false } = {}) => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.textContent = '☰';
    if (restoreFocus) navToggle.focus();
  };

  navToggle.addEventListener('click', (event) => {
    event.stopPropagation();
    const isOpen = navLinks.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.textContent = isOpen ? '✕' : '☰';
  });

  navLinks.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  document.addEventListener('click', (event) => {
    if (navLinks.classList.contains('open') && !navLinks.contains(event.target) && event.target !== navToggle) {
      closeMenu();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navLinks.classList.contains('open')) {
      closeMenu({ restoreFocus: true });
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980 && navLinks.classList.contains('open')) closeMenu();
  });
}
