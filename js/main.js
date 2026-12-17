const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

// ---------- Footer year (re-run after language switches) ----------
function setYear() {
  document.querySelectorAll(".year").forEach((el) => {
    el.textContent = new Date().getFullYear();
  });
}

// ---------- Language (English in the HTML, Korean in js/i18n.js) ----------
const KO = window.I18N_KO || {};
const metaDesc = document.querySelector('meta[name="description"]');
const i18nEls = document.querySelectorAll("[data-i18n]");
const altEls = document.querySelectorAll("[data-i18n-alt]");
const ariaEls = document.querySelectorAll("[data-i18n-aria]");
const hrefEls = document.querySelectorAll("[data-href-ko]");
const langSwitch = document.querySelector(".lang-switch");
const langButtons = langSwitch.querySelectorAll("button[data-lang]");
const main = document.getElementById("content");
const navList = document.querySelector(".nav-links");

// English readers meet the research first; Korean readers (mostly employers)
// meet the technical work first. The DOM is reordered so reading and tab
// order match what is shown.
const SECTION_ORDER = {
  en: ["about", "research", "projects", "skills", "education", "contact"],
  ko: ["about", "projects", "skills", "research", "education", "contact"],
};

const EN = {
  "meta.title": document.title,
  "meta.description": metaDesc ? metaDesc.content : "",
};
i18nEls.forEach((el) => (EN[el.dataset.i18n] = el.innerHTML));
altEls.forEach((el) => (EN[el.dataset.i18nAlt] = el.alt));
ariaEls.forEach((el) => (EN[el.dataset.i18nAria] = el.getAttribute("aria-label")));
hrefEls.forEach((el) => (el.dataset.hrefEn = el.getAttribute("href")));

function orderSections(lang) {
  SECTION_ORDER[lang].forEach((id) => {
    main.appendChild(document.getElementById(id));
    navList.appendChild(navList.querySelector(`[data-section="${id}"]`));
  });
}

function applyLang(lang) {
  const t = (key) => (lang === "ko" ? KO[key] ?? EN[key] : EN[key]);
  root.lang = lang;
  document.title = t("meta.title");
  if (metaDesc) metaDesc.content = t("meta.description");
  i18nEls.forEach((el) => (el.innerHTML = t(el.dataset.i18n)));
  altEls.forEach((el) => (el.alt = t(el.dataset.i18nAlt)));
  ariaEls.forEach((el) => el.setAttribute("aria-label", t(el.dataset.i18nAria)));
  hrefEls.forEach((el) =>
    el.setAttribute("href", lang === "ko" ? el.dataset.hrefKo : el.dataset.hrefEn)
  );
  orderSections(lang);
  setYear();

  langSwitch.dataset.active = lang;
  langButtons.forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.lang === lang))
  );
  root.classList.remove("lang-pending");
}

let savedLang = null;
try { savedLang = localStorage.getItem("lang"); } catch (e) {}
const browserKo = (navigator.language || "").toLowerCase().startsWith("ko");
applyLang(savedLang || (browserKo ? "ko" : "en"));

langButtons.forEach((btn) =>
  btn.addEventListener("click", () => {
    const lang = btn.dataset.lang;
    if (lang === root.lang) return;
    try { localStorage.setItem("lang", lang); } catch (e) {}
    // The one authored transition: the page cross-fades between languages.
    if (document.startViewTransition && !reduceMotion.matches) {
      document.startViewTransition(() => applyLang(lang));
    } else {
      applyLang(lang);
    }
  })
);

// ---------- Theme (remembers an explicit choice, else follows the system) ----------
const themeBtn = document.querySelector(".theme-toggle");
const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

themeBtn.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

systemDark.addEventListener("change", (e) => {
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (err) {}
  if (!saved) root.dataset.theme = e.matches ? "dark" : "light";
});

// ---------- Top bar: hides on scroll down, returns on scroll up ----------
const topbar = document.querySelector(".topbar");
let lastY = window.scrollY;
let ticking = false;

function onScroll() {
  const y = window.scrollY;
  topbar.classList.toggle("is-scrolled", y > 8);
  const menuOpen = root.classList.contains("menu-open");
  const hide = y > 120 && y > lastY + 4 && !menuOpen;
  const show = y < lastY - 4 || y <= 120;
  if (hide) topbar.classList.add("is-hidden");
  else if (show) topbar.classList.remove("is-hidden");
  lastY = y;
}

window.addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      onScroll();
      ticking = false;
    });
  },
  { passive: true }
);
onScroll();

// Keyboard users tabbing into the bar always see it.
topbar.addEventListener("focusin", () => topbar.classList.remove("is-hidden"));

// ---------- Mobile menu ----------
const menuBtn = document.querySelector(".menu-toggle");
const nav = document.getElementById("site-nav");
const MENU_LABEL = { en: ["Open menu", "Close menu"], ko: ["메뉴 열기", "메뉴 닫기"] };

function setMenu(open) {
  root.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", MENU_LABEL[root.lang === "ko" ? "ko" : "en"][open ? 1 : 0]);
}

menuBtn.addEventListener("click", () =>
  setMenu(menuBtn.getAttribute("aria-expanded") !== "true")
);
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && root.classList.contains("menu-open")) {
    setMenu(false);
    menuBtn.focus();
  }
});
window.matchMedia("(min-width: 900px)").addEventListener("change", (e) => {
  if (e.matches) setMenu(false);
});

// ---------- Research tabs (WAI-ARIA tabs pattern) ----------
document.querySelectorAll(".tabs").forEach((tabs) => {
  const tabButtons = [...tabs.querySelectorAll('[role="tab"]')];

  function select(index, focus) {
    tabButtons.forEach((tab, i) => {
      const on = i === index;
      tab.setAttribute("aria-selected", String(on));
      tab.tabIndex = on ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !on;
    });
    tabs.style.setProperty("--i", index);
    if (focus) tabButtons[index].focus();
  }

  tabButtons.forEach((tab, i) => {
    tab.addEventListener("click", () => select(i, false));
    tab.addEventListener("keydown", (e) => {
      const keys = {
        ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1,
      };
      if (e.key in keys) {
        e.preventDefault();
        select((i + keys[e.key] + tabButtons.length) % tabButtons.length, true);
      } else if (e.key === "Home") {
        e.preventDefault();
        select(0, true);
      } else if (e.key === "End") {
        e.preventDefault();
        select(tabButtons.length - 1, true);
      }
    });
  });
});
