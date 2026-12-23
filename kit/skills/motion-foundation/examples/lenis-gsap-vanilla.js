// Vanilla JS / Astro / Static HTML: Lenis + GSAP 3.13+ single-ticker sync + scroll telemetry
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export function initMotionFoundation({ lerp = 0.1 } = {}) {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const root = document.documentElement;
  root.dataset.scrollingStarted = "false";
  root.dataset.scrollingDirection = "down";

  if (prefersReduced) {
    const onNativeScroll = () => {
      root.dataset.scrollingStarted = window.scrollY > 24 ? "true" : "false";
    };
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    return {
      lenis: null,
      destroy: () => window.removeEventListener("scroll", onNativeScroll),
    };
  }

  const lenis = new Lenis({
    lerp,
    smoothWheel: true,
    autoRaf: false,
  });

  lenis.on("scroll", ({ scroll, direction }) => {
    ScrollTrigger.update();
    root.dataset.scrollingStarted = scroll > 24 ? "true" : "false";
    if (direction === 1) root.dataset.scrollingDirection = "down";
    else if (direction === -1) root.dataset.scrollingDirection = "up";
  });

  const raf = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  document.fonts?.ready.then(() => ScrollTrigger.refresh());

  return {
    lenis,
    destroy() {
      gsap.ticker.remove(raf);
      lenis.destroy();
    },
  };
}
