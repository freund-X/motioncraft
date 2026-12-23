"use client";

import { useEffect, useRef, useState } from "react";
import Core, { damp } from "smooothy";
import gsap from "gsap";

export function useSmooothySlider(options: Record<string, unknown> = {}) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const sliderRef = useRef<Core | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return;

    const parallaxEls = [...wrapper.querySelectorAll<HTMLElement>("[data-p]")];
    let lerpedSpeed = 0;

    const slider = new Core(wrapper, {
      infinite: true,
      snap: true,
      lerpFactor: 0.28,
      onSlideChange: (current: number) => setActiveSlide(current),
      onUpdate: ({ speed, deltaTime, parallaxValues }: {
        speed: number;
        deltaTime: number;
        parallaxValues: number[];
      }) => {
        lerpedSpeed = damp(lerpedSpeed, speed, 5, deltaTime);
        parallaxEls.forEach((el, i) => {
          const offset = (parallaxValues[i] ?? 0) * 12 + lerpedSpeed * 10;
          el.style.transform = `translate3d(${offset}%, 0, 0) scale(1.12)`;
        });
      },
      ...options,
    });

    sliderRef.current = slider;
    const tick = () => slider.update();
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
      slider.destroy();
      sliderRef.current = null;
    };
  }, []);

  return {
    wrapperRef,
    activeSlide,
    goToNext: () => sliderRef.current?.goToNext(),
    goToPrev: () => sliderRef.current?.goToPrev(),
    goToIndex: (i: number) => sliderRef.current?.goToIndex(i),
  };
}
