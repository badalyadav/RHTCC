(() => {
  const schedule = window.templeProgramSchedule;
  const calendarEvents = window.templeCalendarEvents;
  const flyerEvents = window.templeFlyerEvents || [];
  if (!schedule || !Array.isArray(calendarEvents) || !Array.isArray(flyerEvents)) {
    console.error('Event data is unavailable. Load the program schedule and generated calendar events before the renderer.');
    return;
  }

  const siteRootUrl = new URL('../../../', document.currentScript.src);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const now = new Date();

  const createElement = (tagName, className, text) => {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const assetStem = (href = '') => {
    const pathname = href.split(/[?#]/, 1)[0];
    const filename = pathname.substring(pathname.lastIndexOf('/') + 1);
    return filename.replace(/\.[^.]+$/, '').toLowerCase();
  };

  const normalizeTitle = (title = '') => title.toLowerCase().replace(/[^a-z0-9]+/g, '');

  const events = calendarEvents.map((event) => ({ ...event, truths: ['calendar'] }));
  flyerEvents.forEach((flyerEvent) => {
    const flyerStem = assetStem(flyerEvent.flyerUrl || flyerEvent.image);
    const match = events.find((event) => (
      event.date === flyerEvent.date
      && (
        (flyerStem && [event.flyerUrl, event.image].some((href) => assetStem(href) === flyerStem))
        || normalizeTitle(event.title) === normalizeTitle(flyerEvent.title)
      )
    ));

    if (match) {
      match.image ||= flyerEvent.image;
      match.imageAlt ||= flyerEvent.imageAlt;
      match.flyerUrl ||= flyerEvent.flyerUrl;
      match.truths.push('flyer');
    } else {
      events.push({ ...flyerEvent, truths: ['flyer'] });
    }
  });
  events.sort((left, right) => left.date.localeCompare(right.date) || left.title.localeCompare(right.title));

  const parseDate = (dateValue) => {
    const [year, month, day] = dateValue.split('-').map(Number);
    return new Date(year, month - 1, day);
  };

  const toDateKey = (date) => [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');

  const templeNowParts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: schedule.timezone,
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    }).formatToParts(now).map((part) => [part.type, part.value]),
  );
  const todayKey = `${templeNowParts.year}-${templeNowParts.month}-${templeNowParts.day}`;
  const today = parseDate(todayKey);
  const currentTempleMinutes = (Number(templeNowParts.hour) * 60) + Number(templeNowParts.minute);

  const eventEndKey = (event) => event.endDate || event.date;
  const eventOccursOn = (event, dateKey) => event.date <= dateKey && eventEndKey(event) >= dateKey;
  const timeToMinutes = (time) => {
    const [hour, minute] = time.split(':').map(Number);
    return (hour * 60) + minute;
  };
  const eventHasEnded = (event) => (
    eventEndKey(event) < todayKey
    || (
      eventEndKey(event) === todayKey
      && event.endTime
      && timeToMinutes(event.endTime) < currentTempleMinutes
    )
  );
  const eventIsHappeningNow = (event) => {
    if (!eventOccursOn(event, todayKey) || !event.startTime) return false;
    const afterStart = timeToMinutes(event.startTime) <= currentTempleMinutes;
    const beforeEnd = !event.endTime || timeToMinutes(event.endTime) >= currentTempleMinutes;
    return afterStart && beforeEnd;
  };
  const templeUpcoming = events
    .filter((event) => ['temple', 'flyer'].includes(event.source) && !eventHasEnded(event))
    .sort((left, right) => left.date.localeCompare(right.date) || left.title.localeCompare(right.title));

  const formatClockTime = (time) => {
    if (!time) return '';
    const [hour, minute] = time.split(':').map(Number);
    return new Intl.DateTimeFormat('en-US', {
      hour: 'numeric',
      minute: '2-digit',
    }).format(new Date(2000, 0, 1, hour, minute));
  };

  const formatEventDate = (event, compact = false) => {
    const start = parseDate(event.date);
    const end = parseDate(eventEndKey(event));
    if (event.date === eventEndKey(event)) {
      return start.toLocaleDateString('en-US', compact
        ? { month: 'short', day: 'numeric' }
        : { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    }

    const sameMonth = start.getFullYear() === end.getFullYear() && start.getMonth() === end.getMonth();
    if (sameMonth) {
      return `${start.toLocaleDateString('en-US', { month: compact ? 'short' : 'long', day: 'numeric' })}–${end.getDate()}, ${end.getFullYear()}`;
    }
    return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}–${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}`;
  };

  const formatEventTime = (event) => {
    const range = event.startTime
      ? `${formatClockTime(event.startTime)}${event.endTime ? `–${formatClockTime(event.endTime)}` : ''}`
      : '';
    if (event.timeLabel && event.startTime && event.timeLabel.includes(formatClockTime(event.startTime))) {
      return event.timeLabel;
    }
    if (event.timeLabel && range) return `${event.timeLabel} · ${range}`;
    return event.timeLabel || range || 'Time to be announced';
  };

  const resolveUrl = (href) => (/^(?:[a-z]+:|#)/i.test(href)
    ? href
    : new URL(href, siteRootUrl).href);

  const renderEventIcon = (event) => {
    const icon = createElement('span', `event-source-icon source-icon-${event.source}`);
    icon.setAttribute('aria-hidden', 'true');
    const graphic = createElement('i');
    graphic.dataset.lucide = event.icon || (event.source === 'panchang' ? 'moon-star' : 'bell');
    icon.append(graphic);
    return icon;
  };

  const renderEventCard = (event, index) => {
    const destination = event.flyerUrl || event.detailUrl || event.registrationUrl;
    const imageSource = event.image || event.flyerUrl;
    const timingLabel = event.date
      ? formatEventDate(event)
      : event.scheduleLabel || (event.dayLabel ? `Every ${event.dayLabel}` : '');
    const card = createElement(destination ? 'a' : 'article', 'event-slide');
    card.id = `event-${event.id}`;
    card.dataset.eventIndex = String(index);
    card.dataset.eventTitle = event.title;
    card.setAttribute('aria-label', `${event.title} flyer${timingLabel ? `, ${timingLabel}` : ''}`);
    if (destination) {
      card.href = resolveUrl(destination);
      if (/^https?:/i.test(destination)) {
        card.target = '_blank';
        card.rel = 'noopener';
      }
    } else {
      card.tabIndex = 0;
    }

    if (imageSource) {
      const media = createElement('div', 'event-slide-media');
      const image = createElement('img', 'event-slide-image');
      image.src = resolveUrl(imageSource);
      image.alt = event.imageAlt || `${event.title} flyer`;
      image.loading = index === 0 ? 'eager' : 'lazy';
      image.decoding = 'async';
      media.append(image);
      card.append(media);
    } else {
      const placeholder = createElement('div', 'event-slide-media event-slide-placeholder');
      placeholder.append(
        createElement('span', 'eyebrow', formatEventDate(event, true)),
        createElement('h3', '', event.title),
      );
      card.append(placeholder);
    }
    return card;
  };

  const setActiveEvent = (experience, index, { scrollCard = false } = {}) => {
    const cards = [...experience.querySelectorAll('.event-slide')];
    if (!cards[index]) return;

    cards.forEach((card, cardIndex) => card.classList.toggle('is-active', cardIndex === index));

    const status = experience.querySelector('[data-event-status]');
    if (status) status.textContent = `${index + 1} of ${cards.length}: ${cards[index].dataset.eventTitle}`;
    const track = cards[0].parentElement;
    const hasOverflow = track.scrollWidth > track.clientWidth + 1;
    const previous = experience.querySelector('[data-event-previous]');
    const next = experience.querySelector('[data-event-next]');
    previous?.toggleAttribute('hidden', !hasOverflow);
    next?.toggleAttribute('hidden', !hasOverflow);
    previous?.toggleAttribute('disabled', index === 0);
    next?.toggleAttribute('disabled', index === cards.length - 1);
    experience.dataset.activeEvent = String(index);

    if (scrollCard) {
      const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
      const targetScroll = cards.length === 1 ? 0 : (index / (cards.length - 1)) * maxScroll;
      track.scrollTo({
        left: targetScroll,
        behavior: reducedMotion.matches ? 'auto' : 'smooth',
      });
    }
  };

  const initializeEventExperience = (experience) => {
    const track = experience.querySelector('[data-event-track]');
    const recurringPrograms = [
      ...schedule.weeklyPrograms
        .filter((program) => program.flyerUrl)
        .map((program) => ({ ...program, scheduleLabel: `Every ${program.dayLabel} · ${program.time}` })),
      ...(schedule.uponRequestPrograms || []),
    ];
    const availableEvents = experience.dataset.eventSource === 'recurring'
      ? recurringPrograms
      : templeUpcoming;
    const limit = Number(experience.dataset.eventLimit || availableEvents.length);
    const visibleEvents = availableEvents.slice(0, limit);

    if (visibleEvents.length === 0) {
      const empty = createElement('div', 'events-coming-soon');
      empty.append(
        createElement('h3', '', 'More events are coming soon'),
        createElement('p', '', 'Please check the regular weekly schedule or contact the temple for the latest update.'),
      );
      track.replaceChildren(empty);
      experience.querySelectorAll('[data-event-previous], [data-event-next]').forEach((button) => button.remove());
      return;
    }

    track.replaceChildren(...visibleEvents.map(renderEventCard));

    let frame;
    track.addEventListener('scroll', () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const cards = [...track.querySelectorAll('.event-slide')];
        const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
        const activeIndex = maxScroll === 0
          ? 0
          : Math.round((track.scrollLeft / maxScroll) * (cards.length - 1));
        if (activeIndex !== Number(experience.dataset.activeEvent)) {
          setActiveEvent(experience, activeIndex);
        }
      });
    }, { passive: true });

    const move = (direction) => {
      const current = Number(experience.dataset.activeEvent || 0);
      setActiveEvent(experience, Math.max(0, Math.min(visibleEvents.length - 1, current + direction)), { scrollCard: true });
    };
    experience.querySelector('[data-event-previous]')?.addEventListener('click', () => move(-1));
    experience.querySelector('[data-event-next]')?.addEventListener('click', () => move(1));
    track.addEventListener('keydown', (keyEvent) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(keyEvent.key)) return;
      keyEvent.preventDefault();
      move(keyEvent.key === 'ArrowRight' ? 1 : -1);
    });

    setActiveEvent(experience, 0);
  };

  document.querySelectorAll('[data-event-experience]').forEach(initializeEventExperience);

  const renderSchedules = () => {
    document.querySelectorAll('[data-weekly-programs]').forEach((container) => {
      container.replaceChildren(...schedule.weeklyPrograms.map((program) => {
        const row = createElement('div', 'week-row');
        row.append(
          createElement('span', 'day-name', program.dayLabel),
          createElement('span', 'program-name', program.title),
          createElement('time', '', program.time),
        );
        return row;
      }));
    });

    document.querySelectorAll('[data-daily-programs]').forEach((container) => {
      container.replaceChildren(...schedule.dailyPrograms.map((program, index) => {
        const row = createElement('div', 'aarti-time');
        const icon = createElement('span', 'aarti-icon');
        icon.setAttribute('aria-hidden', 'true');
        const graphic = createElement('i');
        graphic.dataset.lucide = index === 0 ? 'sunrise' : 'flame';
        icon.append(graphic);
        row.append(icon, createElement('span', '', program.title), createElement('strong', '', program.time));
        return row;
      }));
    });

    document.querySelectorAll('[data-today-recurring]').forEach((container) => {
      const day = today.getDay();
      const program = schedule.weeklyPrograms.find((item) => item.day === day);
      const content = createElement('div', 'today-program');
      const label = day === 0 || day === 6 ? 'This weekend' : 'Today';
      content.append(createElement('span', 'today-label', label));
      if (program) {
        content.append(
          createElement('strong', '', program.title),
          createElement('time', '', program.time),
        );
      } else {
        content.append(createElement('strong', '', 'Daily darshana and Aarti'));
      }
      container.replaceChildren(content);
    });

    document.querySelectorAll('[data-next-event-peek]').forEach((container) => {
      const next = templeUpcoming[0];
      if (!next) {
        container.textContent = 'New temple events will be announced here.';
        return;
      }
      let timingLabel = 'Next special event';
      if (next.date === todayKey && next.startTime && timeToMinutes(next.startTime) > currentTempleMinutes) {
        timingLabel = 'Later today';
      } else if (eventIsHappeningNow(next)) {
        timingLabel = 'Happening now';
      } else if (eventOccursOn(next, todayKey) && next.endDate) {
        timingLabel = `Now through ${formatEventDate({ ...next, date: next.endDate }, true)}`;
      }
      container.replaceChildren(
        createElement('span', 'peek-label', timingLabel),
        createElement('strong', '', next.title),
        createElement('span', 'peek-meta', `${formatEventDate(next, true)} · ${formatEventTime(next)}`),
      );
    });
  };

  renderSchedules();

  const calendarRoot = document.querySelector('[data-program-calendar]');
  if (calendarRoot) {
    const grid = calendarRoot.querySelector('[data-calendar-grid]');
    const monthLabel = calendarRoot.querySelector('[data-calendar-month]');
    const dayDetail = calendarRoot.querySelector('[data-calendar-day-detail]');
    const firstUpcomingDate = templeUpcoming[0] ? parseDate(templeUpcoming[0].date) : today;
    let visibleMonth = new Date(firstUpcomingDate.getFullYear(), firstUpcomingDate.getMonth(), 1);
    let selectedDateKey = toDateKey(firstUpcomingDate);

    const visibleCalendarEvents = () => events;

    const renderDayDetail = (dateKey) => {
      const date = parseDate(dateKey);
      const dayEvents = visibleCalendarEvents().filter((event) => eventOccursOn(event, dateKey));
      const heading = createElement(
        'h4',
        '',
        date.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' }),
      );
      const content = createElement('div', 'calendar-day-detail-events');
      if (dayEvents.length === 0) {
        content.append(createElement('p', 'calendar-day-empty', 'No events are listed for this date.'));
      } else {
        dayEvents.forEach((event) => {
          const row = createElement('article', `calendar-detail-event source-${event.source}`);
          const imageSource = event.image || event.flyerUrl;
          if (imageSource) {
            const image = createElement('img', 'calendar-detail-image');
            image.src = resolveUrl(imageSource);
            image.alt = event.imageAlt || `${event.title} flyer`;
            image.loading = 'lazy';
            image.decoding = 'async';
            row.append(image);
          } else {
            row.append(renderEventIcon(event));
          }
          const copy = createElement('div', 'calendar-detail-copy');
          copy.append(createElement('strong', '', event.title));
          const displayType = event.source === 'panchang'
            ? (event.category === 'festival' ? 'Hindu Festival' : 'Calendar Observance')
            : event.typeLabel;
          const timing = event.startTime || event.timeLabel ? formatEventTime(event) : '';
          const meta = [displayType, timing, event.venue].filter(Boolean);
          copy.append(createElement('small', '', meta.join(' · ')));
          if (event.description) copy.append(createElement('p', '', event.description));
          const destination = event.detailUrl || event.flyerUrl || event.registrationUrl || event.contactUrl || event.websiteUrl;
          if (destination) {
            const action = createElement('a', 'calendar-detail-link', event.flyerUrl ? 'View flyer' : 'Learn more');
            action.href = resolveUrl(destination);
            if (/^https?:/i.test(destination)) {
              action.target = '_blank';
              action.rel = 'noopener';
            }
            copy.append(action);
          }
          row.append(copy);
          content.append(row);
        });
      }
      dayDetail.replaceChildren(heading, content);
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
        empty.setAttribute('role', 'gridcell');
        cells.push(empty);
      }

      for (let day = 1; day <= daysInMonth; day += 1) {
        const date = new Date(year, month, day);
        const dateKey = toDateKey(date);
        const dayEvents = visibleCalendarEvents().filter((event) => eventOccursOn(event, dateKey));
        const dayCell = createElement('button', 'calendar-day');
        dayCell.dataset.date = dateKey;
        dayCell.setAttribute('role', 'gridcell');
        dayCell.type = 'button';
        const accessibleDate = date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
        const accessibleEvents = dayEvents.map((event) => event.title).join(', ');
        dayCell.setAttribute('aria-label', accessibleEvents ? `${accessibleDate}: ${accessibleEvents}` : accessibleDate);
        if (dateKey === todayKey) dayCell.classList.add('is-today');
        if (dateKey === selectedDateKey) {
          dayCell.classList.add('is-selected');
          dayCell.setAttribute('aria-pressed', 'true');
        } else {
          dayCell.setAttribute('aria-pressed', 'false');
        }
        const flyerEvent = dayEvents.find((event) => event.image || event.flyerUrl);
        if (flyerEvent) {
          const glimpse = createElement('img', 'calendar-day-flyer');
          glimpse.src = resolveUrl(flyerEvent.image || flyerEvent.flyerUrl);
          glimpse.alt = '';
          glimpse.loading = 'lazy';
          glimpse.decoding = 'async';
          glimpse.setAttribute('aria-hidden', 'true');
          dayCell.append(glimpse);
          dayCell.classList.add('has-flyer');
        }
        dayCell.append(createElement('span', 'calendar-day-number', String(day)));

        const labels = createElement('span', 'calendar-day-events');
        dayEvents.slice(0, 1).forEach((event) => {
          const label = createElement('span', `calendar-event-label category-${event.category} source-${event.source}`);
          const icon = createElement('i');
          icon.dataset.lucide = event.icon || (event.source === 'panchang' ? 'moon-star' : 'bell');
          label.append(icon, createElement('span', '', event.title));
          labels.append(label);
        });
        if (dayEvents.length > 1) {
          const count = createElement('span', 'calendar-event-count', `+${dayEvents.length - 1}`);
          count.setAttribute('aria-hidden', 'true');
          labels.append(count);
        }
        if (dayEvents.length > 1) labels.append(createElement('span', 'calendar-more', `+${dayEvents.length - 1} more`));
        dayCell.append(labels);
        dayCell.addEventListener('click', () => {
          selectedDateKey = dateKey;
          grid.querySelectorAll('.calendar-day[data-date]').forEach((cell) => {
            const selected = cell.dataset.date === selectedDateKey;
            cell.classList.toggle('is-selected', selected);
            cell.setAttribute('aria-pressed', String(selected));
          });
          renderDayDetail(selectedDateKey);
        });
        cells.push(dayCell);
      }

      const trailingBlanks = (7 - (cells.length % 7)) % 7;
      for (let blank = 0; blank < trailingBlanks; blank += 1) {
        const empty = createElement('span', 'calendar-day is-empty');
        empty.setAttribute('aria-hidden', 'true');
        empty.setAttribute('role', 'gridcell');
        cells.push(empty);
      }

      grid.replaceChildren(...cells);
      renderDayDetail(selectedDateKey);
      window.lucide?.createIcons();
    };

    calendarRoot.querySelector('[data-calendar-previous]').addEventListener('click', () => {
      visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() - 1, 1);
      selectedDateKey = toDateKey(visibleMonth);
      renderCalendar();
    });
    calendarRoot.querySelector('[data-calendar-next]').addEventListener('click', () => {
      visibleMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth() + 1, 1);
      selectedDateKey = toDateKey(visibleMonth);
      renderCalendar();
    });
    calendarRoot.querySelector('[data-calendar-today]').addEventListener('click', () => {
      visibleMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      selectedDateKey = todayKey;
      renderCalendar();
    });
    renderCalendar();
  }

  window.lucide?.createIcons();
})();
