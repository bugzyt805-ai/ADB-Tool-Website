const THEME_KEY = "adb_tool_site_theme";
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const themeLabel = document.getElementById("theme-label");

function applyTheme(theme, animateIcon = false) {
  const isDark = theme === "dark";
  root.setAttribute("data-theme", theme);
  themeToggle.setAttribute("aria-checked", String(isDark));
  themeIcon.textContent = isDark ? "🌙" : "☀️";
  themeLabel.textContent = isDark ? "Dark" : "Light";

  if (animateIcon) {
    themeIcon.style.animation = "none";
    void themeIcon.offsetWidth;
    themeIcon.style.animation = "";
  }

  localStorage.setItem(THEME_KEY, theme);
}

function getInitialTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === "light" || saved === "dark") {
    return saved;
  }
  return window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark";
}

applyTheme(getInitialTheme(), false);

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark", true);
});

const tabs = document.querySelectorAll(".tab");
const previewImg = document.getElementById("preview-image");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    previewImg.classList.remove("is-swapping");
    void previewImg.offsetWidth;
    previewImg.src = tab.dataset.img;
    previewImg.alt = tab.dataset.alt;
    previewImg.classList.add("is-swapping");
  });
});