// Zero-dependency Scrolltide-style Dual-Tone Particle Nebula (Canvas 2D)
// DPR-capped, IntersectionObserver-paused, reduced-motion safe.

export function mountDualToneNebula(canvas, {
  leftColor = "rgba(255, 102, 46, 0.34)",
  rightColor = "rgba(0, 210, 255, 0.30)",
  particleCount = 110,
  speed = 1,
  pointerReactive = true,
} = {}) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return { destroy() {} };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let visible = true;
  let rafId = 0;
  let lastT = performance.now();
  const pointer = { tx: 0.5, ty: 0.5, x: 0.5, y: 0.5 };

  const particles = Array.from({ length: particleCount }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.6 + Math.random() * 1.8,
    vx: (Math.random() - 0.5) * 0.015,
    vy: -0.004 - Math.random() * 0.014,
    depth: 0.35 + Math.random() * 0.65,
    alpha: 0.25 + Math.random() * 0.65,
  }));

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const drawFrame = (dt) => {
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4);

    ctx.fillStyle = "#08080c";
    ctx.fillRect(0, 0, width, height);

    const px = pointerReactive ? (pointer.x - 0.5) * 38 : 0;
    const py = pointerReactive ? (pointer.y - 0.5) * 26 : 0;

    // Warm left bloom
    const gL = ctx.createRadialGradient(width * 0.2 + px, height * 0.52 + py, 10, width * 0.2 + px, height * 0.52 + py, width * 0.52);
    gL.addColorStop(0, leftColor);
    gL.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gL;
    ctx.fillRect(0, 0, width, height);

    // Cool right bloom
    const gR = ctx.createRadialGradient(width * 0.8 - px, height * 0.45 - py, 10, width * 0.8 - px, height * 0.45 - py, width * 0.52);
    gR.addColorStop(0, rightColor);
    gR.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gR;
    ctx.fillRect(0, 0, width, height);

    for (const p of particles) {
      if (!reduced) {
        p.x = (p.x + p.vx * dt * speed + 1) % 1;
        p.y = (p.y + p.vy * dt * speed + 1) % 1;
      }
      const x = p.x * width + px * p.depth * 0.7;
      const y = p.y * height + py * p.depth * 0.7;
      const warmMix = 1 - p.x;
      ctx.fillStyle = warmMix > 0.52
        ? `rgba(255, 200, 160, ${p.alpha})`
        : `rgba(165, 235, 255, ${p.alpha})`;
      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const loop = (now) => {
    if (!visible || document.hidden) return;
    const dt = Math.min((now - lastT) / 1000, 0.05);
    lastT = now;
    drawFrame(dt);
    if (!reduced) rafId = requestAnimationFrame(loop);
  };

  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.tx = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(r.width, 1)));
    pointer.ty = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(r.height, 1)));
  };

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
    if (visible && !reduced) {
      lastT = performance.now();
      rafId = requestAnimationFrame(loop);
    } else {
      cancelAnimationFrame(rafId);
    }
  });

  resize();
  drawFrame(0.016);
  io.observe(canvas);
  window.addEventListener("resize", resize);
  canvas.addEventListener("pointermove", onMove, { passive: true });
  if (!reduced) rafId = requestAnimationFrame(loop);

  return {
    destroy() {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onMove);
    },
  };
}
