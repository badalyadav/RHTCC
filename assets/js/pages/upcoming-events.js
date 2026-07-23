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
  };
};

const appendTextElement = (parent, tagName, className, text) => {
  const element = document.createElement(tagName);
  if (className) element.className = className;
  element.textContent = text;
  parent.append(element);
  return element;
};

const renderHomeEvent = (event, date) => {
  const card = document.createElement(event.link ? 'a' : 'article');
  card.className = 'event-card';
  if (event.link) card.href = event.link;

  const calendar = appendTextElement(card, 'div', 'cal', '');
  appendTextElement(calendar, 'div', 'cal-m', date.month);
  const calendarDay = appendTextElement(calendar, 'div', 'cal-d', date.day);
  appendTextElement(calendarDay, 'small', '', date.year);
  appendTextElement(card, 'h3', '', event.title);
  appendTextElement(card, 'span', event.link ? 'elink' : 'badge', event['link-text'] || (event.link ? 'View details →' : 'Coming soon'));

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
  const validEvents = events
    .map((event) => ({ event, date: getDateParts(event.date) }))
    .filter(({ date }) => date);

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