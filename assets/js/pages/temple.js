(() => {
  const carousel = document.querySelector('[data-deity-carousel]');
  const cards = [...document.querySelectorAll('.deity')];
  const theater = document.querySelector('[data-deity-theater]');
  if (!carousel || !cards.length || !theater) return;

  const carouselPrevious = document.querySelector('[data-deity-previous]');
  const carouselNext = document.querySelector('[data-deity-next]');
  const carouselStatus = document.querySelector('[data-deity-status]');
  const theaterClose = theater.querySelector('[data-deity-close]');
  const theaterPrevious = theater.querySelector('[data-deity-theater-previous]');
  const theaterNext = theater.querySelector('[data-deity-theater-next]');
  const theaterImage = theater.querySelector('[data-deity-image]');
  const theaterTitle = theater.querySelector('[data-deity-title]');
  const theaterStatus = theater.querySelector('[data-deity-theater-status]');

  let carouselIndex = 0;
  let theaterIndex = 0;
  let theaterTrigger = null;
  let pointerStartX = null;
  let scrollTimer = null;

  const cardTitle = (card) => card.querySelector('h3')?.textContent.trim() || 'Deity';

  const updateCarousel = () => {
    const gridRect = carousel.getBoundingClientRect();
    carouselIndex = cards.reduce((closestIndex, card, index) => {
      const currentDistance = Math.abs(cards[closestIndex].getBoundingClientRect().left - gridRect.left);
      const candidateDistance = Math.abs(card.getBoundingClientRect().left - gridRect.left);
      return candidateDistance < currentDistance ? index : closestIndex;
    }, 0);

    carouselPrevious.disabled = carouselIndex === 0;
    carouselNext.disabled = carouselIndex === cards.length - 1;
    carouselStatus.textContent = `${cardTitle(cards[carouselIndex])} - ${carouselIndex + 1} of ${cards.length}`;
  };

  const showCarouselCard = (index) => {
    const nextIndex = Math.max(0, Math.min(cards.length - 1, index));
    const carouselRect = carousel.getBoundingClientRect();
    const cardRect = cards[nextIndex].getBoundingClientRect();
    carousel.scrollTo({
      left: carousel.scrollLeft + cardRect.left - carouselRect.left,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  const showTheaterCard = (index) => {
    theaterIndex = (index + cards.length) % cards.length;
    const card = cards[theaterIndex];
    const sourceImage = card.querySelector('img');
    theaterImage.src = sourceImage.currentSrc || sourceImage.src;
    theaterImage.alt = sourceImage.alt;
    theaterTitle.textContent = cardTitle(card);
    theaterStatus.textContent = `${theaterIndex + 1} of ${cards.length}`;
  };

  const openTheater = (index, trigger) => {
    theaterTrigger = trigger;
    showTheaterCard(index);
    document.body.classList.add('deity-theater-open');
    theater.showModal();
    theaterClose.focus();
  };

  const closeTheater = () => theater.close();

  cards.forEach((card, index) => {
    card.tabIndex = 0;
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `View ${cardTitle(card)} image`);
    card.addEventListener('click', () => openTheater(index, card));
    card.addEventListener('keydown', (event) => {
      if (!['Enter', ' '].includes(event.key)) return;
      event.preventDefault();
      openTheater(index, card);
    });
  });

  carouselPrevious.addEventListener('click', () => showCarouselCard(carouselIndex - 1));
  carouselNext.addEventListener('click', () => showCarouselCard(carouselIndex + 1));
  carousel.addEventListener('scroll', () => {
    window.clearTimeout(scrollTimer);
    scrollTimer = window.setTimeout(updateCarousel, 80);
  }, { passive: true });

  theaterClose.addEventListener('click', closeTheater);
  theaterPrevious.addEventListener('click', () => showTheaterCard(theaterIndex - 1));
  theaterNext.addEventListener('click', () => showTheaterCard(theaterIndex + 1));
  theater.addEventListener('click', (event) => {
    if (event.target === theater) closeTheater();
  });
  theater.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      showTheaterCard(theaterIndex - 1);
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      showTheaterCard(theaterIndex + 1);
    }
  });
  theater.addEventListener('close', () => {
    document.body.classList.remove('deity-theater-open');
    theaterTrigger?.focus();
    theaterTrigger = null;
  });

  const theaterFigure = theater.querySelector('.deity-theater-figure');
  theaterFigure.addEventListener('pointerdown', (event) => {
    pointerStartX = event.clientX;
  });
  theaterFigure.addEventListener('pointerup', (event) => {
    if (pointerStartX === null) return;
    const distance = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(distance) >= 45) showTheaterCard(theaterIndex + (distance < 0 ? 1 : -1));
  });
  theaterFigure.addEventListener('pointercancel', () => {
    pointerStartX = null;
  });

  window.addEventListener('resize', updateCarousel);
  updateCarousel();
})();
