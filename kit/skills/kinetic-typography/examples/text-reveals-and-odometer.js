// Kinetic typography recipes: GSAP 3.13+ SplitText line mask, block sweep, odometer, scramble
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(ScrollTrigger, SplitText);

// 1. Accessible SplitText overflow line mask (waits for webfonts)
export async function initLineMaskReveals(selector = "[data-motion-lines]") {
  await document.fonts?.ready;
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const splits = [];
    gsap.utils.toArray(selector).forEach((el) => {
      const split = SplitText.create(el, {
        type: "lines",
        mask: "lines",
        autoSplit: true,
        onSplit(self) {
          return gsap.from(self.lines, {
            yPercent: 110,
            duration: 0.85,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 86%", once: true },
          });
        },
      });
      splits.push(split);
    });
    return () => splits.forEach((s) => s.revert());
  });

  return () => mm.revert();
}

// 2. Annnimate-style rectangular block-mask sweep
export function playBlockMaskReveal(wrapperEl, { delay = 0 } = {}) {
  const text = wrapperEl.querySelector("[data-block-text]");
  const mask = wrapperEl.querySelector("[data-block-mask]");
  if (!text || !mask) return;

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    gsap.set(text, { opacity: 1 });
    gsap.set(mask, { scaleX: 0 });
    return;
  }

  return gsap
    .timeline({ delay })
    .set(text, { opacity: 0 })
    .set(mask, { scaleX: 0, transformOrigin: "left center" })
    .to(mask, { scaleX: 1, duration: 0.36, ease: "power3.inOut" })
    .set(text, { opacity: 1 })
    .set(mask, { transformOrigin: "right center" })
    .to(mask, { scaleX: 0, duration: 0.36, ease: "power3.out" });
}

// 3. Rolling 0-9 vertical odometer counter
export function setOdometerValue(containerEl, nextValue) {
  const digits = String(nextValue).split("");
  const strips = containerEl.querySelectorAll("[data-odometer-strip]");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  strips.forEach((strip, idx) => {
    const digit = Number(digits[idx] ?? 0);
    gsap.to(strip, {
      yPercent: -digit * 10,
      duration: reduced ? 0 : 0.6,
      delay: reduced ? 0 : idx * 0.04,
      ease: "expo.out",
      overwrite: true,
    });
  });
}

// 4. Smooothy-style character scramble transition
const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
export function scrambleText(el, targetText, durationMs = 380) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.textContent = targetText;
    return () => {};
  }
  const start = performance.now();
  let rafId = 0;

  const step = (now) => {
    const progress = Math.min((now - start) / durationMs, 1);
    const locked = Math.floor(progress * targetText.length);
    let out = "";
    for (let i = 0; i < targetText.length; i++) {
      const ch = targetText[i];
      if (i < locked || ch === " ") out += ch;
      else out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    }
    el.textContent = out;
    if (progress < 1) rafId = requestAnimationFrame(step);
  };

  rafId = requestAnimationFrame(step);
  return () => cancelAnimationFrame(rafId);
}
