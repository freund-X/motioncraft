/**
 * Zero-Dependency Spatial 2D Parallax Wall + CSS 3D Fanned Card Arc & Z-Axis Exploded Layers
 * Inspired by Tinta House (infinite 2D wall), Oeuvre (3D card arc), and OSCILLA (exploded Z-layers).
 */
import { damp, symmetricMod } from "./spring-math.js";

const WALL_ITEMS = [
  { img: "./assets/images/slide-01-architecture.jpg", title: "Travertine Atrium", tag: "ARCH · 01", x: 140, y: 120, w: 220, h: 270, depth: 1.0 },
  { img: "./assets/images/slide-02-chrome.jpg", title: "Chrome Ribbon", tag: "3D · 02", x: 460, y: 60, w: 210, h: 250, depth: 1.28 },
  { img: "./assets/images/slide-03-hardware.jpg", title: "Mono Dial 01", tag: "IND · 03", x: 780, y: 140, w: 230, h: 280, depth: 0.72 },
  { img: "./assets/images/cinema-pavilion.jpg", title: "Coastal Pavilion", tag: "SPACE · 04", x: 1120, y: 90, w: 290, h: 195, depth: 1.1 },
  { img: "./assets/images/slide-04-botanical.jpg", title: "Ribbed Vessel", tag: "STILL · 05", x: 260, y: 470, w: 205, h: 255, depth: 1.32 },
  { img: "./assets/images/slide-05-prisms.jpg", title: "Dichroic Optics", tag: "LIGHT · 06", x: 590, y: 420, w: 225, h: 280, depth: 0.92 },
  { img: "./assets/images/studio-reel.jpg", title: "Studio Still Life", tag: "REEL · 07", x: 930, y: 500, w: 285, h: 195, depth: 1.22 },
  { img: "./assets/images/slide-06-gallery.jpg", title: "Curved Staircase", tag: "GALLERY · 08", x: 1280, y: 420, w: 210, h: 265, depth: 0.68 },
  { img: "./assets/images/concept-fashion.jpg", title: "Maison Kōro", tag: "EDIT · 09", x: 50, y: 670, w: 270, h: 185, depth: 0.82 },
  { img: "./assets/images/slide-02-chrome.jpg", title: "Fluid Form II", tag: "FORM · 10", x: 720, y: 740, w: 200, h: 220, depth: 1.15 },
];

export function mountSpatialWall(viewportEl, { onTelemetry } = {}) {
  if (!viewportEl) return null;
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const wrapW = 1480;
  const wrapH = 920;

  const nodes = WALL_ITEMS.map((item) => {
    const card = document.createElement("figure");
    card.className = "spatial-wall__card";
    card.style.width = `${item.w}px`;
    card.style.height = `${item.h}px`;
    card.style.zIndex = String(Math.round(item.depth * 10));
    card.innerHTML = `
      <img src="${item.img}" alt="${item.title}" loading="lazy" draggable="false" />
      <figcaption class="spatial-wall__cap">
        <span class="spatial-wall__tag">${item.tag}</span>
        <strong>${item.title}</strong>
      </figcaption>
    `;
    viewportEl.appendChild(card);
    return { el: card, ...item };
  });

  let targetX = 0;
  let targetY = 0;
  let currentX = 0;
  let currentY = 0;
  let autoDrift = true;
  let dragging = false;
  let lastPtrX = 0;
  let lastPtrY = 0;
  let visible = false;
  let rafId = 0;
  let lastT = performance.now();

  const layout = () => {
    const vw = viewportEl.clientWidth || 1000;
    const vh = viewportEl.clientHeight || 420;
    for (const n of nodes) {
      const px = symmetricMod(n.x + currentX * n.depth - vw * 0.5, wrapW) + vw * 0.5 - n.w * 0.5;
      const py = symmetricMod(n.y + currentY * n.depth - vh * 0.5, wrapH) + vh * 0.5 - n.h * 0.5;
      n.el.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0)`;
    }
    onTelemetry?.({
      x: Math.round(currentX),
      y: Math.round(currentY),
      drift: autoDrift && !dragging && !reduced(),
    });
  };

  const loop = (now) => {
    if (!visible || document.hidden) return;
    const dt = Math.min((now - lastT) / 1000, 0.05);
    lastT = now;

    if (autoDrift && !dragging && !reduced()) {
      targetX -= dt * 26;
      targetY -= dt * 11;
    }

    currentX = damp(currentX, targetX, 7, dt);
    currentY = damp(currentY, targetY, 7, dt);
    layout();
    rafId = requestAnimationFrame(loop);
  };

  const onDown = (e) => {
    dragging = true;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
    document.body.classList.add("is-dragging-slider");
    viewportEl.setPointerCapture?.(e.pointerId);
    window.getSelection()?.removeAllRanges();
  };

  const onMove = (e) => {
    if (!dragging) return;
    targetX += (e.clientX - lastPtrX) * 1.15;
    targetY += (e.clientY - lastPtrY) * 1.15;
    lastPtrX = e.clientX;
    lastPtrY = e.clientY;
  };

  const onUp = () => {
    dragging = false;
    document.body.classList.remove("is-dragging-slider");
  };

  const io = new IntersectionObserver(
    (entries) => {
      visible = Boolean(entries[0]?.isIntersecting);
      if (visible && !reduced()) {
        lastT = performance.now();
        rafId = requestAnimationFrame(loop);
      } else {
        cancelAnimationFrame(rafId);
      }
    },
    { threshold: 0.05 }
  );

  layout();
  io.observe(viewportEl);
  viewportEl.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove, { passive: true });
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onUp);
  window.addEventListener("resize", layout);

  return {
    resetView() {
      targetX = 0;
      targetY = 0;
      if (reduced()) {
        currentX = 0;
        currentY = 0;
        layout();
      }
    },
    setAutoDrift(next) {
      autoDrift = Boolean(next);
      layout();
    },
    destroy() {
      cancelAnimationFrame(rafId);
      io.disconnect();
      viewportEl.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("resize", layout);
    },
  };
}

export function initArcAndExplodeLab() {
  const modeBtns = document.querySelectorAll("[data-spatial-mode]");
  const arcView = document.getElementById("spatial-mode-arc");
  const explodeView = document.getElementById("spatial-mode-explode");
  const arcSpreadInput = document.getElementById("arc-spread");
  const arcSpreadVal = document.getElementById("arc-spread-val");
  const arcCards = [...document.querySelectorAll("[data-arc-card]")];

  const explodeInput = document.getElementById("explode-depth");
  const explodeVal = document.getElementById("explode-depth-val");
  const explodeLayers = [...document.querySelectorAll("[data-explode-layer]")];
  const layerReadout = document.getElementById("explode-layer-readout");
  const arcCtrlRow = document.getElementById("arc-controls-row");
  const explodeCtrlRow = document.getElementById("explode-controls-row");

  if (!arcView || !explodeView) return;

  let activeArcIdx = 2; // Center card focused initially
  let arcSpreadDeg = Number(arcSpreadInput?.value || 20);
  let explodePct = Number(explodeInput?.value || 68);

  const LAYER_NOTES = {
    "0": "01 · Optical Crystal — Top sapphire anti-reflective glass lens refracting ambient studio highlights.",
    "1": "02 · Calibration Dial — Brushed anodized index markers with live tabular-nums tick alignment.",
    "2": "03 · Motion Logic — Spring-damped controller running GSAP + Lenis tick synchronization.",
    "3": "04 · Anodized Chassis — CNC 6061 base frame anchoring Z-depth shadow cast and specular rim.",
  };

  const renderArc = () => {
    const mid = (arcCards.length - 1) / 2;
    const isNarrow = window.innerWidth < 680;
    const stepX = isNarrow ? 54 : 112;

    arcCards.forEach((card, i) => {
      const offset = i - mid;
      const isFocused = i === activeArcIdx;
      const rel = i - activeArcIdx;
      const rotY = isFocused ? 0 : Math.max(-44, Math.min(44, -rel * arcSpreadDeg));
      const tx = isFocused ? 0 : offset * stepX + Math.sign(rel) * (isNarrow ? 10 : 28);
      const tz = isFocused ? 95 : -Math.abs(rel) * 58;
      const ty = isFocused ? -12 : Math.abs(offset) * 14;
      const scale = isFocused ? 1.05 : Math.max(0.82, 1 - Math.abs(rel) * 0.06);

      card.classList.toggle("is-focused", isFocused);
      card.style.zIndex = String(isFocused ? 20 : 10 - Math.abs(rel));
      card.style.transform = `translate3d(${tx}px, ${ty}px, ${tz}px) rotateY(${rotY}deg) scale(${scale})`;
    });
  };

  const renderExplode = () => {
    const gap = (explodePct / 100) * 54; // 0px .. 54px per Z plane
    explodeLayers.forEach((layer, i) => {
      const z = (explodeLayers.length - 1 - i) * gap - gap * 1.4;
      layer.style.transform = `translateZ(${z.toFixed(1)}px)`;
    });
  };

  arcCards.forEach((card, i) => {
    card.addEventListener("click", () => {
      activeArcIdx = i;
      renderArc();
    });
    card.addEventListener("pointerenter", () => {
      if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        activeArcIdx = i;
        renderArc();
      }
    });
  });

  arcSpreadInput?.addEventListener("input", () => {
    arcSpreadDeg = Number(arcSpreadInput.value);
    if (arcSpreadVal) arcSpreadVal.textContent = `${arcSpreadDeg}°`;
    renderArc();
  });

  explodeInput?.addEventListener("input", () => {
    explodePct = Number(explodeInput.value);
    if (explodeVal) explodeVal.textContent = `${explodePct}%`;
    renderExplode();
  });

  explodeLayers.forEach((layer) => {
    layer.addEventListener("click", () => {
      explodeLayers.forEach((l) => l.classList.remove("is-selected"));
      layer.classList.add("is-selected");
      const key = layer.dataset.explodeLayer;
      if (layerReadout && LAYER_NOTES[key]) layerReadout.textContent = LAYER_NOTES[key];
    });
  });

  modeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const m = btn.dataset.spatialMode;
      modeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      arcView.style.display = m === "arc" ? "flex" : "none";
      explodeView.style.display = m === "explode" ? "grid" : "none";
      if (arcCtrlRow) arcCtrlRow.style.display = m === "arc" ? "flex" : "none";
      if (explodeCtrlRow) explodeCtrlRow.style.display = m === "explode" ? "flex" : "none";
    });
  });

  renderArc();
  renderExplode();
  window.addEventListener("resize", renderArc);
}
