const eventContainers = document.querySelectorAll('[data-events-source]');

const parseEventsMarkdown = (markdown) => {
  const sections = markdown.split(/^##\s+/m).slice(1);

  return sections.map((section) => {
    const lines = section.trim().split(/\r?\n/);
    const event = { title: lines.shift().trim() };
    const description = [];

    lines.forEach((line) => {
      const field = line.match(/^[-*]\s+([\w ]+):\s*(.*)$/);

      if (field) {
        const key = field[1].trim().toLowerCase().replace(/\s+/g, '-');
        event[key] = field[2].trim();
      } else if (line.trim()) {
        description.push(line.trim());
      }
    });

    event.description = description.join(' ');
    return event;
  }).filter((event) => event.title && event.date && event.description);
};

const getDateParts = (dateValue) => {
  const date = new Date(`${dateValue}T00:00:00`);

  if (Number.isNaN(date.getTime())) {
    return null;
  }

  return {
    datetime: dateValue,
    month: date.toLocaleDateString('en-US', { month: 'short' }),
    day: date.toLocaleDateString('en-US', { day: '2-digit' }),
    year: date.toLocaleDateString('en-US', { year: 'numeric' }),
    timestamp: date.getTime(),
  };
};

const getGoogleCalendarUrl = (event, date) => {
  const startDate = date.datetime.replaceAll('-', '');
  const end = new Date(`${date.datetime}T00:00:00`);
  end.setDate(end.getDate() + 1);
  const endDate = `${end.getFullYear()}${String(end.getMonth() + 1).padStart(2, '0')}${String(end.getDate()).padStart(2, '0')}`;
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${startDate}/${endDate}`,
    details: event.description,
    location: 'Redmond Hindu Temple, 18210 Redmond Way, Suite 3, Redmond, WA 98052',
  });

  return `https://calendar.google.com/calendar/render?${params}`;
};

const appendTextElement = (parent, tagName, className, text) => {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
};

const renderHomeEvent = (event, date) => {
  const card = document.createElement('article');
  card.className = `event-card${event.featured === 'true' ? ' featured-home-event' : ''}`;

  if (event.image) {
    const image = document.createElement('img');
    image.className = 'home-event-image';
    image.src = event.image;
    image.alt = event['image-alt'] || event.title;
    image.loading = 'lazy';
    card.append(image);
  }

  const body = appendTextElement(card, 'div', 'home-event-body', '');

  const calendar = appendTextElement(body, 'div', 'cal', '');
  appendTextElement(calendar, 'div', 'cal-m', date.month);
  const calendarDay = appendTextElement(calendar, 'div', 'cal-d', date.day);
  appendTextElement(calendarDay, 'small', '', date.year);

  const copy = appendTextElement(body, 'div', 'home-event-copy', '');
  appendTextElement(copy, 'span', 'event-type', event.type || 'Special Event');
  appendTextElement(copy, 'h2', '', event.title);
  if (event.featured === 'true') appendTextElement(copy, 'p', '', event.description);

  const actions = appendTextElement(copy, 'div', 'home-event-actions', '');
  if (event.link) {
    const detailsLink = appendTextElement(actions, 'a', 'elink', event['link-text'] || 'View details →');
    detailsLink.href = event.link;
  }
  const calendarLink = appendTextElement(actions, 'a', 'calendar-link', 'Add to calendar');
  calendarLink.href = getGoogleCalendarUrl(event, date);
  calendarLink.target = '_blank';
  calendarLink.rel = 'noopener';

  return card;
};

const renderProgramEvent = (event, date) => {
  const card = document.createElement('article');
  card.className = `program-event${event.featured === 'true' ? ' featured-event' : ''}`;

  if (event.image) {
    const image = document.createElement('img');
    image.className = 'event-image';
    image.src = event.image;
    image.alt = event['image-alt'] || event.title;
    image.loading = 'lazy';
    card.append(image);
  }

  const body = appendTextElement(card, 'div', 'event-body', '');

  const time = document.createElement('time');
  time.dateTime = date.datetime;
  appendTextElement(time, 'span', '', date.month);
  appendTextElement(time, 'strong', '', date.day);
  appendTextElement(time, 'small', '', date.year);
  body.append(time);

  const copy = appendTextElement(body, 'div', 'event-copy', '');
  appendTextElement(copy, 'span', 'event-type', event.type || 'Special Event');
  appendTextElement(copy, 'h3', '', event.title);
  appendTextElement(copy, 'p', '', event.description);

  if (event.link) {
    const link = appendTextElement(copy, 'a', 'text-link', event['link-text'] || 'View details →');
    link.href = event.link;
  } else {
    appendTextElement(copy, 'span', 'event-status', 'Coming soon');
  }

  const calendarLink = appendTextElement(copy, 'a', 'text-link calendar-add', 'Add to calendar');
  calendarLink.href = getGoogleCalendarUrl(event, date);
  calendarLink.target = '_blank';
  calendarLink.rel = 'noopener';

  return card;
};

const renderComingSoon = (container) => {
  container.replaceChildren();
  const message = appendTextElement(container, 'div', 'events-coming-soon', '');
  appendTextElement(message, 'h3', '', 'Coming soon');
  appendTextElement(message, 'p', '', 'Upcoming event details will be posted here.');
};

const renderEvents = (container, events) => {
  container.replaceChildren();
  const layout = container.dataset.eventsLayout;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const validEvents = events
    .map((event) => ({ event, date: getDateParts(event.date) }))
    .filter(({ date }) => date && date.timestamp >= today.getTime())
    .sort((left, right) => left.date.timestamp - right.date.timestamp);

  if (!validEvents.length) {
    renderComingSoon(container);
    return;
  }

  validEvents.forEach(({ event, date }) => {
    container.append(layout === 'programs' ? renderProgramEvent(event, date) : renderHomeEvent(event, date));
  });
};

const renderMarkdown = (markdown) => {
  const events = parseEventsMarkdown(markdown || '');
  eventContainers.forEach((container) => renderEvents(container, events));
};

if (eventContainers.length) {
  const fallbackMarkdown = window.upcomingEventsMarkdown || '';

  if (window.location.protocol === 'file:') {
    renderMarkdown(fallbackMarkdown);
  } else {
    const source = eventContainers[0].dataset.eventsSource;

    fetch(source)
      .then((response) => {
        if (!response.ok) throw new Error(`Unable to load events (${response.status})`);
        return response.text();
      })
      .then(renderMarkdown)
      .catch(() => renderMarkdown(fallbackMarkdown));
  }
}