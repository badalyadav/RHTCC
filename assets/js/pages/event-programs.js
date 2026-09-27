(() => {
  const schedule = window.templeProgramSchedule;
  const eventListings = window.templeEventListings;
  const flyerEvents = window.templeFlyerEvents || [];
  if (!schedule || !Array.isArray(eventListings) || !Array.isArray(flyerEvents)) {
    console.error('Event data is unavailable. Load the program schedule and generated event listings before the renderer.');
    return;
  }

  const siteRootUrl = new URL('../../../', document.currentScript.src);
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const carouselInterval = 2000;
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

  const events = eventListings.map((event) => ({ ...event, truths: ['listing'] }));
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
  const compareEvents = (left, right) => {
    const dateComparison = left.date.localeCompare(right.date);
    if (dateComparison !== 0) return dateComparison;
    const leftIsMultiDay = (left.endDate || left.date) > left.date;
    const rightIsMultiDay = (right.endDate || right.date) > right.date;
    if (leftIsMultiDay !== rightIsMultiDay) return Number(leftIsMultiDay) - Number(rightIsMultiDay);
    return left.title.localeCompare(right.title);
  };
  events.sort(compareEvents);

  const parseDate = (dateValue) => {
    const [year, month, day] = dateValue.split('-').map(Number);
    return new Date(year, month - 1, day);
  };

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
    .sort(compareEvents);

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

  const theater = createElement('dialog', 'flyer-theater');
  theater.setAttribute('aria-label', 'Flyer viewer');
  const theaterShell = createElement('div', 'flyer-theater-shell');
  const theaterClose = createElement('button', 'flyer-theater-close', '×');
  theaterClose.type = 'button';
  theaterClose.setAttribute('aria-label', 'Close flyer viewer');
  const theaterPrevious = createElement('button', 'flyer-theater-arrow previous', '‹');
  theaterPrevious.type = 'button';
  theaterPrevious.setAttribute('aria-label', 'Show previous flyer');
  const theaterNext = createElement('button', 'flyer-theater-arrow next', '›');
  theaterNext.type = 'button';
  theaterNext.setAttribute('aria-label', 'Show next flyer');
  const theaterFigure = createElement('figure', 'flyer-theater-figure');
  const theaterImage = createElement('img', 'flyer-theater-image');
  const theaterCaption = createElement('figcaption', 'flyer-theater-caption');
  const theaterTitle = createElement('strong', 'flyer-theater-title');
  const theaterStatus = createElement('span', 'flyer-theater-status');
  theaterStatus.setAttribute('aria-live', 'polite');
  theaterCaption.append(theaterTitle, theaterStatus);
  theaterFigure.append(theaterImage, theaterCaption);
  theaterShell.append(theaterClose, theaterPrevious, theaterFigure, theaterNext);
  theater.append(theaterShell);
  document.body.append(theater);

  let theaterEvents = [];
  let theaterIndex = 0;
  let theaterTrigger = null;

  const showTheaterFlyer = (index) => {
    if (!theaterEvents.length) return;
    theaterIndex = (index + theaterEvents.length) % theaterEvents.length;
    const event = theaterEvents[theaterIndex];
    const imageSource = event.image || event.flyerUrl;
    theaterImage.src = resolveUrl(imageSource);
    theaterImage.alt = event.imageAlt || `${event.title} flyer`;
    theaterTitle.textContent = event.title;
    theaterStatus.textContent = `${theaterIndex + 1} of ${theaterEvents.length}`;
    theaterCaption.hidden = event.hideTheaterCaption === true;
    const hasMultipleFlyers = theaterEvents.length > 1;
    theaterPrevious.hidden = !hasMultipleFlyers;
    theaterNext.hidden = !hasMultipleFlyers;
  };

  const openTheater = (items, index, trigger) => {
    theaterEvents = items;
    theaterTrigger = trigger;
    showTheaterFlyer(index);
    document.body.classList.add('theater-open');
    theater.showModal();
    theaterClose.focus();
  };

  const closeTheater = () => theater.close();
  theaterClose.addEventListener('click', closeTheater);
  theaterPrevious.addEventListener('click', () => showTheaterFlyer(theaterIndex - 1));
  theaterNext.addEventListener('click', () => showTheaterFlyer(theaterIndex + 1));
  theater.addEventListener('click', (event) => {
    if (event.target === theater) closeTheater();
  });
  theater.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showTheaterFlyer(theaterIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showTheaterFlyer(theaterIndex + 1);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      closeTheater();
    }
  });
  theater.addEventListener('close', () => {
    document.body.classList.remove('theater-open');
    theaterTrigger?.focus();
    theaterTrigger = null;
  });

  let pointerStartX = null;
  theaterFigure.addEventListener('pointerdown', (event) => {
    pointerStartX = event.clientX;
  });
  theaterFigure.addEventListener('pointerup', (event) => {
    if (pointerStartX === null) return;
    const distance = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(distance) < 45) return;
    showTheaterFlyer(theaterIndex + (distance < 0 ? 1 : -1));
  });
  theaterFigure.addEventListener('pointercancel', () => {
    pointerStartX = null;
  });

  const spotlight = document.querySelector('[data-event-spotlight]');
  if (spotlight) {
    const spotlightImage = spotlight.querySelector('.event-spotlight-art img');
    const spotlightEvent = {
      title: spotlight.querySelector('h1')?.innerText.replace(/\s+/g, ' ').trim() || 'Featured event',
      image: spotlightImage?.getAttribute('src'),
      imageAlt: spotlightImage?.alt,
      hideTheaterCaption: true,
    };

    spotlight.querySelectorAll('[data-spotlight-flyer]').forEach((trigger) => {
      trigger.addEventListener('click', (event) => {
        event.preventDefault();
        openTheater([spotlightEvent], 0, trigger);
      });
    });
  }

  const renderEventCard = (event, index) => {
    const destination = event.flyerUrl || event.detailUrl || event.registrationUrl;
    const imageSource = event.image || event.flyerUrl;
    const timingLabel = event.date
      ? formatEventDate(event)
      : event.scheduleLabel || (event.dayLabel ? `Every ${event.dayLabel}` : '');
    const card = createElement(imageSource ? 'button' : destination ? 'a' : 'article', 'event-slide');
    card.id = `event-${event.id}`;
    card.dataset.eventIndex = String(index);
    card.dataset.eventTitle = event.title;
    card.setAttribute('aria-label', `${event.title} flyer${timingLabel ? `, ${timingLabel}` : ''}`);
    if (imageSource) {
      card.type = 'button';
      card.setAttribute('aria-haspopup', 'dialog');
    } else if (destination) {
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

  const getCarouselPositions = (track, cards) => {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    return cards.reduce((positions, card, index) => {
      const left = Math.min(maxScroll, Math.max(0, card.offsetLeft - cards[0].offsetLeft));
      const previous = positions[positions.length - 1];
      if (!previous || Math.abs(previous.left - left) > 1) positions.push({ index, left });
      return positions;
    }, []);
  };

  const setActiveEvent = (experience, index, { scrollCard = false } = {}) => {
    const cards = [...experience.querySelectorAll('.event-slide')];
    if (!cards.length) return;
    const track = cards[0].parentElement;
    const positions = getCarouselPositions(track, cards);
    const position = positions.find((item) => item.index === index) || positions[positions.length - 1];
    const activeIndex = position.index;

    cards.forEach((card, cardIndex) => card.classList.toggle('is-active', cardIndex === activeIndex));

    const status = experience.querySelector('[data-event-status]');
    if (status) status.textContent = `${activeIndex + 1} of ${cards.length}: ${cards[activeIndex].dataset.eventTitle}`;
    const hasOverflow = positions.length > 1;
    const previous = experience.querySelector('[data-event-previous]');
    const next = experience.querySelector('[data-event-next]');
    previous?.toggleAttribute('hidden', !hasOverflow);
    next?.toggleAttribute('hidden', !hasOverflow);
    previous?.toggleAttribute('disabled', activeIndex === positions[0].index);
    next?.toggleAttribute('disabled', activeIndex === positions[positions.length - 1].index);
    experience.dataset.activeEvent = String(activeIndex);

    if (scrollCard) {
      track.scrollTo({
        left: position.left,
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

    const cards = visibleEvents.map(renderEventCard);
    const viewableFlyers = visibleEvents.filter((event) => event.image || event.flyerUrl);
    cards.forEach((card, index) => {
      const event = visibleEvents[index];
      if (!event.image && !event.flyerUrl) return;
      card.addEventListener('click', () => openTheater(viewableFlyers, viewableFlyers.indexOf(event), card));
    });
    track.replaceChildren(...cards);

    let frame;
    track.addEventListener('scroll', () => {
      window.cancelAnimationFrame(frame);
      frame = window.requestAnimationFrame(() => {
        const cards = [...track.querySelectorAll('.event-slide')];
        const positions = getCarouselPositions(track, cards);
        const activeIndex = positions.reduce((nearest, position) => (
          Math.abs(position.left - track.scrollLeft) < Math.abs(nearest.left - track.scrollLeft)
            ? position
            : nearest
        )).index;
        if (activeIndex !== Number(experience.dataset.activeEvent)) {
          setActiveEvent(experience, activeIndex);
        }
      });
    }, { passive: true });

    const move = (direction) => {
      const cards = [...track.querySelectorAll('.event-slide')];
      const positions = getCarouselPositions(track, cards);
      const current = Number(experience.dataset.activeEvent || 0);
      const currentPosition = positions.reduce((found, position, index) => (
        position.index <= current ? index : found
      ), 0);
      const nextPosition = Math.max(0, Math.min(positions.length - 1, currentPosition + direction));
      setActiveEvent(experience, positions[nextPosition].index, { scrollCard: true });
    };
    experience.querySelector('[data-event-previous]')?.addEventListener('click', () => move(-1));
    experience.querySelector('[data-event-next]')?.addEventListener('click', () => move(1));
    track.addEventListener('keydown', (keyEvent) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(keyEvent.key)) return;
      keyEvent.preventDefault();
      move(keyEvent.key === 'ArrowRight' ? 1 : -1);
    });

    setActiveEvent(experience, 0);

    let autoplayTimer;
    let interactionPaused = false;
    const stopAutoplay = () => {
      window.clearTimeout(autoplayTimer);
      autoplayTimer = undefined;
    };
    const scheduleAutoplay = () => {
      stopAutoplay();
      const hasOverflow = track.scrollWidth > track.clientWidth + 1;
      if (reducedMotion.matches || interactionPaused || document.hidden || theater.open || !hasOverflow) return;

      autoplayTimer = window.setTimeout(() => {
        if (reducedMotion.matches || interactionPaused || document.hidden || theater.open) {
          scheduleAutoplay();
          return;
        }
        const cards = [...track.querySelectorAll('.event-slide')];
        const positions = getCarouselPositions(track, cards);
        const current = Number(experience.dataset.activeEvent || 0);
        const currentPosition = positions.reduce((found, position, index) => (
          position.index <= current ? index : found
        ), 0);
        const nextPosition = currentPosition === positions.length - 1 ? 0 : currentPosition + 1;
        setActiveEvent(experience, positions[nextPosition].index, { scrollCard: true });
        scheduleAutoplay();
      }, carouselInterval);
    };
    const pauseAutoplay = () => {
      interactionPaused = true;
      stopAutoplay();
    };
    const resumeAutoplay = () => {
      interactionPaused = false;
      scheduleAutoplay();
    };

    experience.addEventListener('pointerenter', pauseAutoplay);
    experience.addEventListener('pointerleave', resumeAutoplay);
    experience.addEventListener('focusin', pauseAutoplay);
    experience.addEventListener('focusout', () => {
      window.requestAnimationFrame(() => {
        if (!experience.contains(document.activeElement)) resumeAutoplay();
      });
    });
    document.addEventListener('visibilitychange', scheduleAutoplay);
    theater.addEventListener('close', resumeAutoplay);
    reducedMotion.addEventListener('change', scheduleAutoplay);
    scheduleAutoplay();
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

  window.lucide?.createIcons();
})();
