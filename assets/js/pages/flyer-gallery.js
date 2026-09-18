const FLYER_ROOT = "../../assets/flyers/gallary-webp/";
const STORAGE_KEY = "rhtcc-admin-flyer-selections";

const flyerEvents = [
  {
    id: "ganpati-visarjan-2026-09-25",
    name: "Ganpati Visarjan",
    date: "Friday, September 25, 2026",
    flyers: [
      { file: "2026-09-25-ganpati-visarjan-kumkum-marigold-balanced.webp", name: "Kumkum Marigold", style: "Balanced layout" },
      { file: "2026-09-25-ganpati-visarjan-maroon-gold-hero-top.webp", name: "Temple Maroon", style: "Hero top layout" },
      { file: "2026-09-25-ganpati-visarjan-peacock-jewel-balanced.webp", name: "Peacock Jewel", style: "Balanced layout" },
      { file: "2026-09-25-ganpati-visarjan-peacock-jewel-hero-left.webp", name: "Peacock Jewel", style: "Hero left layout" },
      { file: "2026-09-25-ganpati-visarjan-saffron-sunrise-centered.webp", name: "Saffron Sunrise", style: "Centered layout" },
      { file: "2026-09-25-ganpati-visarjan-saffron-sunrise-hero-left.webp", name: "Saffron Sunrise", style: "Hero left layout" },
      { file: "2026-09-25-ganpati-visarjan-sandalwood-centered.webp", name: "Sandalwood", style: "Centered layout" },
      { file: "2026-09-25-ganpati-visarjan-temple-jade-hero-top.webp", name: "Temple Jade", style: "Hero top layout" },
      { file: "2026-09-25-ganpati-visarjan-temple-jade-schedule-first.webp", name: "Temple Jade", style: "Schedule first layout" },
    ],
  },
  {
    id: "sat-narayan-katha-2026-09-26",
    name: "Sat-Narayan Katha",
    date: "Saturday, September 26, 2026",
    flyers: [
      { file: "2026-09-26-sat-narayan-katha-kumkum-marigold-hero-left.webp", name: "Kumkum Marigold", style: "Hero left layout" },
      { file: "2026-09-26-sat-narayan-katha-maroon-gold-hero-top.webp", name: "Temple Maroon", style: "Hero top layout" },
      { file: "2026-09-26-sat-narayan-katha-maroon-gold-hero-top (1).webp", name: "Temple Maroon", style: "Hero top layout · alternate copy" },
      { file: "2026-09-26-sat-narayan-katha-sandalwood-hero-left.webp", name: "Sandalwood", style: "Hero left layout" },
    ],
  },
  {
    id: "sundarkand-path-2026-09-26",
    name: "Sundarkand Path",
    date: "Saturday, September 26, 2026",
    flyers: [
      { file: "2026-09-26-sundarkand-path-lotus-rose-schedule-first.webp", name: "Lotus Rose", style: "Schedule first layout" },
      { file: "2026-09-26-sundarkand-path-maroon-gold-schedule-first.webp", name: "Temple Maroon", style: "Schedule first layout" },
      { file: "2026-09-26-sundarkand-path-maroon-gold-schedule-first (1).webp", name: "Temple Maroon", style: "Schedule first layout · alternate copy" },
      { file: "2026-09-26-sundarkand-path-peacock-jewel-balanced.webp", name: "Peacock Jewel", style: "Balanced layout" },
      { file: "2026-09-26-sundarkand-path-sandalwood-hero-left.webp", name: "Sandalwood", style: "Hero left layout" },
      { file: "2026-09-26-sundarkand-path-sandalwood-hero-left (1).webp", name: "Sandalwood", style: "Hero left layout · alternate copy" },
      { file: "2026-09-26-shri-sundarkand-path-lotus-rose-hero-top.webp", name: "Lotus Rose", style: "Hero top layout" },
      { file: "2026-09-26-shri-sundarkand-path-maroon-gold-hero-left.webp", name: "Temple Maroon", style: "Hero left layout" },
      { file: "2026-09-26-shri-sundarkand-path-peacock-jewel-hero-left.webp", name: "Peacock Jewel", style: "Hero left layout" },
      { file: "2026-09-26-shri-sundarkand-path-sandalwood-balanced.webp", name: "Sandalwood", style: "Balanced layout" },
    ],
  },
  {
    id: "shraddha-pitru-paksha-2026-09-26",
    name: "Shraddha Pitru Paksha",
    date: "Saturday, September 26, 2026",
    flyers: [
      { file: "2026-09-26-shraddha-pitru-paksha-evening-aarti-hero-top.webp", name: "Evening Aarti", style: "Hero top layout" },
      { file: "2026-09-26-shraddha-pitru-paksha-lotus-rose-schedule-first.webp", name: "Lotus Rose", style: "Schedule first layout" },
      { file: "2026-09-26-shraddha-pitru-paksha-maroon-gold-balanced.webp", name: "Temple Maroon", style: "Balanced layout" },
      { file: "2026-09-26-shraddha-pitru-paksha-saffron-sunrise-centered.webp", name: "Saffron Sunrise", style: "Centered layout" },
      { file: "2026-09-26-shraddha-pitru-paksha-sandalwood-hero-left.webp", name: "Sandalwood", style: "Hero left layout" },
      { file: "2026-09-26-shraddha-pitru-paksha-temple-jade-balanced.webp", name: "Temple Jade", style: "Balanced layout" },
    ],
  },
  {
    id: "shri-chaitra-navratri-mahotsav-2026-10-11",
    name: "Shri Chaitra Navratri Mahotsav",
    date: "Sunday, October 11, 2026",
    flyers: [
      { file: "2026-10-11-shri-chaitra-navratri-mahotsav-evening-aarti-hero-top.webp", name: "Evening Aarti", style: "Hero top layout" },
      { file: "2026-10-11-shri-chaitra-navratri-mahotsav-kumkum-marigold-balanced.webp", name: "Kumkum Marigold", style: "Balanced layout" },
      { file: "2026-10-11-shri-chaitra-navratri-mahotsav-peacock-jewel-schedule-first.webp", name: "Peacock Jewel", style: "Schedule first layout" },
      { file: "2026-10-11-shri-chaitra-navratri-mahotsav-saffron-sunrise-hero-left.webp", name: "Saffron Sunrise", style: "Hero left layout" },
      { file: "2026-10-11-shri-chaitra-navratri-mahotsav-sandalwood-centered.webp", name: "Sandalwood", style: "Centered layout" },
      { file: "2026-10-11-shri-chaitra-navratri-mahotsav-temple-jade-hero-left.webp", name: "Temple Jade", style: "Hero left layout" },
    ],
  },
  {
    id: "vijayadashami-dussehra-2026-10-20",
    name: "Vijayadashami (Dussehra)",
    date: "Tuesday, October 20, 2026",
    flyers: [
      { file: "2026-10-20-vijayadashami-dussehra-kumkum-marigold-schedule-first.webp", name: "Kumkum Marigold", style: "Schedule first layout" },
      { file: "2026-10-20-vijayadashami-dussehra-lotus-rose-hero-top.webp", name: "Lotus Rose", style: "Hero top layout" },
      { file: "2026-10-20-vijayadashami-dussehra-peacock-jewel-schedule-first.webp", name: "Peacock Jewel", style: "Schedule first layout" },
      { file: "2026-10-20-vijayadashami-dussehra-saffron-sunrise-centered.webp", name: "Saffron Sunrise", style: "Centered layout" },
      { file: "2026-10-20-vijayadashami-dussehra-sandalwood-hero-left.webp", name: "Sandalwood", style: "Hero left layout" },
      { file: "2026-10-20-vijayadashami-dussehra-temple-jade-balanced.webp", name: "Temple Jade", style: "Balanced layout" },
    ],
  },
  {
    id: "karwa-chauth-vrat-samuhik-puja-2026-10-29",
    name: "Karwa Chauth Vrat & Samuhik Puja",
    date: "Thursday, October 29, 2026",
    flyers: [
      { file: "2026-10-29-karwa-chauth-vrat-samuhik-puja-kumkum-marigold-hero-left.webp", name: "Kumkum Marigold", style: "Hero left layout" },
      { file: "2026-10-29-karwa-chauth-vrat-samuhik-puja-lotus-rose-hero-left.webp", name: "Lotus Rose", style: "Hero left layout" },
      { file: "2026-10-29-karwa-chauth-vrat-samuhik-puja-lotus-rose-schedule-first.webp", name: "Lotus Rose", style: "Schedule first layout" },
      { file: "2026-10-29-karwa-chauth-vrat-samuhik-puja-sandalwood-balanced.webp", name: "Sandalwood", style: "Balanced layout" },
      { file: "2026-10-29-karwa-chauth-vrat-samuhik-puja-temple-jade-hero-top.webp", name: "Temple Jade", style: "Hero top layout" },
    ],
  },
];

const gallery = document.querySelector("[data-flyer-gallery]");
const navigation = document.querySelector("[data-event-navigation]");
const dialog = document.querySelector("[data-flyer-dialog]");
const dialogImage = dialog.querySelector("[data-dialog-image]");
const dialogTitle = dialog.querySelector("[data-dialog-title]");
const dialogEvent = dialog.querySelector("[data-dialog-event]");
const dialogOriginal = dialog.querySelector("[data-dialog-original]");
const dialogSelect = dialog.querySelector("[data-dialog-select]");
const toast = document.querySelector("[data-selection-toast]");

let activeFlyer = null;
let toastTimer;
let selections = loadSelections();

function loadSelections() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return saved && typeof saved === "object" && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

function imageUrl(file) {
  return `${FLYER_ROOT}${encodeURIComponent(file)}`;
}

function renderGallery() {
  const flyerCount = flyerEvents.reduce((total, event) => total + event.flyers.length, 0);
  document.querySelector("[data-event-count]").textContent = flyerEvents.length;
  document.querySelector("[data-flyer-count]").textContent = flyerCount;

  navigation.replaceChildren(...flyerEvents.map((event) => {
    const link = document.createElement("a");
    link.href = `#${event.id}`;
    link.textContent = event.name;
    return link;
  }));

  gallery.replaceChildren(...flyerEvents.map(renderEvent));
}

function renderEvent(event) {
  const section = document.createElement("section");
  section.className = "flyer-event";
  section.id = event.id;
  section.dataset.eventId = event.id;

  const heading = document.createElement("div");
  heading.className = "event-heading";
  heading.innerHTML = `
    <div>
      <span class="event-date">${event.date}</span>
      <h2>${event.name}</h2>
    </div>
    <span class="event-count">${event.flyers.length} ${event.flyers.length === 1 ? "flyer" : "flyers"}</span>
  `;

  const row = document.createElement("div");
  row.className = "flyer-row";
  row.replaceChildren(...event.flyers.map((flyer, index) => renderFlyer(event, flyer, index)));
  section.append(heading, row);
  return section;
}

function renderFlyer(event, flyer, index) {
  const card = document.createElement("article");
  const flyerId = `${event.id}:${flyer.file}`;
  const selected = selections[event.id] === flyer.file;
  card.className = `flyer-card${selected ? " selected" : ""}`;
  card.dataset.flyerFile = flyer.file;

  const preview = document.createElement("button");
  preview.className = "flyer-preview";
  preview.type = "button";
  preview.setAttribute("aria-label", `Preview ${flyer.name}, ${flyer.style}`);

  const image = document.createElement("img");
  image.src = imageUrl(flyer.file);
  image.alt = `${event.name} flyer: ${flyer.name}, ${flyer.style}`;
  image.loading = index < 4 ? "eager" : "lazy";
  image.decoding = "async";
  preview.append(image);
  preview.addEventListener("click", () => openPreview(event, flyer));

  const badge = document.createElement("span");
  badge.className = "selected-badge";
  badge.textContent = "Selected";

  const details = document.createElement("div");
  details.className = "flyer-details";

  const title = document.createElement("h3");
  title.textContent = flyer.name;
  const style = document.createElement("p");
  style.textContent = flyer.style;

  const choose = document.createElement("button");
  choose.className = "choose-flyer";
  choose.type = "button";
  choose.dataset.flyerId = flyerId;
  choose.textContent = selected ? "Selected for this event" : "Choose this flyer";
  choose.addEventListener("click", () => selectFlyer(event, flyer));

  details.append(title, style, choose);
  card.append(badge, preview, details);
  return card;
}

function openPreview(event, flyer) {
  activeFlyer = { event, flyer };
  dialogEvent.textContent = `${event.name} · ${event.date}`;
  dialogTitle.textContent = `${flyer.name} — ${flyer.style}`;
  dialogImage.src = imageUrl(flyer.file);
  dialogImage.alt = `${event.name} flyer: ${flyer.name}, ${flyer.style}`;
  dialogOriginal.href = imageUrl(flyer.file);
  dialogSelect.textContent = selections[event.id] === flyer.file ? "Selected for this event" : "Choose this flyer";
  dialog.showModal();
}

function selectFlyer(event, flyer) {
  selections[event.id] = flyer.file;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(selections));

  const section = document.querySelector(`[data-event-id="${event.id}"]`);
  section.querySelectorAll(".flyer-card").forEach((card) => {
    const selected = card.dataset.flyerFile === flyer.file;
    card.classList.toggle("selected", selected);
    card.querySelector(".choose-flyer").textContent = selected ? "Selected for this event" : "Choose this flyer";
  });

  if (dialog.open) dialogSelect.textContent = "Selected for this event";
  showToast(`${flyer.name} selected for ${event.name}.`);
}

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("visible"), 2800);
}

dialog.querySelector("[data-dialog-close]").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialogSelect.addEventListener("click", () => {
  if (activeFlyer) selectFlyer(activeFlyer.event, activeFlyer.flyer);
});

renderGallery();
