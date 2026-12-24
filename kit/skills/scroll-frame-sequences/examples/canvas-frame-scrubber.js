// Zero-library Canvas 2D scroll-scrubbed WebP/AVIF frame sequence
// Includes chunked Image.decode() preloading, cover-fit math, frame-synced hotspots,
// DPR capping, and prefers-reduced-motion static poster fallback.
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function mountCanvasFrameScrubber({
  canvas,
  triggerEl,
  frameCount,
  getFrameUrl, // (index: number) => `/frames/seq-${String(index).padStart(4, "0")}.webp`
  hotspots = [], // [{ el, startFrame, endFrame }]
  onProgress, // (ratio: 0..1) => void
  scrollEnd = "+=320%",
} = {}) {
  const ctx = canvas?.getContext("2d");
  if (!canvas || !ctx || !triggerEl || !frameCount) return { destroy() {} };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const frames = new Array(frameCount);
  const state = { frame: 0 };
  let lastDrawn = -1;
  let destroyed = false;
  let loadedCount = 0;

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lastDrawn = -1;
    drawFrame(Math.round(state.frame));
  };

  const drawFrame = (index) => {
    const clamped = Math.max(0, Math.min(frameCount - 1, index));
    if (clamped === lastDrawn) return;

    // Fall back to nearest already-decoded frame while loading
    let img = frames[clamped];
    if (!img) {
      for (let i = clamped - 1; i >= 0; i--) {
        if (frames[i]) { img = frames[i]; break; }
      }
    }
    if (!img) return;

    const cw = canvas.clientWidth;
    const ch = canvas.clientHeight;
    const imgRatio = img.naturalWidth / Math.max(img.naturalHeight, 1);
    const canvasRatio = cw / Math.max(ch, 1);

    let dw = cw;
    let dh = ch;
    let dx = 0;
    let dy = 0;
    if (canvasRatio > imgRatio) {
      dh = cw / imgRatio;
      dy = (ch - dh) * 0.5;
    } else {
      dw = ch * imgRatio;
      dx = (cw - dw) * 0.5;
    }

    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, dx, dy, dw, dh);
    lastDrawn = clamped;
  };

  const syncHotspots = (frameIndex) => {
    hotspots.forEach(({ el, startFrame, endFrame }) => {
      if (!el) return;
      const active = frameIndex >= startFrame && frameIndex <= endFrame;
      el.dataset.active = active ? "true" : "false";
    });
  };

  const loadImage = (i) =>
    new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.src = getFrameUrl(i);
      img.onload = async () => {
        try { await img.decode?.(); } catch {}
        if (!destroyed) {
          frames[i] = img;
          loadedCount += 1;
          onProgress?.(loadedCount / frameCount);
          if (i === 0) drawFrame(0);
        }
        resolve();
      };
      img.onerror = () => resolve();
    });

  // Load frame 0 immediately for instant LCP, then stream remaining frames in chunks of 6
  (async () => {
    await loadImage(0);
    if (reduced || destroyed) return;
    const batchSize = 6;
    for (let i = 1; i < frameCount && !destroyed; i += batchSize) {
      const batch = [];
      for (let j = i; j < Math.min(i + batchSize, frameCount); j++) batch.push(loadImage(j));
      await Promise.all(batch);
    }
  })();

  resize();
  syncHotspots(0);
  window.addEventListener("resize", resize);

  let st = null;
  if (!reduced) {
    st = gsap.to(state, {
      frame: frameCount - 1,
      ease: "none",
      scrollTrigger: {
        trigger: triggerEl,
        start: "top top",
        end: scrollEnd,
        pin: true,
        scrub: 0.45,
        invalidateOnRefresh: true,
        onUpdate: () => {
          const idx = Math.round(state.frame);
          drawFrame(idx);
          syncHotspots(idx);
        },
      },
    });
  }

  return {
    destroy() {
      destroyed = true;
      window.removeEventListener("resize", resize);
      st?.scrollTrigger?.kill();
      st?.kill();
    },
  };
}
