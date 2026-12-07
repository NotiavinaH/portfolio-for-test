const menu = document.querySelector(".menu-links");
const icon = document.querySelector(".hamburger-icon");

function toggleMenu(forceClose = false) {
  const isOpen = forceClose ? false : !menu.classList.contains("open");

  menu.classList.toggle("open", isOpen);
  icon.classList.toggle("open", isOpen);
  icon.setAttribute("aria-expanded", String(isOpen));
  icon.setAttribute(
    "aria-label",
    isOpen ? "Close navigation menu" : "Open navigation menu"
  );
}

icon?.addEventListener("click", () => toggleMenu());

menu?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => toggleMenu(true));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    toggleMenu(true);
    icon?.focus();
  }
});

document.addEventListener("click", (event) => {
  if (
    menu?.classList.contains("open") &&
    !event.target.closest(".hamburger-menu")
  ) {
    toggleMenu(true);
  }
});

const currentYear = document.querySelector("#current-year");
if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const themeToggles = document.querySelectorAll(".theme-toggle");
const storedTheme = localStorage.getItem("portfolio-theme");
const preferredTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
  ? "dark"
  : "light";
const initialTheme = storedTheme || preferredTheme;

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggles.forEach((toggle) => {
    const isDark = theme === "dark";
    toggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light theme" : "Switch to dark theme"
    );
    const icon = toggle.querySelector(".theme-toggle__icon");
    if (icon) icon.textContent = isDark ? "☀" : "☾";
  });
}

applyTheme(initialTheme);

themeToggles.forEach((toggle) => {
  toggle.addEventListener("click", () => {
    const nextTheme =
      document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("portfolio-theme", nextTheme);
  });
});

const revealTargets = document.querySelectorAll(
  "#profile .section__pic-container, #profile .section__text, " +
    ".title, .details-container, article, .project-img, " +
    ".contact-info-upper-container, footer nav"
);

revealTargets.forEach((target) => target.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach((target) => revealObserver.observe(target));
} else {
  revealTargets.forEach((target) => target.classList.add("is-visible"));
}

const scrollProgress = document.querySelector("#scroll-progress");

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
  scrollProgress?.style.setProperty("--scroll-progress", `${progress}%`);
}

window.addEventListener("scroll", updateScrollProgress, { passive: true });
updateScrollProgress();

const sectionLinks = document.querySelectorAll(
  "#desktop-nav .nav-links a, #hamburger-nav .menu-links a"
);
const sections = [...document.querySelectorAll("section[id]")];

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (!visible) return;

      sectionLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${visible.target.id}`
        );
      });
    },
    { rootMargin: "-25% 0px -55%", threshold: [0.1, 0.4] }
  );

  sections.forEach((section) => sectionObserver.observe(section));
}
