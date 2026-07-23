(function () {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const subjectSelect = document.getElementById('contact-subject');
  const message = document.getElementById('contact-message');
  const params = new URLSearchParams(window.location.search);

  const topicSubjects = {
    general: 'General Question',
    feedback: 'Feedback or Suggestion',
    puja: 'Puja Service - Help Me Choose',
    volunteer: 'Volunteer Interest',
    sponsorship: 'Program Sponsorship',
    'donation-help': 'Donation Assistance',
    matching: 'Employer Matching Gift'
  };

  const priestSubjects = {
    'santosh-tripathy': 'Priest Query - Acharya Santosh Tripathy Ji',
    'manojdutt-tripathy': 'Priest Query - Acharya Manojdutt Tripathy Ji'
  };

  const hasSubject = (value) => Array.from(subjectSelect.options).some((option) => option.value === value);
  const requestedSubject = params.get('subject');
  const requestedPriest = params.get('priest');
  const requestedTopic = params.get('topic');

  if (requestedSubject && hasSubject(requestedSubject)) {
    subjectSelect.value = requestedSubject;
  } else if (requestedPriest && priestSubjects[requestedPriest]) {
    subjectSelect.value = priestSubjects[requestedPriest];
  } else if (requestedTopic && topicSubjects[requestedTopic]) {
    subjectSelect.value = topicSubjects[requestedTopic];
  }

  const eventName = params.get('event');
  if (eventName) {
    message.value = 'Regarding event: ' + eventName.replace(/-/g, ' ') + '\n\n';
  }
})();