(() => {
  const form = document.querySelector('#vendor-contact-form');
  const submitButton = form?.querySelector('.registration-submit');
  const submitLabel = submitButton?.querySelector('span');
  const status = document.querySelector('#vendor-contact-status');
  if (!form || !submitButton || !submitLabel || !status) return;

  const ajaxEndpoint = form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/');

  const showStatus = (message, type) => {
    status.textContent = message;
    status.className = `vendor-contact-status is-${type}`;
    status.hidden = false;
    status.focus();
  };

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    status.hidden = true;
    status.className = 'vendor-contact-status';
    submitButton.disabled = true;
    submitLabel.textContent = 'Sending...';

    try {
      const response = await fetch(ajaxEndpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || `FormSubmit returned HTTP ${response.status}.`);
      }

      form.reset();
      showStatus(
        'Thank you! Your request has been submitted. Our team will contact you soon, typically within 1–2 hours and no later than 24 hours.',
        'success',
      );
    } catch (error) {
      console.error('Vendor contact request failed:', error);
      showStatus(
        'We could not submit your request. Please try again, or call us at (425) 766-3352 for assistance.',
        'error',
      );
    } finally {
      submitButton.disabled = false;
      submitLabel.textContent = 'Contact RHTCC';
    }
  });
})();
