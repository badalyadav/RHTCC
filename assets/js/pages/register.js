(() => {
  const registrationType = document.querySelector('#registration-type');
  const programLabel = document.querySelector('#program-name-label');
  const programHelp = document.querySelector('#program-name-help');

  if (!registrationType || !programLabel || !programHelp) return;

  const defaultContent = {
    label: 'Program or event name',
    help: 'Enter the name shown on the flyer or shared by the temple.',
  };

  const contentByType = {
    event: {
      label: 'Event name',
      help: 'Enter the event name shown on the RHTCC flyer.',
    },
    class: {
      label: 'Class name',
      help: 'Enter the class, course or workshop name.',
    },
    volunteer: {
      label: 'Volunteer opportunity',
      help: 'Enter the event, activity or service area where you would like to help.',
    },
    cultural: {
      label: 'Cultural program name',
      help: 'Enter the performance, rehearsal or cultural activity name.',
    },
    other: {
      label: 'Program name',
      help: 'Enter the name or a short description of the program.',
    },
  };

  const updateRegistrationContext = () => {
    const content = contentByType[registrationType.value] || defaultContent;
    programLabel.replaceChildren(document.createTextNode(`${content.label} `));
    const required = document.createElement('span');
    required.setAttribute('aria-hidden', 'true');
    required.textContent = '*';
    programLabel.append(required);
    programHelp.textContent = content.help;
  };

  registrationType.addEventListener('change', updateRegistrationContext);
  updateRegistrationContext();
})();
