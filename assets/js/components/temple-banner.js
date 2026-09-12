(() => {
  const banner = document.querySelector('[data-temple-banner]');
  const motionToggle = banner?.querySelector('[data-banner-motion-toggle]');

  if (!banner || !motionToggle) return;

  motionToggle.addEventListener('click', () => {
    const isPaused = banner.classList.toggle('is-paused');
    motionToggle.setAttribute('aria-pressed', String(isPaused));
    motionToggle.setAttribute('aria-label', `${isPaused ? 'Play' : 'Pause'} temple image animation`);
  });
})();
