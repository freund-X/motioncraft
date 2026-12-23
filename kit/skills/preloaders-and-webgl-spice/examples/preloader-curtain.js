// Purposeful preloader curtain synced with real font readiness + hero entrance overlap
import gsap from "gsap";

export async function runPreloaderHandoff({
  curtainSelector = "[data-preloader]",
  heroRevealSelector = "[data-load-reveal]",
  maxWaitMs = 1400,
  skipIfVisited = true,
} = {}) {
  const curtain = document.querySelector(curtainSelector);
  const heroItems = gsap.utils.toArray(heroRevealSelector);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const visited = skipIfVisited && sessionStorage.getItem("site_preloader_seen") === "1";

  if (!curtain || reduced || visited) {
    curtain?.remove();
    gsap.set(heroItems, { opacity: 1, y: 0 });
    return;
  }

  // Wait for fonts (or cap at maxWaitMs so users are never stuck)
  await Promise.race([
    document.fonts?.ready ?? Promise.resolve(),
    new Promise((resolve) => setTimeout(resolve, maxWaitMs)),
  ]);

  sessionStorage.setItem("site_preloader_seen", "1");

  const tl = gsap.timeline({ onComplete: () => curtain.remove() });
  tl.to(curtain, {
    clipPath: "inset(0% 0% 100% 0%)",
    duration: 0.78,
    ease: "expo.inOut",
  }).from(
    heroItems,
    {
      y: 36,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: "power3.out",
      clearProps: "transform",
    },
    "-=0.38"
  );

  return tl;
}
