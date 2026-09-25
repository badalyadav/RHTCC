(() => {
  const addButton = document.querySelector('#add-attendee');
  const attendeeList = document.querySelector('#additional-attendees');
  const total = document.querySelector('#attendee-total');
  const totalDetail = document.querySelector('#attendee-total-detail');
  if (!addButton || !attendeeList || !total || !totalDetail) return;

  const individualPrice = 11;
  const groupPrice = 10;
  let attendeeSequence = 0;

  const updateTotal = () => {
    const attendeeCount = 1 + attendeeList.children.length;
    const ticketPrice = attendeeCount > 1 ? groupPrice : individualPrice;
    total.textContent = `$${(attendeeCount * ticketPrice).toFixed(2)}`;
    totalDetail.textContent = `${attendeeCount} ${attendeeCount === 1 ? 'attendee' : 'attendees'} × $${ticketPrice}`;
  };

  const addAttendee = () => {
    attendeeSequence += 1;

    const row = document.createElement('div');
    row.className = 'additional-attendee';

    const field = document.createElement('div');
    field.className = 'field';

    const inputId = `additional-attendee-${attendeeSequence}`;
    const label = document.createElement('label');
    label.htmlFor = inputId;
    label.textContent = `Additional attendee ${attendeeList.children.length + 1}`;

    const input = document.createElement('input');
    input.id = inputId;
    input.name = 'additionalAttendeeNames[]';
    input.autocomplete = 'name';
    input.required = true;

    const removeButton = document.createElement('button');
    removeButton.className = 'attendee-remove-button';
    removeButton.type = 'button';
    removeButton.textContent = 'Remove';
    removeButton.setAttribute('aria-label', `Remove additional attendee ${attendeeList.children.length + 1}`);

    removeButton.addEventListener('click', () => {
      row.remove();
      [...attendeeList.querySelectorAll('.additional-attendee')].forEach((attendeeRow, index) => {
        const attendeeLabel = attendeeRow.querySelector('label');
        const attendeeRemoveButton = attendeeRow.querySelector('.attendee-remove-button');
        attendeeLabel.textContent = `Additional attendee ${index + 1}`;
        attendeeRemoveButton.setAttribute('aria-label', `Remove additional attendee ${index + 1}`);
      });
      updateTotal();
    });

    field.append(label, input);
    row.append(field, removeButton);
    attendeeList.append(row);
    updateTotal();
    input.focus();
  };

  addButton.addEventListener('click', addAttendee);
  updateTotal();
})();
