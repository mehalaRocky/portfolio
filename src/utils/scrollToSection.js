// Synced with --navbar-height in globals.css
// pill height (72px) + top padding (16px pt-4) + 6px buffer = 94px
const NAVBAR_HEIGHT = 94;

const scrollToSection = (id) => {
  const section = document.getElementById(id);
  if (!section) return;

  const top =
    section.getBoundingClientRect().top +
    window.scrollY -
    NAVBAR_HEIGHT;

  // globals.css sets `html { scroll-behavior: smooth }`.
  // Using window.scrollTo with behavior:'smooth' on top of CSS smooth-scroll
  // causes double-smoothing jank in Chrome/Safari. Temporarily disable the
  // CSS scroll-behavior, let the JS smooth-scroll run, then restore it.
  const html = document.documentElement;
  html.style.scrollBehavior = 'auto';

  window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });

  // Restore after the browser has queued the scroll
  requestAnimationFrame(() => {
    html.style.scrollBehavior = '';
  });
};

export default scrollToSection;
