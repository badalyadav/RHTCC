(() => {
  const data = window.templeCalendarData;
  if (!data) return;
  const siteRootUrl = new URL('../../../', document.currentScript.src);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const createElement = (tagName, className, text) => {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const parseDate = (dateValue) => {
    const [year, month, day] = dateValue.split('-').map(Number);
    return new Date(year, month - 1, day);
  };

  const toDateKey = (date) => [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');

  const formatEventDate = (dateValue, options) =>
    parseDate(dateValue).toLocaleDateString('en-US', options);

  const eventCalendarUrl = (event) => {
    const start = event.date.replaceAll('-', '');
    const endDate = parseDate(event.date);
    endDate.setDate(endDate.getDate() + 1);
    const end = toDateKey(endDate).replaceAll('-', '');
    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: event.title,
      dates: `${start}/${end}`,
      details: event.description,
      location: `${event.venue || data.temple.venue}, ${data.temple.address}`,
    });
    return `https://calendar.google.com/calendar/render?${params}`;
  };

  const appendLink = (parent, label, href, className = 'text-link') => {
    const link = createElement('a', className, label);
    link.href = /^(?:[a-z]+:|#)/i.test(href) ? href : new URL(href, siteRootUrl).href;
    if (/^https?:/.test(href)) {
      link.target = '_blank';
      link.rel = 'noopener';
    }
    parent.append(link);
  };

  const appendEventActions = (parent, event, compact = false) => {
    const actions = createElement('div', compact ? 'event-actions compact' : 'event-actions');
    if (event.detailUrl) appendLink(actions, 'Event details', event.detailUrl);
    if (event.flyerUrl) appendLink(actions, 'View flyer', event.flyerUrl);
    if (event.newsUrl) appendLink(actions, 'Latest update', event.newsUrl);
    if (event.registrationUrl) appendLink(actions, 'Register', event.registrationUrl);
    if (event.websiteUrl) appendLink(actions, 'Event website', event.websiteUrl);
    appendLink(actions, 'Add to calendar', eventCalendarUrl(event), 'text-link calendar-add');
    parent.append(actions);
  };

  const renderEventIcon = (event) => {
    const icon = createElement('span', `event-source-icon source-icon-${event.source}`);
    icon.setAttribute('aria-hidden', 'true');
    const graphic = createElement('i');
    graphic.dataset.lucide = event.icon || (event.source === 'panchang' ? 'moon-star' : 'bell');
    icon.append(graphic);
    return icon;
  };

  const upcomingEvents = () => data.events
    .filter((event) => parseDate(event.date) >= today)
    .sort((left, right) => parseDate(left.date) - parseDate(right.date));

  const renderDateBadge = (event) => {
    const date = parseDate(event.date);
    const badge = createElement('time', 'event-date-badge');
    badge.dateTime = event.date;
    badge.append(
      createElement('span', 'event-month', date.toLocaleDateString('en-US', { month: 'short' })),
      createElement('strong', 'event-day', String(date.getDate()).padStart(2, '0')),
      createElement('small', 'event-year', String(date.getFullYear())),
    );
    return badge;
  };

  const renderHighlight = (event, layout) => {
    const card = createElement('article', layout === 'home' ? 'event-card' : 'program-event');
    if (event.featured) card.classList.add(layout === 'home' ? 'featured-home-event' : 'featured-event');

    if (event.image) {
      const image = createElement('img', layout === 'home' ? 'home-event-image' : 'event-image');
      image.src = new URL(event.image, siteRootUrl).href;
      image.alt = event.imageAlt || event.title;
      image.loading = 'lazy';
      card.append(image);
    }

    const body = createElement('div', layout === 'home' ? 'home-event-body' : 'event-body');
    body.append(renderDateBadge(event));
    const copy = createElement('div', layout === 'home' ? 'home-event-copy' : 'event-copy');
    const label = createElement('div', 'event-label');
    label.append(
      renderEventIcon(event),
      createElement('span', `event-type source-${event.source}`, event.typeLabel),
    );
    copy.append(label, createElement(layout === 'home' ? 'h2' : 'h3', '', event.title));
    if (layout !== 'home' || event.featured) copy.append(createElement('p', '', event.description));
    if (event.venue) copy.append(createElement('p', 'event-venue', event.venue));
    appendEventActions(copy, event, layout === 'home');
    body.append(copy);
    card.append(body);
    return card;
  };

  document.querySelectorAll('[data-calendar-highlights]').forEach((container) => {
    const layout = container.dataset.calendarHighlights;
    const limit = Number(container.dataset.eventLimit || (layout === 'home' ? 3 : 4));
    container.replaceChildren(...upcomingEvents().slice(0, limit).map((event) => renderHighlight(event, layout)));
  });

  const renderRecurringSchedules = () => {
    document.querySelectorAll('[data-weekly-programs]').forEach((container) => {
      const compact = container.dataset.weeklyPrograms === 'home';
      const programs = compact
        ? data.weeklyPrograms.filter((program) => program.day !== 0)
        : data.weeklyPrograms;
      container.replaceChildren(...programs.map((program) => {
        const row = createElement('div', compact ? 'day' : 'week-row');
        row.append(
          createElement('span', compact ? 'dname' : 'day-name', program.dayLabel),
          createElement('span', compact ? 'dprog' : 'program-name', program.title),
          createElement('time', compact ? 'dtime' : '', program.time),
        );
        return row;
      }));
    });

    document.querySelectorAll('[data-daily-programs]').forEach((container) => {
      const compact = container.dataset.dailyPrograms === 'home';
      container.replaceChildren(...data.dailyPrograms.map((program, index) => {
        const row = createElement('div', compact ? 'aarti-slot' : 'aarti-time');
        const icon = createElement('span', compact ? 'ic' : 'aarti-icon');
        icon.setAttribute('aria-hidden', 'true');
        const iconElement = createElement('i');
        iconElement.dataset.lucide = index === 0 ? 'sunrise' : 'flame';
        icon.append(iconElement);
        row.append(
          icon,
          createElement('span', compact ? 'lbl' : '', program.title),
          createElement('strong', compact ? 'tm' : '', program.time),
        );
        return row;
      }));
    });
  };

  renderRecurringSchedules();

  const calendarRoot = document.querySelector('[data-program-calendar]');
  if (!calendarRoot) {
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  const grid = calendarRoot.querySelector('[data-calendar-grid]');
  const monthLabel = calendarRoot.querySelector('[data-calendar-month]');
  const agenda = calendarRoot.querySelector('[data-day-agenda]');
  const filterButtons = [...calendarRoot.querySelectorAll('[data-calendar-filter]')];
  const firstUpcomingDate = upcomingEvents()[0] ? parseDate(upcomingEvents()[0].date) : today;
  let visibleMonth = new Date(firstUpcomingDate.getFullYear(), firstUpcomingDate.getMonth(), 1);
  let selectedDate = new Date(firstUpcomingDate);
  let activeFilter = 'all';

  const filteredEvents = () => data.events.filter((event) =>
    activeFilter === 'all' || event.category === activeFilter);

  const getScheduleChange = (event, programId) =>
    (event.scheduleChanges || []).find((change) => change.programId === programId);

  const renderAgendaEvent = (event) => {
    const item = createElement('article', `agenda-event source-border-${event.source}`);
    const heading = createElement('div', 'agenda-item-heading');
    const label = createElement('div', 'event-label');
    label.append(
      renderEventIcon(event),
      createElement('span', `event-type source-${event.source}`, event.typeLabel),
    );
    heading.append(label, createElement('h4', '', event.title));
    item.append(heading, createElement('p', '', event.description));
    const meta = createElement('p', 'agenda-meta', event.venue || data.temple.venue);
    item.append(meta);
    appendEventActions(item, event, true);
    return item;
  };

  const renderAgendaProgram = (program, eventsOnDate, kind) => {
    const item = createElement('article', 'agenda-program');
    const change = eventsOnDate
      .map((event) => getScheduleChange(event, program.id))
      .find(Boolean);
    const status = change ? createElement('span', `schedule-status status-${change.status}`, change.status === 'pending' ? 'Check schedule' : change.status) : null;
    const copy = createElement('div');
    copy.append(
      createElement('span', 'agenda-kind', kind),
      createElement('h4', '', program.title),
    );
    if (change) copy.append(createElement('p', 'schedule-message', change.message));
    item.append(createElement('time', 'agenda-time', program.time), copy);
    if (status) item.append(status);
    return item;
  };

  const renderAgenda = () => {
    const key = toDateKey(selectedDate);
    const eventsOnDate = data.events
      .filter((event) => event.date === key)
      .sort((left, right) => left.title.localeCompare(right.title));
    const weeklyPrograms = data.weeklyPrograms.filter((program) => program.day === selectedDate.getDay());
    const heading = createElement('div', 'agenda-heading');
    heading.append(
      createElement('span', 'eyebrow', selectedDate.toDateString() === today.toDateString() ? 'Today' : 'Selected day'),
      createElement('h3', '', selectedDate.toLocaleDateString('en-US', {
        weekday: 'long',
        month: 'long',
        day: 'numeric',
      })),
    );

    const items = createElement('div', 'agenda-items');
    eventsOnDate.forEach((event) => items.append(renderAgendaEvent(event)));
    weeklyPrograms.forEach((program) => items.append(renderAgendaProgram(program, eventsOnDate, 'Weekly program')));
    data.dailyPrograms.forEach((program) => items.append(renderAgendaProgram(program, eventsOnDate, 'Daily worship')));
    agenda.replaceChildren(heading, items);
    if (window.lucide) window.lucide.createIcons();
  };

  const renderCalendar = () => {
    const year = visibleMonth.getFullYear();
    const month = visibleMonth.getMonth();
    const monthStartDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    monthLabel.textContent = visibleMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    const cells = [];
    for (let blank = 0; blank < monthStartDay; blank += 1) {
      const empty = createElement('span', 'calendar-day is-empty');
      empty.setAttribute('aria-hidden', 'true');
      cells.push(empty);
    }

    for (let day = 1; day <= daysInMonth; day += 1) {
      const date = new Date(year, month, day);
      const dateKey = toDateKey(date);
      const dayEvents = filteredEvents().filter((event) => event.date === dateKey);
      const button = createElement('button', 'calendar-day');
      button.type = 'button';
      button.dataset.date = dateKey;
      const accessibleDate = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
      const accessibleEvents = dayEvents.map((event) => event.title).join(', ');
      button.setAttribute('aria-label', accessibleEvents ? `${accessibleDate}: ${accessibleEvents}` : accessibleDate);
      if (dateKey === toDateKey(today)) button.classList.add('is-today');
      if (dateKey === toDateKey(selectedDate)) button.classList.add('is-selected');
      button.append(createElement('span', 'calendar-day-number', String(day)));

      const labels = createElement('span', 'calendar-day-events');
      dayEvents.slice(0, 2).forEach((event) => {
        labels.append(createElement('span', `calendar-event-label category-${event.category}`, event.title));
      });
      if (dayEvents.length > 2) labels.append(createElement('span', 'calendar-more', `+${dayEvents.length - 2} more`));
      button.append(labels);
      button.addEventListener('click', () => {
        selectedDate = date;
        renderCalendar();
        renderAgenda();
      });
      cells.push(button);
    }
    grid.replaceChildren(...cells);
  };

  calendarRoot.querySelector('[data-calendar-previous]').addEventListener('click', () => {
    visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
    renderCalendar();
  });
  calendarRoot.querySelector('[data-calendar-next]').addEventListener('click', () => {
    visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
    renderCalendar();
  });
  calendarRoot.querySelector('[data-calendar-today]').addEventListener('click', () => {
    visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
    selectedDate = new Date(today);
    renderCalendar();
    renderAgenda();
  });
  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeFilter = button.dataset.calendarFilter;
      filterButtons.forEach((candidate) => {
        const isActive = candidate === button;
        candidate.classList.toggle('is-active', isActive);
        candidate.setAttribute('aria-pressed', String(isActive));
      });
      renderCalendar();
    });
  });

  renderCalendar();
  renderAgenda();
  if (window.lucide) window.lucide.createIcons();
})();
