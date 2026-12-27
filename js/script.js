/* KIUT campus updates — top bar interactions only. */

const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");
const periodLabel = document.querySelector("#period-label");
const previousPeriodButton = document.querySelector("#period-previous");
const nextPeriodButton = document.querySelector("#period-next");
const siteHeader = document.querySelector(".site-header");

const periods = ["Today", "Yesterday", "This week", "This month"];
let activePeriodIndex = 0;

const moonIcon = '<svg class="theme-toggle__icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/></svg>';
const sunIcon = '<svg class="theme-toggle__icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>';

function applyTheme(theme) {
  root.dataset.theme = theme;

  const isDark = theme === "dark";
  themeToggle.innerHTML = isDark ? sunIcon : moonIcon;
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme"
  );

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
  activePeriodIndex =
    (activePeriodIndex + direction + periods.length) % periods.length;
  periodLabel.textContent = periods[activePeriodIndex];
}

themeToggle.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

previousPeriodButton.addEventListener("click", () => changePeriod(-1));
nextPeriodButton.addEventListener("click", () => changePeriod(1));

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

updateHeaderOnScroll();
initialiseTheme();
