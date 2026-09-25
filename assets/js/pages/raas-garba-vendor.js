(() => {
  const form = document.querySelector('#vendor-registration-form');
  if (!form) return;

  const cloverPaymentUrl = 'https://link.clover.com/urlshortener/wbsJ3y';

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    window.open(cloverPaymentUrl, '_blank', 'noopener,noreferrer');
  });
})();
