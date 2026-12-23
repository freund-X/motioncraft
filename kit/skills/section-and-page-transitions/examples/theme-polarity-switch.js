// Osmo-inspired scroll-driven light/dark theme polarity switching
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Tag bands with <section data-theme-section="dark" data-nav-color="dark">
 * CSS styles [data-page-theme="dark"] and [data-nav-theme="dark"] smoothly.
 */
export function initThemePolaritySwitch({ navOffsetPx = 64 } = {}) {
  const root = document.documentElement;
  const sections = gsap.utils.toArray("[data-theme-section]");
  if (!sections.length) return () => {};

  const applyTheme = (section) => {
    const pageTheme = section.dataset.themeSection || "light";
    const navTheme = section.dataset.navColor || pageTheme;
    root.dataset.pageTheme = pageTheme;
    root.dataset.navTheme = navTheme;
  };

  const ctx = gsap.context(() => {
    sections.forEach((section) => {
      ScrollTrigger.create({
        trigger: section,
        start: `top ${navOffsetPx}px`,
        end: `bottom ${navOffsetPx}px`,
        onEnter: () => applyTheme(section),
        onEnterBack: () => applyTheme(section),
      });
    });
  });

  // Set initial theme immediately
  applyTheme(sections[0]);

  return () => ctx.revert();
}
