"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Drop-in React / Next.js MotionProvider:
 * - Syncs Lenis to GSAP's ticker (zero double-RAF jitter)
 * - Emits data-scrolling-started & data-scrolling-direction on <html>
 * - Respects prefers-reduced-motion and cleans up cleanly under StrictMode
 */
export function MotionProvider({
  children,
  lerp = 0.1,
}: {
  children: React.ReactNode;
  lerp?: number;
}) {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    root.dataset.scrollingStarted = "false";
    root.dataset.scrollingDirection = "down";

    if (reduced) return;

    const lenis = new Lenis({ lerp, smoothWheel: true, autoRaf: false });
    lenis.on("scroll", ({ scroll, direction }) => {
      ScrollTrigger.update();
      root.dataset.scrollingStarted = scroll > 24 ? "true" : "false";
      if (direction === 1) root.dataset.scrollingDirection = "down";
      else if (direction === -1) root.dataset.scrollingDirection = "up";
    });

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    document.fonts?.ready.then(() => ScrollTrigger.refresh());

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [lerp]);

  return <div ref={scopeRef}>{children}</div>;
}
