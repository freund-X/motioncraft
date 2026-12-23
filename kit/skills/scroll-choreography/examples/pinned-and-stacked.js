// Pinned multi-step stage, stacked overlapping cards, and responsive horizontal track
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initScrollChoreography(root = document) {
  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const ctx = gsap.context(() => {
      // 1. Stacked overlapping cards: stay 100% opaque (zero bleed-through) and dim via ::after scrim (--dim-opacity)
      const stackCards = gsap.utils.toArray("[data-motion-stack-card]");
      stackCards.forEach((card, i) => {
        const nextCard = stackCards[i + 1];
        if (!nextCard) return;
        gsap.to(card, {
          scale: 0.94,
          yPercent: -3,
          "--dim-opacity": 0.48,
          ease: "none",
          scrollTrigger: {
            trigger: nextCard,
            start: "top 85%",
            end: "top 15%",
            scrub: 0.6,
          },
        });
      });

      // 2. Scroll-drawn SVG paths
      gsap.utils.toArray("[data-motion-draw] path").forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: { trigger: path, start: "top 82%", once: true },
        });
      });
    }, root);

    return () => ctx.revert();
  });

  // 3. Desktop-only horizontal showcase driven by vertical scroll
  mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-motion-horizontal]").forEach((section) => {
        const track = section.querySelector("[data-motion-horizontal-track]");
        if (!track) return;

        const getDistance = () => -(track.scrollWidth - section.clientWidth);

        gsap.to(track, {
          x: getDistance,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 0.9,
            end: () => `+=${Math.max(track.scrollWidth - section.clientWidth, 1)}`,
            invalidateOnRefresh: true,
          },
        });
      });
    }, root);

    return () => ctx.revert();
  });

  return () => mm.revert();
}
