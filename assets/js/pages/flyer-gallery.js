const FLYER_ROOT = "../../assets/flyers/gallary-webp/";
const STORAGE_KEY = "rhtcc-admin-flyer-selections";

const flyerCategories = [
  {
    id: "recurring",
    name: "Recurring & On Request",
    description: "Weekly programs and services available by arrangement.",
  },
  {
    id: "dated",
    name: "Dated Events",
    description: "Flyers for programs scheduled on a specific date.",
  },
];

const flyerGroups = [
  {
    id: "rudrak-abhishekam-every-monday",
    category: "recurring",
    name: "Rudrak Abhishekam",
    schedule: "Every Monday",
    flyers: [
      { file: "every-monday-rudrak-abhishekam-evening-aarti-hero-top.webp", name: "Evening Aarti", style: "Hero top layout" },
      { file: "every-monday-rudrak-abhishekam-kumkum-marigold-hero-left.webp", name: "Kumkum Marigold", style: "Hero left layout" },
      { file: "every-monday-rudrak-abhishekam-lotus-rose-balanced.webp", name: "Lotus Rose", style: "Balanced layout" },
      { file: "every-monday-rudrak-abhishekam-peacock-jewel-centered.webp", name: "Peacock Jewel", style: "Centered layout" },
      { file: "every-monday-rudrak-abhishekam-saffron-sunrise-hero-top.webp", name: "Saffron Sunrise", style: "Hero top layout" },
      { file: "every-monday-rudrak-abhishekam-sandalwood-schedule-first.webp", name: "Sandalwood", style: "Schedule first layout" },
    ],
  },
  {
    id: "shri-sundarkand-path-every-tuesday",
    category: "recurring",
    name: "Shri Sundarkand Path",
    schedule: "Every Tuesday",
    flyers: [
      { file: "every-tuesday-shri-sundarkand-path-kumkum-marigold-hero-left.webp", name: "Kumkum Marigold", style: "Hero left layout" },
      { file: "every-tuesday-shri-sundarkand-path-lotus-rose-balanced.webp", name: "Lotus Rose", style: "Balanced layout" },
      { file: "every-tuesday-shri-sundarkand-path-peacock-jewel-schedule-first.webp", name: "Peacock Jewel", style: "Schedule first layout" },
      { file: "every-tuesday-shri-sundarkand-path-saffron-sunrise-centered.webp", name: "Saffron Sunrise", style: "Centered layout" },
      { file: "every-tuesday-shri-sundarkand-path-sandalwood-schedule-first.webp", name: "Sandalwood", style: "Schedule first layout" },
      { file: "every-tuesday-shri-sundarkand-path-temple-jade-hero-top.webp", name: "Temple Jade", style: "Hero top layout" },
    ],
  },
  {
    id: "satnarayan-katha-upon-request",
    category: "recurring",
    name: "Satnarayan Katha",
    schedule: "Available upon request",
    flyers: [
      { file: "upon-request-satnarayan-katha-evening-aarti-schedule-first.webp", name: "Evening Aarti", style: "Schedule first layout" },
      { file: "upon-request-satnarayan-katha-kumkum-marigold-hero-top.webp", name: "Kumkum Marigold", style: "Hero top layout" },
      { file: "upon-request-satnarayan-katha-peacock-jewel-hero-left.webp", name: "Peacock Jewel", style: "Hero left layout" },
      { file: "upon-request-satnarayan-katha-saffron-sunrise-centered.webp", name: "Saffron Sunrise", style: "Centered layout" },
      { file: "upon-request-satnarayan-katha-sandalwood-balanced.webp", name: "Sandalwood", style: "Balanced layout" },
      { file: "upon-request-satnarayan-katha-temple-jade-centered.webp", name: "Temple Jade", style: "Centered layout" },
    ],
  },
  {
    id: "ganpati-visarjan-2026-09-25",
    category: "dated",
    name: "Ganpati Visarjan",
    schedule: "Friday, September 25, 2026",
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
    category: "dated",
    name: "Sat-Narayan Katha",
    schedule: "Saturday, September 26, 2026",
    flyers: [
      { file: "2026-09-26-sat-narayan-katha-kumkum-marigold-hero-left.webp", name: "Kumkum Marigold", style: "Hero left layout" },
      { file: "2026-09-26-sat-narayan-katha-maroon-gold-hero-top.webp", name: "Temple Maroon", style: "Hero top layout" },
      { file: "2026-09-26-sat-narayan-katha-maroon-gold-hero-top (1).webp", name: "Temple Maroon", style: "Hero top layout · alternate copy" },
      { file: "2026-09-26-sat-narayan-katha-sandalwood-hero-left.webp", name: "Sandalwood", style: "Hero left layout" },
    ],
  },
  {
    id: "sundarkand-path-2026-09-26",
    category: "dated",
    name: "Sundarkand Path",
    schedule: "Saturday, September 26, 2026",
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
    category: "dated",
    name: "Shraddha Pitru Paksha",
    schedule: "Saturday, September 26, 2026",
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
    category: "dated",
    name: "Shri Chaitra Navratri Mahotsav",
    schedule: "Sunday, October 11, 2026",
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
    category: "dated",
    name: "Vijayadashami (Dussehra)",
    schedule: "Tuesday, October 20, 2026",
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
    category: "dated",
    name: "Karwa Chauth Vrat & Samuhik Puja",
    schedule: "Thursday, October 29, 2026",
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
  const flyerCount = flyerGroups.reduce((total, group) => total + group.flyers.length, 0);
  document.querySelector("[data-group-count]").textContent = flyerGroups.length;
  document.querySelector("[data-flyer-count]").textContent = flyerCount;

  navigation.replaceChildren(...flyerGroups.map((group) => {
    const link = document.createElement("a");
    link.href = `#${group.id}`;
    link.textContent = group.name;
    return link;
  }));

  gallery.replaceChildren(...flyerCategories.map(renderCategory));
}

function renderCategory(category) {
  const section = document.createElement("section");
  section.className = "flyer-category";
  section.setAttribute("aria-labelledby", `category-${category.id}`);

  const heading = document.createElement("div");
  heading.className = "category-heading";
  heading.innerHTML = `
    <h2 id="category-${category.id}">${category.name}</h2>
    <p>${category.description}</p>
  `;

  const groups = flyerGroups.filter((group) => group.category === category.id);
  section.append(heading, ...groups.map(renderGroup));
  return section;
}

function renderGroup(group) {
  const section = document.createElement("section");
  section.className = "flyer-event";
  section.id = group.id;
  section.dataset.groupId = group.id;

  const heading = document.createElement("div");
  heading.className = "event-heading";
  heading.innerHTML = `
    <div>
      <span class="event-date">${group.schedule}</span>
      <h3>${group.name}</h3>
    </div>
    <span class="event-count">${group.flyers.length} ${group.flyers.length === 1 ? "flyer" : "flyers"}</span>
  `;

  const row = document.createElement("div");
  row.className = "flyer-row";
  row.replaceChildren(...group.flyers.map((flyer, index) => renderFlyer(group, flyer, index)));
  section.append(heading, row);
  return section;
}

function renderFlyer(group, flyer, index) {
  const card = document.createElement("article");
  const flyerId = `${group.id}:${flyer.file}`;
  const selected = selections[group.id] === flyer.file;
  card.className = `flyer-card${selected ? " selected" : ""}`;
  card.dataset.flyerFile = flyer.file;

  const preview = document.createElement("button");
  preview.className = "flyer-preview";
  preview.type = "button";
  preview.setAttribute("aria-label", `Preview ${flyer.name}, ${flyer.style}`);

  const image = document.createElement("img");
  image.src = imageUrl(flyer.file);
  image.alt = `${group.name} flyer: ${flyer.name}, ${flyer.style}`;
  image.loading = index < 4 ? "eager" : "lazy";
  image.decoding = "async";
  preview.append(image);
  preview.addEventListener("click", () => openPreview(group, flyer));

  const badge = document.createElement("span");
  badge.className = "selected-badge";
  badge.textContent = "Selected";

  const details = document.createElement("div");
  details.className = "flyer-details";

  const title = document.createElement("h4");
  title.textContent = flyer.name;
  const style = document.createElement("p");
  style.textContent = flyer.style;

  const choose = document.createElement("button");
  choose.className = "choose-flyer";
  choose.type = "button";
  choose.dataset.flyerId = flyerId;
  choose.textContent = selected ? "Selected for this group" : "Choose this flyer";
  choose.addEventListener("click", () => selectFlyer(group, flyer));

  details.append(title, style, choose);
  card.append(badge, preview, details);
  return card;
}

function openPreview(group, flyer) {
  activeFlyer = { group, flyer };
  dialogEvent.textContent = `${group.name} · ${group.schedule}`;
  dialogTitle.textContent = `${flyer.name} — ${flyer.style}`;
  dialogImage.src = imageUrl(flyer.file);
  dialogImage.alt = `${group.name} flyer: ${flyer.name}, ${flyer.style}`;
  dialogOriginal.href = imageUrl(flyer.file);
  dialogSelect.textContent = selections[group.id] === flyer.file ? "Selected for this group" : "Choose this flyer";
  dialog.showModal();
}

function selectFlyer(group, flyer) {
  selections[group.id] = flyer.file;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(selections));

  const section = document.querySelector(`[data-group-id="${group.id}"]`);
  section.querySelectorAll(".flyer-card").forEach((card) => {
    const selected = card.dataset.flyerFile === flyer.file;
    card.classList.toggle("selected", selected);
    card.querySelector(".choose-flyer").textContent = selected ? "Selected for this group" : "Choose this flyer";
  });

  if (dialog.open) dialogSelect.textContent = "Selected for this group";
  showToast(`${flyer.name} selected for ${group.name}.`);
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
  if (activeFlyer) selectFlyer(activeFlyer.group, activeFlyer.flyer);
});

renderGallery();
