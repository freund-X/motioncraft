// Context-aware [data-cursor-zone] bubble + magnetic buttons (auto-disabled on touch)
import gsap from "gsap";

export function initPointerMicroInteractions(root = document) {
  const finePointer = window.matchMedia(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)"
  );
  if (!finePointer.matches) return () => {};

  const cleanups = [];

  // 1. Single gsap.quickTo context-aware cursor bubble
  // IMPORTANT: Never use overwrite: true on scale/opacity tweens or it will kill quickTo x/y!
  const cursor = root.querySelector("[data-cursor-bubble]");
  if (cursor) {
    const labelEl = cursor.querySelector("[data-cursor-label]");
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.14, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.14, ease: "power3.out" });
    let isVisible = false;

    gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });

    const onMove = (e) => {
      if (!isVisible) return;
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const onOver = (e) => {
      const zone = e.target.closest("[data-cursor-zone]");
      if (!zone) return;
      if (labelEl) labelEl.textContent = zone.dataset.cursorZone;
      if (!isVisible) {
        gsap.set(cursor, { x: e.clientX, y: e.clientY });
        xTo(e.clientX, e.clientX);
        yTo(e.clientY, e.clientY);
        isVisible = true;
      }
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", overwrite: "auto" });
    };
    const onOut = (e) => {
      const zone = e.target.closest("[data-cursor-zone]");
      if (!zone || zone.contains(e.relatedTarget)) return;
      isVisible = false;
      gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.16, ease: "power2.in", overwrite: "auto" });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointerout", onOut);
    cleanups.push(() => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerout", onOut);
    });
  }

  // 2. Magnetic pull buttons ([data-magnetic="0.3"])
  root.querySelectorAll("[data-magnetic]").forEach((btn) => {
    const strength = parseFloat(btn.dataset.magnetic) || 0.28;
    const inner = btn.querySelector("[data-magnetic-inner]");

    const onMove = (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
      gsap.to(btn, { x: dx, y: dy, duration: 0.3, ease: "power3.out", overwrite: true });
      if (inner) gsap.to(inner, { x: dx * 0.45, y: dy * 0.45, duration: 0.3, ease: "power3.out", overwrite: true });
    };

    const onLeave = () => {
      gsap.to(btn, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.45)", overwrite: true });
      if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.45)", overwrite: true });
    };

    btn.addEventListener("pointermove", onMove);
    btn.addEventListener("pointerleave", onLeave);
    cleanups.push(() => {
      btn.removeEventListener("pointermove", onMove);
      btn.removeEventListener("pointerleave", onLeave);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}
