/* KIUT campus updates — header controls and data-driven media layout. */

const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const periodLabel = document.querySelector("#period-label");
const previousPeriodButton = document.querySelector("#period-previous");
const nextPeriodButton = document.querySelector("#period-next");
const siteHeader = document.querySelector(".site-header");
const featuredSlot = document.querySelector("#media-featured");
const sideSlot = document.querySelector("#media-side");
const mediaGrid = document.querySelector("#media-grid");
const extraMediaGrid = document.querySelector("#media-grid-extra");
const showMoreButton = document.querySelector("#media-show-more");

const periods = ["Today", "Yesterday", "This week", "This month", "This year"];
let activePeriodIndex = 0;

/*
 * Homepage demo media.
 * Keep media paths relative to index.html and preserve the original files.
 * Record shape: { id, mediaUrl, mediaType, hashtags, uploaderName, uploadAt }.
 */
const mediaItems = [
  {
    id: "update-001",
    mediaUrl: "images/general/AWS.jpeg",
    mediaType: "image",
    hashtags: ["AWS", "Tech", "ICT"],
    uploaderName: "Leah Mollel",
    uploadAt: "2026-12-28T15:00:00"
  },
  {
    id: "update-002",
    mediaUrl: "images/general/chapel.webp",
    mediaType: "image",
    hashtags: ["Chapel", "KIUT"],
    uploaderName: "Imani",
    uploadAt: "2026-12-27T14:00:00"
  },
  {
    id: "update-003",
    mediaUrl: "images/general/cyberDec.jpeg",
    mediaType: "image",
    hashtags: ["Cyber", "DigitalClub", "Tech"],
    uploaderName: "Moses",
    uploadAt: "2026-12-07T13:00:00"
  },
  {
    id: "update-004",
    mediaUrl: "images/general/entrepre.jpeg",
    mediaType: "image",
    hashtags: ["Entrepreneurship", "Innovation", "Students"],
    uploaderName: "Lamine Yamal",
    uploadAt: "2026-5-27T12:00:00"
  },
  {
    id: "update-005",
    mediaUrl: "images/general/kiutgradu.jpeg",
    mediaType: "image",
    hashtags: ["Graduation", "KIUT"],
    uploaderName: "KIUT",
    uploadAt: "2026-11-27T11:00:00"
  },
  {
    id: "update-006",
    mediaUrl: "images/general/law.jpeg",
    mediaType: "image",
    hashtags: ["Law", "Students", "KIUT"],
    uploaderName: "Sebastian Ally",
    uploadAt: "2026-2-27T10:00:00"
  },
  {
    id: "update-007",
    mediaUrl: "images/general/leadership.webp",
    mediaType: "image",
    hashtags: ["Leadership", "CampusLife", "KIUT"],
    uploaderName: "Isaya Benson",
    uploadAt: "2026-7-2T09:00:00"
  },
  {
    id: "update-008",
    mediaUrl: "images/general/tafesXMAS.jpeg",
    mediaType: "image",
    hashtags: ["TAFES", "Christmas", "CampusLife"],
    uploaderName: "Rodgers",
    uploadAt: "2026-12-25T08:00:00"
  },
  {
    id: "update-009",
    mediaUrl: "images/general/tamsaafya.jpeg",
    mediaType: "image",
    hashtags: ["TAMSA", "Health", "CampusLife"],
    uploaderName: "Dr Brian",
    uploadAt: "2026-4-27T07:00:00"
  },
  {
    id: "update-010",
    mediaUrl: "images/general/cat1.jpeg",
    mediaType: "image",
    hashtags: ["Exams", "Humanities", "KIUT"],
    uploaderName: "Prof Allex",
    uploadAt: "2026-12-1T07:00:00"
  }
];

const moonIcon = '<svg class="theme-toggle__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/></svg>';
const sunIcon = '<svg class="theme-toggle__icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>';

function applyTheme(theme) {
  root.dataset.theme = theme;
  const isDark = theme === "dark";
  themeToggle.innerHTML = isDark ? sunIcon : moonIcon;
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");

  try {
    localStorage.setItem("kiut-campus-theme", theme);
  } catch {
    // Theme switching remains available if browser storage is disabled.
  }
}

function initialiseTheme() {
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("kiut-campus-theme");
  } catch {
    // Fall back to the light theme.
  }
  applyTheme(savedTheme === "dark" ? "dark" : "light");
}

function changePeriod(direction) {
  activePeriodIndex = (activePeriodIndex + direction + periods.length) % periods.length;
  periodLabel.textContent = periods[activePeriodIndex];
  renderMedia(getMediaForActivePeriod());
}

function parseLocalDate(value) {
  if (typeof value !== "string") return null;

  const match = value.match(/^(\d{4})-(\d{1,2})-(\d{1,2})(?:T(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);
  if (!match) return null;

  const [, year, month, day, hour = "0", minute = "0", second = "0"] = match;
  const date = new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hour),
    Number(minute),
    Number(second)
  );

  return Number.isNaN(date.getTime()) ? null : date;
}

function getPeriodBounds(period, now = new Date()) {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const end = new Date(start);
  end.setDate(end.getDate() + 1);

  if (period === "Yesterday") {
    start.setDate(start.getDate() - 1);
    end.setDate(end.getDate() - 1);
  } else if (period === "This week") {
    const daysSinceMonday = (start.getDay() + 6) % 7;
    start.setDate(start.getDate() - daysSinceMonday);
    end.setTime(start.getTime());
    end.setDate(end.getDate() + 7);
  } else if (period === "This month") {
    start.setDate(1);
    end.setFullYear(start.getFullYear(), start.getMonth() + 1, 1);
  } else if (period === "This year") {
    start.setMonth(0, 1);
    end.setFullYear(start.getFullYear() + 1, 0, 1);
  }

  return { start, end };
}

function getMediaForActivePeriod() {
  const period = periods[activePeriodIndex];
  const { start, end } = getPeriodBounds(period);

  return mediaItems.filter((item) => {
    const uploadAt = parseLocalDate(item.uploadAt);
    return uploadAt && uploadAt >= start && uploadAt < end;
  });
}

function createMediaItem(item, variant = "") {
  const article = document.createElement("article");
  article.className = `media-item ${variant}`.trim();
  article.dataset.mediaId = item.id;

  const visual = document.createElement("div");
  visual.className = "media-item__visual";

  if (item.mediaUrl) {
    const media = document.createElement(item.mediaType === "video" ? "video" : "img");
    media.src = item.mediaUrl;
    if (media instanceof HTMLImageElement) {
      media.alt = item.altText || "Campus update media";
      media.loading = "lazy";
    } else {
      media.controls = true;
      media.preload = "metadata";
    }
    visual.append(media);
  }

  const tags = document.createElement("div");
  tags.className = "media-item__tags";
  tags.setAttribute("aria-label", "Hashtags");
  (item.hashtags || []).forEach((tag) => {
    const hashtag = document.createElement("span");
    hashtag.className = "media-item__tag";
    hashtag.textContent = tag.startsWith("#") ? tag : `#${tag}`;
    tags.append(hashtag);
  });

  const uploader = document.createElement("div");
  uploader.className = "media-item__uploader";

  const avatar = document.createElement("span");
  avatar.className = "media-item__avatar";
  avatar.setAttribute("aria-hidden", "true");
  avatar.textContent = (item.uploaderName || "?").trim().charAt(0) || "?";

  const name = document.createElement("span");
  name.className = "media-item__name";
  name.textContent = item.uploaderName || "Unknown uploader";

  uploader.append(avatar, name);
  article.append(visual, tags, uploader);
  return article;
}

function renderMedia(items) {
  const orderedItems = [...items].sort(
    (a, b) => (parseLocalDate(b.uploadAt)?.getTime() || 0) -
      (parseLocalDate(a.uploadAt)?.getTime() || 0)
  );

  featuredSlot.replaceChildren();
  sideSlot.replaceChildren();
  mediaGrid.replaceChildren();
  extraMediaGrid.replaceChildren();

  if (orderedItems[0]) {
    featuredSlot.append(createMediaItem(orderedItems[0], "media-item--featured"));
  } else {
    const emptyState = document.createElement("p");
    emptyState.className = "media-empty-state";
    emptyState.textContent = `No updates found for ${periods[activePeriodIndex].toLowerCase()}.`;
    featuredSlot.append(emptyState);
  }

  orderedItems.slice(1, 3).forEach((item) => sideSlot.append(createMediaItem(item)));
  orderedItems.slice(3, 9).forEach((item) => mediaGrid.append(createMediaItem(item)));
  orderedItems.slice(9, 15).forEach((item) => extraMediaGrid.append(createMediaItem(item)));

  const hasMore = orderedItems.length > 9;
  showMoreButton.hidden = !hasMore;
  extraMediaGrid.hidden = true;
  showMoreButton.setAttribute("aria-expanded", "false");
  showMoreButton.innerHTML = 'Show more <span aria-hidden="true">→</span>';
}

themeToggle.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

previousPeriodButton.addEventListener("click", () => changePeriod(-1));
nextPeriodButton.addEventListener("click", () => changePeriod(1));

showMoreButton.addEventListener("click", () => {
  const expanded = showMoreButton.getAttribute("aria-expanded") === "true";
  extraMediaGrid.hidden = expanded;
  showMoreButton.setAttribute("aria-expanded", String(!expanded));
  showMoreButton.innerHTML = expanded
    ? 'Show more <span aria-hidden="true">→</span>'
    : 'Show less <span aria-hidden="true">↑</span>';
});

let scrollTicking = false;

function updateHeaderOnScroll() {
  siteHeader.classList.toggle("is-compact", window.scrollY > 48);
  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    window.requestAnimationFrame(updateHeaderOnScroll);
    scrollTicking = true;
  }
}, { passive: true });

renderMedia(getMediaForActivePeriod());
updateHeaderOnScroll();
initialiseTheme();
