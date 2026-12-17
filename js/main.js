// Footer year (re-run after language switches, which rewrite the footer)
function setYear() {
  document.querySelectorAll(".year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

// Language toggle (English is in the HTML, Korean in js/i18n.js)
const KO = window.I18N_KO || {};
const langBtn = document.querySelector(".lang-toggle");
const metaDesc = document.querySelector('meta[name="description"]');
const i18nEls = document.querySelectorAll("[data-i18n]");
const altEls = document.querySelectorAll("[data-i18n-alt]");
const EN = {
  "meta.title": document.title,
  "meta.description": metaDesc ? metaDesc.content : "",
};
i18nEls.forEach((el) => (EN[el.dataset.i18n] = el.innerHTML));
altEls.forEach((el) => (EN[el.dataset.i18nAlt] = el.alt));

function applyLang(lang) {
  const dict = lang === "ko" ? KO : EN;
  const t = (key) => dict[key] ?? EN[key];
  document.documentElement.lang = lang;
  document.title = t("meta.title");
  if (metaDesc) metaDesc.content = t("meta.description");
  i18nEls.forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
  altEls.forEach((el) => (el.alt = t(el.dataset.i18nAlt)));
  setYear();

  // The button names the language you can switch to
  const next = lang === "ko" ? "en" : "ko";
  langBtn.textContent = next === "ko" ? "한국어" : "English";
  langBtn.lang = next;
  langBtn.setAttribute(
    "aria-label",
    next === "ko" ? "한국어로 보기" : "View in English"
  );
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

let savedLang = null;
try { savedLang = localStorage.getItem("lang"); } catch (e) {}
const browserKo = (navigator.language || "").toLowerCase().startsWith("ko");
applyLang(savedLang || (browserKo ? "ko" : "en"));

langBtn.addEventListener("click", () => {
  applyLang(document.documentElement.lang === "ko" ? "en" : "ko");
});

// Theme toggle (remembers choice, falls back to system preference)
const root = document.documentElement;
const themeBtn = document.querySelector(".theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  try { localStorage.setItem("theme", theme); } catch (e) {}
}

let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(saved || (prefersDark ? "dark" : "light"));

themeBtn.addEventListener("click", () => {
  applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
});

// Mobile nav
const navToggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
});

nav.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  })
);
