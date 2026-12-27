const root = document.documentElement;
const themeToggle = document.querySelector("#theme-toggle");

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

themeToggle.addEventListener("click", () => {
  applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
});

initialiseTheme();

const mediaInput = document.querySelector("#update-media");
const mediaFileName = document.querySelector("#media-file-name");

mediaInput?.addEventListener("change", () => {
  const selectedFile = mediaInput.files?.[0];
  mediaFileName.textContent = selectedFile ? selectedFile.name : "No file selected";
});

const announcementForm = document.querySelector("#announcement-form");
const formNotification = document.querySelector("#form-notification");
let notificationTimer;

announcementForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!announcementForm.reportValidity()) return;

  const title = announcementForm.elements.title.value.trim();
  const uploaderName = announcementForm.elements.uploaderName.value.trim();
  const notificationMessage = formNotification.querySelector(".form-notification__message");

  notificationMessage.innerHTML = `"${title}" was submitted by ${uploaderName}.`;
  formNotification.classList.add("is-visible");
  window.clearTimeout(notificationTimer);
  notificationTimer = window.setTimeout(() => {
    formNotification.classList.remove("is-visible");
  }, 3600);
});
