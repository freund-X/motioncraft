import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import Lenis from "lenis";
import Core, { damp } from "smooothy";
import {
  simulateSpring,
  samplesToCssLinear,
  sampleCubicBezier,
  samplesToSvgPaths,
  sampleValueAtTime,
  sampleToSvgPoint,
} from "./spring-math.js";
import { getRecipeSnippet } from "./recipes.js";
import {
  FONT_PAIRINGS,
  buildCustomGooglePairing,
  loadAndApplyPairing,
  exportPairingCss,
  ensureStylesheet,
} from "./fonts.js";
import { createShaderStudio, SHADER_PALETTES } from "./shaders.js";
import { mountSpatialWall, initArcAndExplodeLab } from "./spatial.js";
import { initSignatureThemes, initExtraConcepts } from "./themes.js";

gsap.registerPlugin(ScrollTrigger, SplitText, Flip, Draggable, InertiaPlugin);

const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const state = {
  fontPairingId: FONT_PAIRINGS[0].id,
  fontPairingName: FONT_PAIRINGS[0].name,
  fontCssExport: exportPairingCss(FONT_PAIRINGS[0]),
  blockDuration: 0.36,
  blockColor: "#ff4d2e",
  easeLabel: "Spring Snappy",
  easeDuration: 0.72,
  easeCss: "",
  easeGsap: "expo.out",
  infinite: true,
  snap: true,
  autoScroll: false,
  lerpFactor: 0.25,
  parallax: 14,
  velocitySkew: 10,
  magneticStrength: 0.32,
  shaderPreset: "nebula",
  shaderPresetLabel: "Dual-Tone Particle Nebula",
  shaderPalette: "emerald",
  shaderSpeed: 1.0,
  shaderIntensity: 0.9,
  shaderPointer: true,
};

let toastTimer = null;
function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("is-visible"), 2000);
}

/* ============================================================================
   1. MOTION FOUNDATION: Lenis + GSAP single-ticker sync + scroll telemetry
   ============================================================================ */
let lenisInstance = null;
let marqueeTween = null;
let hideCursorBubble = () => {};
let closeMobileNav = null;

function initFoundation() {
  const root = document.documentElement;
  const telemetryEl = document.getElementById("nav-telemetry");
  const drawerThemeEl = document.getElementById("mobile-drawer-theme");
  const sections = gsap.utils.toArray("[data-theme-section]");

  const updateTelemetryBadge = () => {
    const theme = (root.dataset.navTheme || "light").toUpperCase();
    if (drawerThemeEl) {
      drawerThemeEl.textContent = `${theme} MODE`;
    }
    if (!telemetryEl) return;
    const dir =
      root.dataset.scrollingStarted === "true"
        ? (root.dataset.scrollingDirection || "down").toUpperCase()
        : "IDLE";
    telemetryEl.textContent = `${theme} · ${dir}`;
  };

  const applyTheme = (section) => {
    const theme = section.dataset.themeSection || "light";
    if (root.dataset.pageTheme !== theme || root.dataset.navTheme !== theme) {
      root.dataset.pageTheme = theme;
      root.dataset.navTheme = theme;
    }
    updateTelemetryBadge();
  };

  // Accurate polarity sync even on programmatic instant jumps
  const syncThemeAtNavbar = () => {
    const probeY = 68;
    for (const sec of sections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= probeY && r.bottom >= probeY) {
        applyTheme(sec);
        return;
      }
    }
  };

  if (!prefersReduced()) {
    lenisInstance = new Lenis({ lerp: 0.1, smoothWheel: true, autoRaf: false });
    lenisInstance.on("scroll", ({ scroll, direction, velocity }) => {
      ScrollTrigger.update();
      hideCursorBubble();
      root.dataset.scrollingStarted = scroll > 24 ? "true" : "false";
      if (direction === 1) root.dataset.scrollingDirection = "down";
      else if (direction === -1) root.dataset.scrollingDirection = "up";
      syncThemeAtNavbar();

      // Velocity-accelerate the bottom marquee
      if (marqueeTween) {
        const boost = 1 + Math.min(Math.abs(velocity) * 0.14, 4.5);
        const dirSign = direction === -1 ? -1 : 1;
        gsap.to(marqueeTween, {
          timeScale: boost * dirSign,
          duration: 0.35,
          ease: "power2.out",
          overwrite: true,
          onComplete: () => {
            gsap.to(marqueeTween, { timeScale: dirSign, duration: 0.8, ease: "power2.out" });
          },
        });
      }
    });

    gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    window.addEventListener(
      "scroll",
      () => {
        hideCursorBubble();
        root.dataset.scrollingStarted = window.scrollY > 24 ? "true" : "false";
        syncThemeAtNavbar();
      },
      { passive: true }
    );
  }

  window.addEventListener("scroll", syncThemeAtNavbar, { passive: true });

  // Smooth anchor scrolling via Lenis
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      if (anchor.closest("#mobile-nav-drawer")) {
        closeMobileNav?.({ restoreFocus: false });
      }
      if (lenisInstance) lenisInstance.scrollTo(target, { offset: -16 });
      else target.scrollIntoView({ behavior: "smooth" });
    });
  });

  if (sections[0]) applyTheme(sections[0]);
}

function initMobileNav() {
  const burger = document.getElementById("nav-burger");
  const drawer = document.getElementById("mobile-nav-drawer");
  if (!burger || !drawer) return;

  const backdrop = drawer.querySelector(".mobile-drawer__backdrop");
  const panel = drawer.querySelector(".mobile-drawer__panel");
  const links = gsap.utils.toArray(".mobile-drawer__link", drawer);
  const footer = drawer.querySelector(".mobile-drawer__footer");
  const staggerItems = footer ? [...links, footer] : links;

  let isOpen = false;
  let activeTl = null;

  const getFocusable = () => {
    const inside = Array.from(
      panel.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    );
    return [burger, ...inside];
  };

  const openMenu = () => {
    if (isOpen) return;
    isOpen = true;
    activeTl?.kill();

    document.documentElement.dataset.mobileMenu = "open";
    document.documentElement.classList.add("is-menu-open");
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    drawer.removeAttribute("inert");
    burger.setAttribute("aria-expanded", "true");
    burger.setAttribute("aria-label", "Close navigation menu");
    hideCursorBubble();
    lenisInstance?.stop();

    gsap.killTweensOf([backdrop, panel, ...staggerItems]);

    if (prefersReduced()) {
      gsap.set([backdrop, panel, ...staggerItems], { opacity: 1, y: 0, scale: 1 });
      return;
    }

    gsap.set(backdrop, { opacity: 0 });
    gsap.set(panel, { opacity: 0, y: -12, scale: 0.97 });
    gsap.set(staggerItems, { opacity: 0, y: 10 });

    activeTl = gsap.timeline();
    activeTl
      .to(backdrop, { opacity: 1, duration: 0.24, ease: "power2.out" }, 0)
      .to(panel, { opacity: 1, y: 0, scale: 1, duration: 0.36, ease: "power3.out" }, 0)
      .to(
        staggerItems,
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.032, ease: "power3.out" },
        0.06
      );
  };

  const closeMenu = ({ restoreFocus = true, instant = false } = {}) => {
    if (!isOpen) return;
    isOpen = false;
    activeTl?.kill();

    delete document.documentElement.dataset.mobileMenu;
    document.documentElement.classList.remove("is-menu-open");
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", "Open navigation menu");
    lenisInstance?.start();

    const finalize = () => {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
      drawer.setAttribute("inert", "");
      if (restoreFocus) {
        burger.focus({ preventScroll: true });
      }
    };

    gsap.killTweensOf([backdrop, panel, ...staggerItems]);

    if (instant || prefersReduced()) {
      gsap.set([backdrop, panel], { opacity: 0 });
      finalize();
      return;
    }

    activeTl = gsap.timeline({ onComplete: finalize });
    activeTl
      .to(backdrop, { opacity: 0, duration: 0.2, ease: "power2.in" }, 0)
      .to(panel, { opacity: 0, y: -8, scale: 0.98, duration: 0.2, ease: "power2.in" }, 0);
  };

  closeMobileNav = closeMenu;

  burger.addEventListener("click", () => (isOpen ? closeMenu() : openMenu()));
  backdrop?.addEventListener("click", () => closeMenu());

  document.addEventListener("keydown", (e) => {
    if (!isOpen) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeMenu();
      return;
    }
    if (e.key === "Tab") {
      const focusables = getFocusable();
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  window.matchMedia("(min-width: 761px)").addEventListener("change", (e) => {
    if (e.matches && isOpen) {
      closeMenu({ restoreFocus: false, instant: true });
    }
  });
}

function initClusterNav() {
  const bar = document.querySelector(".cluster-bar");
  if (!bar) return;
  const links = [...bar.querySelectorAll('.cluster-bar__link[href^="#"]')];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);
  if (!sections.length) return;

  const setCurrent = (id) => {
    links.forEach((a) => {
      a.classList.toggle("is-active", a.getAttribute("href") === `#${id}`);
    });
  };

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((e) => e.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]?.target?.id) {
        setCurrent(visible[0].target.id);
      }
    },
    { rootMargin: "-25% 0px -60% 0px", threshold: 0.01 }
  );

  sections.forEach((s) => io.observe(s));
  setCurrent(sections[0].id);
}

async function restoreSavedFontPairing() {
  try {
    const saved = JSON.parse(localStorage.getItem("awwwards_motion_font_pairing") || "null");
    if (!saved) return;
    const pairing = saved.customName
      ? buildCustomGooglePairing(saved.customName, FONT_PAIRINGS[0])
      : FONT_PAIRINGS.find((p) => p.id === saved.id);
    if (!pairing || pairing.id === FONT_PAIRINGS[0].id) return;
    state.fontPairingId = pairing.id;
    state.fontPairingName = pairing.name;
    state.fontCssExport = exportPairingCss(pairing);
    await loadAndApplyPairing(pairing);
  } catch {}
}

/* ============================================================================
   2. PRELOADER CURTAIN -> HERO SPLITTEXT HANDOFF
   ============================================================================ */
let heroSplit = null;

async function playHeroReveal({ onlyHeadline = false } = {}) {
  const headline = document.querySelector("[data-motion-lines]");
  const items = gsap.utils.toArray("[data-load-reveal]");
  if (!headline) return;

  if (prefersReduced()) {
    gsap.set(items, { opacity: 1, y: 0 });
    return;
  }

  await document.fonts?.ready;
  heroSplit?.revert();
  heroSplit = SplitText.create(headline, {
    type: "lines",
    mask: "lines",
    linesClass: "split-line",
  });

  // Give each SplitText line mask descender-safe vertical breathing room without altering visual rhythm
  heroSplit.lines.forEach((line) => {
    const mask = line.parentElement;
    if (mask && mask !== headline) {
      mask.style.paddingTop = "0.05em";
      mask.style.marginTop = "-0.05em";
      mask.style.paddingBottom = "0.2em";
      mask.style.marginBottom = "-0.2em";
    }
  });

  gsap.from(heroSplit.lines, {
    yPercent: 122,
    duration: 0.85,
    stagger: 0.08,
    ease: "power3.out",
  });

  if (!onlyHeadline) {
    gsap.from(
      items.filter((el) => el !== headline),
      {
        y: 22,
        opacity: 0,
        duration: 0.75,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform",
      }
    );
  }
}

async function runPreloader({ force = false } = {}) {
  const curtain = document.querySelector("[data-preloader]");
  const fill = document.querySelector("[data-preloader-fill]");
  const meta = document.querySelector("[data-preloader-meta]");
  if (!curtain) {
    playHeroReveal();
    return;
  }

  if (prefersReduced() && !force) {
    curtain.style.display = "none";
    playHeroReveal();
    return;
  }

  curtain.style.display = "grid";
  gsap.set(curtain, { clipPath: "inset(0% 0% 0% 0%)" });
  gsap.set(fill, { scaleX: 0 });

  const progressObj = { p: 0 };
  const introTl = gsap.timeline();
  introTl.to(progressObj, {
    p: 100,
    duration: 0.72,
    ease: "power2.inOut",
    onUpdate: () => {
      const pct = Math.round(progressObj.p);
      if (meta) meta.textContent = `LOADING FONTS & MOTION ENGINE · ${pct}%`;
      if (fill) fill.style.transform = `scaleX(${pct / 100})`;
    },
  });

  await Promise.all([
    introTl,
    Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 900))]),
  ]);

  const exitTl = gsap.timeline({
    onComplete: () => {
      curtain.style.display = "none";
      ScrollTrigger.refresh();
    },
  });

  exitTl.to(curtain, {
    clipPath: "inset(0% 0% 100% 0%)",
    duration: 0.76,
    ease: "expo.inOut",
  });

  setTimeout(() => playHeroReveal(), 360);
}

/* ============================================================================
   3. KINETIC TYPOGRAPHY LAB (Block Sweep, Odometer, Scramble)
   ============================================================================ */
function initTypographyLab() {
  const stage = document.getElementById("block-sweep-stage");
  if (!stage) return;
  const durInput = document.getElementById("block-dur");
  const durVal = document.getElementById("block-dur-val");

  const playBlockSweep = () => {
    const lines = stage.querySelectorAll(".block-reveal-line");
    lines.forEach((line, i) => {
      const text = line.querySelector("[data-block-text]");
      const bar = line.querySelector("[data-block-mask]");
      bar.style.background = state.blockColor;

      if (prefersReduced()) {
        gsap.set(text, { opacity: 1 });
        gsap.set(bar, { scaleX: 0 });
        return;
      }

      gsap
        .timeline({ delay: i * 0.14 })
        .set(text, { opacity: 0 })
        .set(bar, { scaleX: 0, transformOrigin: "left center" })
        .to(bar, { scaleX: 1, duration: state.blockDuration, ease: "power3.inOut" })
        .set(text, { opacity: 1 })
        .set(bar, { transformOrigin: "right center" })
        .to(bar, { scaleX: 0, duration: state.blockDuration, ease: "power3.out" });
    });
  };

  const bindStageActivation = (el, handler) => {
    if (!el) return;
    el.addEventListener("click", handler);
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handler();
      }
    });
  };

  durInput?.addEventListener("input", () => {
    state.blockDuration = parseFloat(durInput.value);
    durVal.textContent = `${state.blockDuration.toFixed(2)}s`;
  });

  document.getElementById("replay-block-btn")?.addEventListener("click", playBlockSweep);
  bindStageActivation(stage, playBlockSweep);

  document.querySelectorAll("[data-block-color]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-block-color]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.blockColor = btn.dataset.blockColor;
      playBlockSweep();
    });
  });

  // Rolling 0–9 Odometer
  let seats = 1;
  let billing = "yearly";
  const odoRoot = document.getElementById("odometer-root");
  const odoStage = document.getElementById("odometer-stage");
  const suffixEl = document.getElementById("odometer-suffix");
  const seatsLabel = document.getElementById("seats-label");

  const updateOdometer = ({ fromZero = false } = {}) => {
    const perSeat = billing === "yearly" ? 240 : 87;
    const total = Math.min(999, perSeat * seats);
    const padded = String(total).padStart(3, "0");
    const strips = odoRoot.querySelectorAll("[data-odometer-strip]");
    strips.forEach((strip, idx) => {
      const digit = Number(padded[idx]);
      if (fromZero && !prefersReduced()) {
        gsap.set(strip, { yPercent: 0 });
      }
      gsap.to(strip, {
        yPercent: -digit * 10,
        duration: prefersReduced() ? 0 : 0.72,
        delay: prefersReduced() ? 0 : idx * 0.06,
        ease: "expo.out",
        overwrite: true,
      });
    });
    suffixEl.textContent = billing === "yearly" ? "/yr saved" : "/qtr saved";
    seatsLabel.textContent = `${seats} ${seats === 1 ? "seat" : "seats"}`;
  };

  const setBilling = (next) => {
    billing = next;
    const yBtn = document.getElementById("billing-yearly");
    const qBtn = document.getElementById("billing-quarterly");
    yBtn.classList.toggle("is-active", billing === "yearly");
    yBtn.setAttribute("aria-pressed", String(billing === "yearly"));
    qBtn.classList.toggle("is-active", billing === "quarterly");
    qBtn.setAttribute("aria-pressed", String(billing === "quarterly"));
    updateOdometer();
  };

  document.getElementById("billing-yearly")?.addEventListener("click", () => setBilling("yearly"));
  document.getElementById("billing-quarterly")?.addEventListener("click", () => setBilling("quarterly"));
  document.getElementById("seats-inc")?.addEventListener("click", () => {
    seats = Math.min(4, seats + 1);
    updateOdometer();
  });
  document.getElementById("seats-dec")?.addEventListener("click", () => {
    seats = Math.max(1, seats - 1);
    updateOdometer();
  });

  // Clicking directly on the Odometer stage cycles seats/billing so users get instant rolling feedback
  bindStageActivation(odoStage, () => {
    seats = seats >= 4 ? 1 : seats + 1;
    updateOdometer();
  });

  // Character Scramble
  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  const scrambleEl = document.getElementById("scramble-output");
  const scrambleStage = document.getElementById("scramble-stage");
  const scrambleBtns = [...document.querySelectorAll("[data-scramble-text]")];
  let scrambleIdx = 0;
  let scrambleRaf = 0;

  const triggerScramble = (targetText, activeBtn = null) => {
    cancelAnimationFrame(scrambleRaf);
    if (activeBtn) {
      scrambleBtns.forEach((b) => b.classList.toggle("is-active", b === activeBtn));
    }
    if (prefersReduced()) {
      scrambleEl.textContent = targetText;
      return;
    }
    const start = performance.now();
    const duration = 420;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const locked = Math.floor(progress * targetText.length);
      let out = "";
      for (let i = 0; i < targetText.length; i++) {
        const ch = targetText[i];
        out += i < locked || ch === " " || ch === "·" ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
      }
      scrambleEl.textContent = out;
      if (progress < 1) scrambleRaf = requestAnimationFrame(tick);
    };
    scrambleRaf = requestAnimationFrame(tick);
  };

  scrambleBtns.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      scrambleIdx = idx;
      triggerScramble(btn.dataset.scrambleText, btn);
    });
  });

  // Clicking directly on the Scramble stage cycles through all 4 phrases live
  bindStageActivation(scrambleStage, () => {
    scrambleIdx = (scrambleIdx + 1) % scrambleBtns.length;
    const nextBtn = scrambleBtns[scrambleIdx];
    triggerScramble(nextBtn.dataset.scrambleText, nextBtn);
  });

  // Choreographed 3-card scroll entrance: proves all 3 stages are live the moment you arrive!
  const typoSection = document.getElementById("typography");
  ScrollTrigger.create({
    trigger: typoSection || stage,
    start: "top 74%",
    once: true,
    onEnter: () => {
      playBlockSweep();
      setTimeout(() => updateOdometer({ fromZero: true }), 220);
      setTimeout(() => triggerScramble(scrambleBtns[0]?.dataset.scrambleText || "001 · SMOOTH INERTIA", scrambleBtns[0]), 460);
    },
  });

  // Initialize digits cleanly if reduced motion is on
  if (prefersReduced()) updateOdometer();

  // 4th Beat: Blur-to-Crisp Streaming Text Reveal
  const streamStage = document.getElementById("blur-stream-stage");
  const streamOut = document.getElementById("blur-stream-output");
  const streamPill = document.getElementById("stream-status-pill");
  const streamBtns = [...document.querySelectorAll("[data-stream-preset]")];
  const STREAM_TEXTS = {
    reasoning: "Analyzing grid rhythm, optical kerning, and easing inertia — composing 11 zero-cost motion skills ready for instant export.",
    editorial: "Quiet typography earns attention before a single pixel moves. Mask cleanly, respect descenders, and choreograph with restraint.",
    shader: "Compiling raw WebGL fluted glass refraction with chromatic RGB split, clear pointer lens, and 1.5x DPR thermal protection.",
  };
  let activeStreamKey = "reasoning";

  const playStream = (key = activeStreamKey) => {
    if (!streamOut) return;
    activeStreamKey = key;
    streamBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.streamPreset === key));
    const text = STREAM_TEXTS[key] || STREAM_TEXTS.reasoning;
    const words = text.split(" ");
    streamOut.innerHTML = words.map((w) => `<span class="blur-stream-word">${w}</span>`).join(" ");
    const els = streamOut.querySelectorAll(".blur-stream-word");

    if (prefersReduced()) {
      gsap.set(els, { opacity: 1, y: 0, filter: "none" });
      if (streamPill) streamPill.textContent = "STATIC · REDUCED MOTION";
      return;
    }

    if (streamPill) streamPill.textContent = "STREAMING · BLUR → CRISP";
    gsap.fromTo(
      els,
      { opacity: 0, y: 8, filter: "blur(9px)" },
      {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 0.48,
        stagger: 0.042,
        ease: "power2.out",
        overwrite: true,
        clearProps: "filter,transform",
        onComplete: () => {
          if (streamPill) streamPill.textContent = "SETTLED · 0.042s STAGGER";
        },
      }
    );
  };

  streamBtns.forEach((btn) => btn.addEventListener("click", () => playStream(btn.dataset.streamPreset)));
  document.getElementById("replay-stream-btn")?.addEventListener("click", () => playStream(activeStreamKey));
  bindStageActivation(streamStage, () => {
    const keys = Object.keys(STREAM_TEXTS);
    const next = keys[(keys.indexOf(activeStreamKey) + 1) % keys.length];
    playStream(next);
  });

  if (streamStage) {
    ScrollTrigger.create({
      trigger: streamStage,
      start: "top 86%",
      once: true,
      onEnter: () => playStream(activeStreamKey),
    });
  }
}

/* ============================================================================
   4. LIVE EASE & CSS LINEAR() SPRING VISUALIZER (Precision Studio Instrument)
   ============================================================================ */
function initEaseVisualizer() {
  const pathEl = document.getElementById("ease-curve-path");
  if (!pathEl) return;
  const areaEl = document.getElementById("ease-area-path");
  const peakGroup = document.getElementById("ease-peak-marker");
  const peakDot = document.getElementById("ease-peak-dot");
  const peakBg = document.getElementById("ease-peak-bg");
  const peakStem = document.getElementById("ease-peak-stem");
  const peakLabel = document.getElementById("ease-peak-label");
  const tracerLine = document.getElementById("ease-tracer-line");
  const tracerDot = document.getElementById("ease-tracer-dot");

  const puck = document.getElementById("ease-puck");
  const ghostPuck = document.getElementById("ease-puck-ghost");
  const track = document.getElementById("ease-track");
  const cardDemo = document.getElementById("ease-mode-card");
  const orbDemo = document.getElementById("ease-mode-rotate");
  const railDemo = document.getElementById("ease-mode-translate");

  const outputEl = document.getElementById("ease-css-output");
  const feelBadge = document.getElementById("ease-feel-badge");
  const statDur = document.getElementById("ease-stat-dur");
  const statOver = document.getElementById("ease-stat-over");
  const statZeta = document.getElementById("ease-stat-zeta");

  const springDeck = document.getElementById("ease-spring-deck");
  const bezierDeck = document.getElementById("ease-bezier-deck");

  const stiffInput = document.getElementById("spring-stiffness");
  const dampInput = document.getElementById("spring-damping");
  const massInput = document.getElementById("spring-mass");

  const bzDurInput = document.getElementById("bezier-dur");
  const bzX1 = document.getElementById("bz-x1");
  const bzY1 = document.getElementById("bz-y1");
  const bzX2 = document.getElementById("bz-x2");
  const bzY2 = document.getElementById("bz-y2");

  let mode = "spring"; // "spring" | "bezier"
  let previewMode = "translate"; // "translate" | "card" | "rotate"
  let exportFormat = "css"; // "css" | "gsap"
  let autoLoop = false;
  let currentSamples = [];
  let playbackRaf = 0;
  let loopTimer = 0;

  const PRESETS = {
    "spring-snappy": { mode: "spring", label: "Spring Snappy", stiffness: 320, damping: 24, mass: 1, gsap: "back.out(1.4)" },
    "spring-bouncy": { mode: "spring", label: "Spring Bouncy", stiffness: 260, damping: 12, mass: 1, gsap: "elastic.out(1, 0.45)" },
    "spring-heavy": { mode: "spring", label: "Spring Heavy", stiffness: 160, damping: 20, mass: 2.1, gsap: "power3.out" },
    "bezier-editorial": { mode: "bezier", label: "Editorial Expo", bezier: [0.16, 1, 0.3, 1], duration: 0.78, gsap: "expo.out" },
    "bezier-curtain": { mode: "bezier", label: "Curtain Wipe", bezier: [0.76, 0, 0.24, 1], duration: 0.72, gsap: "power3.inOut" },
  };

  const renderExport = () => {
    if (exportFormat === "css") {
      outputEl.textContent = `/* ${state.easeLabel} — Zero-JS CSS */\ntransition: transform ${state.easeDuration.toFixed(2)}s ${state.easeCss};`;
    } else {
      outputEl.textContent = `// ${state.easeLabel} — GSAP 3.13+\ngsap.to(".el", {\n  x: 240,\n  duration: ${state.easeDuration.toFixed(2)},\n  ease: "${state.easeGsap}"\n});`;
    }
  };

  const updateTracerAndPreview = (progress) => {
    const val = sampleValueAtTime(currentSamples, progress);
    const pt = sampleToSvgPoint({ t: progress, v: val });
    tracerLine?.setAttribute("x1", pt.x);
    tracerLine?.setAttribute("x2", pt.x);
    tracerDot?.setAttribute("cx", pt.x);
    tracerDot?.setAttribute("cy", pt.y);

    if (previewMode === "translate" && puck && track) {
      // Target 1.0 sits at 78% of track width so spring overshoots visibly cross the dashed target line
      const targetTravel = Math.max((track.clientWidth - 54) * 0.78, 80);
      puck.style.transform = `translate3d(${(val * targetTravel).toFixed(1)}px, 0, 0)`;
      if (ghostPuck) {
        ghostPuck.style.transform = `translate3d(${(progress * targetTravel).toFixed(1)}px, 0, 0)`;
      }
    } else if (previewMode === "card" && cardDemo) {
      const s = 0.76 + val * 0.24;
      const y = (1 - val) * 34;
      const op = Math.min(1, Math.max(0, progress * 3.5));
      cardDemo.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(${s.toFixed(3)})`;
      cardDemo.style.opacity = String(op);
    } else if (previewMode === "rotate" && orbDemo) {
      const s = 0.58 + val * 0.42;
      const deg = val * 180;
      orbDemo.style.transform = `scale(${s.toFixed(3)}) rotate(${deg.toFixed(1)}deg)`;
    }
  };

  const renderCurve = () => {
    springDeck.style.display = mode === "spring" ? "flex" : "none";
    bezierDeck.style.display = mode === "bezier" ? "flex" : "none";

    if (mode === "spring") {
      const stiffness = Number(stiffInput.value);
      const damping = Number(dampInput.value);
      const mass = Number(massInput.value);
      document.getElementById("spring-stiffness-val").textContent = stiffness;
      document.getElementById("spring-damping-val").textContent = damping;
      document.getElementById("spring-mass-val").textContent = mass.toFixed(1);

      const sim = simulateSpring({ stiffness, damping, mass });
      currentSamples = sim.samples;
      state.easeDuration = sim.durationSec;
      state.easeCss = samplesToCssLinear(sim.samples, 20);

      feelBadge.textContent = sim.feel;
      statDur.textContent = `${sim.durationSec.toFixed(2)}s`;
      statOver.textContent = sim.overshootPct > 0 ? `+${sim.overshootPct}%` : "0%";
      statZeta.textContent = `${sim.dampingRatio}`;

      if (sim.overshootPct >= 0.8) {
        const pk = sampleToSvgPoint(sim.peakSample);
        const text = `Peak +${sim.overshootPct}%`;
        const pillW = Math.max(70, text.length * 6.4 + 14);
        const pillH = 18;
        // Place pill cleanly ABOVE the curve peak (clamped left of right-aligned axis labels)
        const pillCenterX = Math.min(285 - pillW / 2, Math.max(pillW / 2 + 4, pk.x));
        const pillY = Math.max(2, pk.y - pillH - 12);

        peakDot.setAttribute("cx", pk.x);
        peakDot.setAttribute("cy", pk.y);
        peakStem?.setAttribute("x1", pk.x);
        peakStem?.setAttribute("y1", pk.y - 4.5);
        peakStem?.setAttribute("x2", pillCenterX);
        peakStem?.setAttribute("y2", pillY + pillH);
        peakBg?.setAttribute("x", (pillCenterX - pillW / 2).toFixed(1));
        peakBg?.setAttribute("y", pillY.toFixed(1));
        peakBg?.setAttribute("width", pillW.toFixed(1));
        peakBg?.setAttribute("height", pillH);
        peakLabel.setAttribute("x", pillCenterX.toFixed(1));
        peakLabel.setAttribute("y", (pillY + 12.2).toFixed(1));
        peakLabel.setAttribute("text-anchor", "middle");
        peakLabel.textContent = text;
        peakGroup.style.opacity = "1";
      } else {
        peakGroup.style.opacity = "0";
      }
    } else {
      const bz = [Number(bzX1.value), Number(bzY1.value), Number(bzX2.value), Number(bzY2.value)];
      state.easeDuration = Number(bzDurInput.value);
      document.getElementById("bezier-dur-val").textContent = `${state.easeDuration.toFixed(2)}s`;
      document.getElementById("bz-x1-val").textContent = bz[0].toFixed(2);
      document.getElementById("bz-y1-val").textContent = bz[1].toFixed(2);
      document.getElementById("bz-x2-val").textContent = bz[2].toFixed(2);
      document.getElementById("bz-y2-val").textContent = bz[3].toFixed(2);

      currentSamples = sampleCubicBezier(bz);
      state.easeCss = `cubic-bezier(${bz.map((n) => Number(n.toFixed(2))).join(", ")})`;
      const maxV = Math.max(...currentSamples.map((s) => s.v));
      const overPct = Math.max(0, Number(((maxV - 1) * 100).toFixed(1)));

      feelBadge.textContent = "Cubic Bezier";
      statDur.textContent = `${state.easeDuration.toFixed(2)}s`;
      statOver.textContent = overPct > 0 ? `+${overPct}%` : "0%";
      statZeta.textContent = "Bezier";
      peakGroup.style.opacity = "0";
    }

    const { strokePath, areaPath } = samplesToSvgPaths(currentSamples);
    pathEl.setAttribute("d", strokePath);
    areaEl.setAttribute("d", areaPath);
    renderExport();
    updateTracerAndPreview(1);
  };

  // Real-time synchronized playback driving both SVG tracer & active preview mode 0 -> 1
  const playPreview = () => {
    cancelAnimationFrame(playbackRaf);
    clearTimeout(loopTimer);

    if (prefersReduced()) {
      updateTracerAndPreview(1);
      return;
    }

    const durMs = Math.max(250, state.easeDuration * 1000);
    const start = performance.now();
    updateTracerAndPreview(0);

    const step = (now) => {
      const t = Math.min((now - start) / durMs, 1);
      updateTracerAndPreview(t);
      if (t < 1) {
        playbackRaf = requestAnimationFrame(step);
      } else if (autoLoop) {
        loopTimer = setTimeout(playPreview, 650);
      }
    };

    playbackRaf = requestAnimationFrame(step);
  };

  [stiffInput, dampInput, massInput].forEach((inp) => {
    inp.addEventListener("input", () => {
      mode = "spring";
      state.easeLabel = "Custom Spring";
      state.easeGsap = "elastic.out(1, 0.5)";
      renderCurve();
    });
    inp.addEventListener("change", playPreview);
  });

  [bzDurInput, bzX1, bzY1, bzX2, bzY2].forEach((inp) => {
    inp.addEventListener("input", () => {
      mode = "bezier";
      state.easeLabel = "Custom Bezier";
      state.easeGsap = `cubic-bezier(${bzX1.value},${bzY1.value},${bzX2.value},${bzY2.value})`;
      renderCurve();
    });
    inp.addEventListener("change", playPreview);
  });

  document.querySelectorAll("[data-ease-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-ease-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const p = PRESETS[btn.dataset.easePreset];
      mode = p.mode;
      state.easeLabel = p.label;
      state.easeGsap = p.gsap;
      if (p.mode === "spring") {
        stiffInput.value = p.stiffness;
        dampInput.value = p.damping;
        massInput.value = p.mass;
      } else {
        bzDurInput.value = p.duration;
        bzX1.value = p.bezier[0];
        bzY1.value = p.bezier[1];
        bzX2.value = p.bezier[2];
        bzY2.value = p.bezier[3];
      }
      renderCurve();
      playPreview();
    });
  });

  // Preview mode switcher (Translate Rail | Card Pop | Scale & Spin)
  document.querySelectorAll("[data-ease-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      previewMode = btn.dataset.easeMode;
      document.querySelectorAll("[data-ease-mode]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      railDemo.style.display = previewMode === "translate" ? "flex" : "none";
      cardDemo.style.display = previewMode === "card" ? "flex" : "none";
      orbDemo.style.display = previewMode === "rotate" ? "grid" : "none";
      playPreview();
    });
  });

  // Export tab switcher (CSS linear() | GSAP)
  document.querySelectorAll("[data-ease-export]").forEach((btn) => {
    btn.addEventListener("click", () => {
      exportFormat = btn.dataset.easeExport;
      document.querySelectorAll("[data-ease-export]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      renderExport();
    });
  });

  const loopBtn = document.getElementById("ease-loop-btn");
  loopBtn?.addEventListener("click", () => {
    autoLoop = !autoLoop;
    loopBtn.classList.toggle("is-active", autoLoop);
    loopBtn.setAttribute("aria-pressed", String(autoLoop));
    loopBtn.textContent = `Auto-Loop: ${autoLoop ? "ON" : "OFF"}`;
    if (autoLoop) playPreview();
    else clearTimeout(loopTimer);
  });

  document.getElementById("ease-play-btn")?.addEventListener("click", playPreview);
  document.getElementById("copy-ease-css-btn")?.addEventListener("click", async () => {
    await navigator.clipboard?.writeText(outputEl.textContent);
    showToast(`Copied ${exportFormat.toUpperCase()} timing snippet!`);
  });

  renderCurve();
}

/* ============================================================================
   5. SMOOOTHY PHYSICS SLIDER PLAYGROUND (Live Customizer + Telemetry)
   ============================================================================ */
function initSmooothyPlayground() {
  const wrapper = document.getElementById("smooothy-wrapper");
  if (!wrapper) return;
  const dotsWrap = document.getElementById("sm-dots");
  const slides = [...wrapper.querySelectorAll(".smooothy-slide")];
  const parallaxEls = [...wrapper.querySelectorAll("[data-p]")];

  const hudActive = document.getElementById("hud-active");
  const hudSpeed = document.getElementById("hud-speed");
  const hudPos = document.getElementById("hud-pos");
  const hudProgress = document.getElementById("hud-progress");

  // Build dots
  dotsWrap.innerHTML = "";
  const dots = slides.map((_, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "slider-dot" + (idx === 0 ? " active-dot" : "");
    b.setAttribute("aria-label", `Go to slide ${idx + 1}`);
    dotsWrap.appendChild(b);
    return b;
  });

  // Drag vs click protection + prevent native text selection across the page while dragging
  let downPos = { x: 0, y: 0, t: 0 };
  wrapper.addEventListener("pointerdown", (e) => {
    downPos = { x: e.clientX, y: e.clientY, t: performance.now() };
    document.body.classList.add("is-dragging-slider");
    window.getSelection()?.removeAllRanges();
  });
  const clearDragSelection = () => document.body.classList.remove("is-dragging-slider");
  window.addEventListener("pointerup", clearDragSelection);
  window.addEventListener("pointercancel", clearDragSelection);
  wrapper.addEventListener("dragstart", (e) => e.preventDefault());

  wrapper.addEventListener(
    "click",
    (e) => {
      const link = e.target.closest("a[data-demo-link]");
      if (!link) return;
      e.preventDefault();
      const dist = Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y);
      if (dist > 8 || performance.now() - downPos.t > 260) return;
      showToast(`Clicked link cleanly: ${link.dataset.demoLink}`);
    },
    true
  );

  let slider = null;
  let lerpedSpeed = 0;
  let isHovered = false;
  wrapper.addEventListener("pointerenter", () => (isHovered = true));
  wrapper.addEventListener("pointerleave", () => (isHovered = false));

  const setActiveUI = (idx) => {
    const safeIdx = ((idx % slides.length) + slides.length) % slides.length;
    slides.forEach((s, i) => s.classList.toggle("active", i === safeIdx));
    dots.forEach((d, i) => d.classList.toggle("active-dot", i === safeIdx));
    hudActive.textContent = `${String(safeIdx).padStart(2, "0")} / ${String(slides.length - 1).padStart(2, "0")}`;
  };

  const mountSlider = () => {
    slider?.destroy();
    slides.forEach((s) => (s.style.transform = ""));

    slider = new Core(wrapper, {
      infinite: state.infinite,
      snap: state.snap,
      lerpFactor: state.lerpFactor,
      dragSensitivity: 0.0055,
      snapStrength: 0.12,
      // In finite mode, stop right when the final slide reaches the right viewport edge (no trailing void)
      setOffset: ({ itemWidth, wrapperWidth }) => (state.infinite ? itemWidth : wrapperWidth),
      onSlideChange: (current) => setActiveUI(current),
      onUpdate: ({ speed, deltaTime, parallaxValues, current, target, progress }) => {
        if (state.autoScroll && !slider.isDragging && !isHovered && !prefersReduced()) {
          slider.target -= deltaTime * 0.42;
        }
        lerpedSpeed = damp(lerpedSpeed, speed, 5, deltaTime || 0.016);

        // Normalize parallaxValues to [-1.25, 1.25] & clamp total shift to [-19%, +19%]
        // With .slide-card__bg inset: -36%, the background can NEVER expose a black edge!
        parallaxEls.forEach((el, i) => {
          const normParallax = Math.max(-1.25, Math.min(1.25, (parallaxValues[i] ?? 0) * 0.55));
          const rawOffset = normParallax * (state.parallax * 0.65) + lerpedSpeed * (state.velocitySkew * 0.45);
          const clampedOffset = Math.max(-19, Math.min(19, rawOffset));
          el.style.transform = `translate3d(${clampedOffset.toFixed(2)}%, 0, 0)`;
        });

        hudSpeed.textContent = lerpedSpeed.toFixed(3);
        hudPos.textContent = `${current.toFixed(2)} / ${target.toFixed(2)}`;
        hudProgress.textContent = `${Math.round((progress ?? 0) * 100)}%`;
      },
    });
    setActiveUI(0);
  };

  gsap.ticker.add(() => slider?.update());
  mountSlider();

  dots.forEach((dot, idx) => dot.addEventListener("click", () => slider?.goToIndex(idx)));
  document.getElementById("sm-prev")?.addEventListener("click", () => slider?.goToPrev());
  document.getElementById("sm-next")?.addEventListener("click", () => slider?.goToNext());

  // Toggles & Sliders
  const bindToggle = (id, key, label, rebuild = false) => {
    const btn = document.getElementById(id);
    btn?.addEventListener("click", () => {
      state[key] = !state[key];
      btn.classList.toggle("is-active", state[key]);
      btn.setAttribute("aria-pressed", String(state[key]));
      btn.textContent = `${label}: ${state[key] ? "ON" : "OFF"}`;
      if (rebuild) mountSlider();
      else if (key === "snap" && slider) slider.snap = state.snap;
    });
  };

  bindToggle("sm-toggle-infinite", "infinite", "Infinite", true);
  bindToggle("sm-toggle-snap", "snap", "Snap", false);
  bindToggle("sm-toggle-auto", "autoScroll", "Auto-Scroll", false);

  const lerpInput = document.getElementById("sm-lerp");
  lerpInput?.addEventListener("input", () => {
    state.lerpFactor = parseFloat(lerpInput.value);
    document.getElementById("sm-lerp-val").textContent = state.lerpFactor.toFixed(2);
    if (slider) slider.config.lerpFactor = state.lerpFactor;
  });

  const parInput = document.getElementById("sm-parallax");
  parInput?.addEventListener("input", () => {
    state.parallax = Number(parInput.value);
    document.getElementById("sm-parallax-val").textContent = `${state.parallax}%`;
  });

  const skewInput = document.getElementById("sm-skew");
  skewInput?.addEventListener("input", () => {
    state.velocitySkew = Number(skewInput.value);
    document.getElementById("sm-skew-val").textContent = state.velocitySkew;
  });
}

/* ============================================================================
   6. SCROLL CHOREOGRAPHY (Stacked Cards, SVG Draw, Horizontal Pin, Marquee)
   ============================================================================ */
function initScrollChoreography() {
  const mm = gsap.matchMedia();

  // Prepare Scroll-Linked Word Illumination spans once
  const illumHeadline = document.getElementById("illum-headline");
  const illumFill = document.getElementById("illum-meter-fill");
  const illumPct = document.getElementById("illum-meter-pct");
  let illumWords = [];
  if (illumHeadline && !illumHeadline.dataset.wordSplit) {
    const rawWords = illumHeadline.textContent.trim().split(/\s+/);
    illumHeadline.innerHTML = rawWords
      .map((w) => `<span class="illum-word" data-illum-word>${w}</span>`)
      .join(" ");
    illumHeadline.dataset.wordSplit = "1";
    illumWords = [...illumHeadline.querySelectorAll("[data-illum-word]")];
  }

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    // 0. Scroll-Linked Word Illumination + Progress Meter (Scrolltide Pattern)
    const illumStage = document.querySelector("[data-illum-stage]");
    if (illumStage && illumWords.length) {
      gsap.to(illumWords, {
        opacity: 1,
        stagger: 0.06,
        ease: "none",
        scrollTrigger: {
          trigger: illumStage,
          start: "top 80%",
          end: "bottom 42%",
          scrub: 0.45,
          onUpdate: (self) => {
            if (illumFill) illumFill.style.transform = `scaleX(${self.progress.toFixed(3)})`;
            if (illumPct) illumPct.textContent = `${Math.round(self.progress * 100)}%`;
          },
        },
      });
    }

    // Stacked overlapping cards: stay 100% opaque (zero bleed-through!) and dim via inner scrim overlay
    const cards = gsap.utils.toArray("[data-motion-stack-card]");
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      gsap.to(card, {
        scale: 0.94,
        yPercent: -3,
        "--dim-opacity": 0.48,
        ease: "none",
        scrollTrigger: {
          trigger: next,
          start: "top 82%",
          end: "top 18%",
          scrub: 0.6,
        },
      });
    });

    // Scroll-drawn SVG callout
    gsap.utils.toArray("[data-motion-draw] path").forEach((path) => {
      const len = path.getTotalLength();
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: { trigger: path, start: "top 85%", once: true },
      });
    });

    // Infinite velocity-accelerated marquee
    const track = document.getElementById("velocity-marquee");
    if (track) {
      marqueeTween = gsap.to(track, {
        xPercent: -50,
        duration: 24,
        ease: "none",
        repeat: -1,
      });
    }
  });

  // Desktop-only horizontal showcase driven by vertical scroll
  mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
    const section = document.querySelector("[data-motion-horizontal]");
    const track = document.querySelector("[data-motion-horizontal-track]");
    if (!section || !track) return;

    const getScrollAmount = () => -(track.scrollWidth - section.clientWidth);
    gsap.to(track, {
      x: getScrollAmount,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top 18%",
        pin: true,
        pinSpacing: true,
        scrub: 0.9,
        end: () => `+=${Math.max(track.scrollWidth - section.clientWidth, 1)}`,
        invalidateOnRefresh: true,
      },
    });
  });
}

/* ============================================================================
   7. CURSOR ZONES, MAGNETIC BUTTONS, FLIP FILTER, FLICK STACK & ACCORDION
   ============================================================================ */
function initMicroInteractions() {
  // Context-aware cursor bubble (desktop fine pointer only)
  // Uses overwrite: "auto" (NEVER true!) so scale/opacity never kills quickTo x/y tracking,
  // and snaps directly to pointer coords on entry so the pill never lags from far away.
  const fine = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  const cursor = document.querySelector("[data-cursor-bubble]");
  if (fine.matches && cursor) {
    const labelEl = cursor.querySelector("[data-cursor-label]");
    const xTo = gsap.quickTo(cursor, "x", { duration: 0.14, ease: "power3.out" });
    const yTo = gsap.quickTo(cursor, "y", { duration: 0.14, ease: "power3.out" });
    let cursorVisible = false;
    gsap.set(cursor, { xPercent: -50, yPercent: -50, scale: 0, opacity: 0 });

    hideCursorBubble = () => {
      if (!cursorVisible) return;
      cursorVisible = false;
      gsap.to(cursor, { scale: 0, opacity: 0, duration: 0.15, ease: "power2.in", overwrite: "auto" });
    };

    window.addEventListener(
      "pointermove",
      (e) => {
        if (!cursorVisible) return;
        xTo(e.clientX);
        yTo(e.clientY);
      },
      { passive: true }
    );
    window.addEventListener("blur", hideCursorBubble);
    document.addEventListener("pointerover", (e) => {
      const zone = e.target.closest("[data-cursor-zone]");
      if (!zone) return;
      if (labelEl) labelEl.textContent = zone.dataset.cursorZone;
      if (!cursorVisible) {
        gsap.set(cursor, { x: e.clientX, y: e.clientY });
        xTo(e.clientX, e.clientX);
        yTo(e.clientY, e.clientY);
        cursorVisible = true;
      } else {
        xTo(e.clientX);
        yTo(e.clientY);
      }
      gsap.to(cursor, { scale: 1, opacity: 1, duration: 0.2, ease: "power3.out", overwrite: "auto" });
    });
    document.addEventListener("pointerout", (e) => {
      const zone = e.target.closest("[data-cursor-zone]");
      if (!zone || zone.contains(e.relatedTarget)) return;
      hideCursorBubble();
    });
  }

  // Magnetic pull buttons
  const magSlider = document.getElementById("magnetic-strength");
  magSlider?.addEventListener("input", () => {
    state.magneticStrength = parseFloat(magSlider.value);
    document.getElementById("magnetic-strength-val").textContent = state.magneticStrength.toFixed(2);
  });

  if (fine.matches) {
    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      const inner = btn.querySelector("[data-magnetic-inner]");
      btn.addEventListener("pointermove", (e) => {
        const rect = btn.getBoundingClientRect();
        const k = state.magneticStrength;
        const dx = (e.clientX - (rect.left + rect.width / 2)) * k;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * k;
        gsap.to(btn, { x: dx, y: dy, duration: 0.28, ease: "power3.out", overwrite: true });
        if (inner) gsap.to(inner, { x: dx * 0.4, y: dy * 0.4, duration: 0.28, ease: "power3.out", overwrite: true });
      });
      btn.addEventListener("pointerleave", () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.45)", overwrite: true });
        if (inner) gsap.to(inner, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.45)", overwrite: true });
      });
    });
  }

  // GSAP Flip shared-element filter tabs + grid
  const tabBtns = document.querySelectorAll("[data-flip-filter]");
  const pill = document.getElementById("flip-tab-pill");
  const gridItems = document.querySelectorAll("#flip-grid .flip-item");

  if (tabBtns.length && pill) {
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const cat = btn.dataset.flipFilter;
        gsap.killTweensOf([pill, ...gridItems]);
        const pillState = Flip.getState(pill);
        const gridState = Flip.getState(gridItems);

        tabBtns.forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-selected", String(active));
        });
        btn.appendChild(pill);

        gridItems.forEach((item) => {
          const match = cat === "all" || item.dataset.cat === cat;
          item.classList.toggle("is-hidden", !match);
        });

        Flip.from(pillState, {
          duration: prefersReduced() ? 0 : 0.34,
          ease: "power3.out",
        });

        Flip.from(gridState, {
          duration: prefersReduced() ? 0 : 0.44,
          ease: "power3.inOut",
          stagger: 0.025,
          absoluteOnLeave: true,
          onEnter: (els) => gsap.fromTo(els, { opacity: 0, scale: 0.92 }, { opacity: 1, scale: 1, duration: 0.32 }),
          onLeave: (els) => gsap.to(els, { opacity: 0, scale: 0.92, duration: 0.2 }),
        });
      });
    });
  }

  // Mini live cursor tracker inside the Context Cursor Zones vault card
  const miniCursorStage = document.querySelector("[data-mini-cursor-stage]");
  const miniCursorDot = document.querySelector("[data-mini-cursor-dot]");
  if (miniCursorStage && miniCursorDot) {
    const mx = gsap.quickTo(miniCursorDot, "left", { duration: 0.16, ease: "power3.out" });
    const my = gsap.quickTo(miniCursorDot, "top", { duration: 0.16, ease: "power3.out" });
    miniCursorStage.addEventListener("pointermove", (e) => {
      const r = miniCursorStage.getBoundingClientRect();
      mx(e.clientX - r.left);
      my(e.clientY - r.top);
    });
    miniCursorStage.addEventListener("pointerleave", () => {
      const r = miniCursorStage.getBoundingClientRect();
      mx(r.width / 2);
      my(r.height / 2);
    });
  }

  // Draggable Flick-Card Stack (velocity-aware, instant zIndex swap, zero top-flash)
  const flickStage = document.getElementById("flick-stage");
  const initialDeck = flickStage ? [...flickStage.querySelectorAll(".flick-card")] : [];
  let deck = [...initialDeck];
  let activeDrag = null;

  const getSlotProps = (index, total) => {
    const depth = total - 1 - index; // 0 = front active card
    return {
      x: 0,
      y: depth * 9,
      scale: 1 - depth * 0.055,
      rotation: depth === 0 ? 0 : (depth % 2 === 1 ? -1 : 1) * (depth * 2.8),
      zIndex: index + 1,
    };
  };

  const attachTopDraggable = () => {
    activeDrag?.kill();
    const topCard = deck[deck.length - 1];
    if (!topCard) return;

    let lastX = 0;
    let lastT = 0;
    let velocityX = 0;

    activeDrag = Draggable.create(topCard, {
      type: "x,y",
      onPress() {
        gsap.killTweensOf(this.target);
        lastX = this.x;
        lastT = performance.now();
        velocityX = 0;
      },
      onDrag() {
        const now = performance.now();
        const dt = Math.max(now - lastT, 8);
        velocityX = ((this.x - lastX) / dt) * 1000; // px/sec
        lastX = this.x;
        lastT = now;
        gsap.set(this.target, { rotation: this.x * 0.065 });
      },
      onRelease() {
        const flicked = Math.abs(this.x) > 85 || Math.abs(velocityX) > 420;
        if (!flicked) {
          gsap.to(this.target, {
            x: 0,
            y: 0,
            rotation: 0,
            duration: 0.52,
            ease: "elastic.out(1, 0.55)",
            overwrite: true,
          });
          return;
        }

        const flungCard = this.target;
        const dir = Math.abs(velocityX) > 200 ? Math.sign(velocityX) : Math.sign(this.x) || 1;

        // Immediately cycle logical order & promote remaining cards smoothly while flungCard exits
        activeDrag?.kill();
        deck.unshift(deck.pop());

        // Set z-index synchronously so remaining cards sit cleanly above the returning slot
        deck.forEach((card, i) => {
          if (card === flungCard) return;
          const slot = getSlotProps(i, deck.length);
          gsap.set(card, { zIndex: slot.zIndex });
          gsap.to(card, {
            x: slot.x,
            y: slot.y,
            scale: slot.scale,
            rotation: slot.rotation,
            opacity: 1,
            duration: 0.38,
            ease: "power3.out",
            overwrite: true,
          });
        });

        // Keep flung card on top ONLY while flying outward & fading out
        gsap.set(flungCard, { zIndex: deck.length + 2 });
        gsap.to(flungCard, {
          x: dir * 360,
          y: this.y + 18,
          rotation: dir * 22,
          scale: 0.92,
          opacity: 0,
          duration: 0.28,
          ease: "power2.out",
          overwrite: true,
          onComplete: () => {
            // Teleport invisibly to the VERY BACK of the stack before fading softly back in
            const backSlot = getSlotProps(0, deck.length);
            gsap.set(flungCard, {
              zIndex: backSlot.zIndex,
              x: backSlot.x,
              y: backSlot.y + 10,
              scale: backSlot.scale * 0.96,
              rotation: backSlot.rotation,
              opacity: 0,
            });
            gsap.to(flungCard, {
              y: backSlot.y,
              scale: backSlot.scale,
              opacity: 1,
              duration: 0.28,
              ease: "power2.out",
            });
          },
        });

        // Next top card is immediately interactive
        attachTopDraggable();
      },
    })[0];
  };

  const resetDeck = (instant = false) => {
    activeDrag?.kill();
    deck = [...initialDeck];
    deck.forEach((card, i) => {
      const slot = getSlotProps(i, deck.length);
      gsap.killTweensOf(card);
      gsap.set(card, { zIndex: slot.zIndex });
      if (instant) {
        gsap.set(card, { x: slot.x, y: slot.y, scale: slot.scale, rotation: slot.rotation, opacity: 1 });
      } else {
        gsap.to(card, {
          x: slot.x,
          y: slot.y,
          scale: slot.scale,
          rotation: slot.rotation,
          opacity: 1,
          duration: 0.42,
          ease: "power3.out",
        });
      }
    });
    attachTopDraggable();
  };

  if (flickStage) {
    resetDeck(true);
    document.getElementById("reset-flick-btn")?.addEventListener("click", () => resetDeck(false));
  }

  // Smooth accessible CSS Grid Accordion
  document.querySelectorAll("[data-accordion-group]").forEach((group) => {
    const items = [...group.querySelectorAll(".accordion-item")];
    items.forEach((item) => {
      const trigger = item.querySelector(".accordion-trigger");
      trigger.addEventListener("click", () => {
        const isOpen = item.dataset.accordionStatus === "open";
        items.forEach((other) => {
          other.dataset.accordionStatus = "closed";
          other.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false");
        });
        if (!isOpen) {
          item.dataset.accordionStatus = "open";
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });
  });
}

/* ============================================================================
   7B. CHAPTER 06: ATMOSPHERIC SHADER & CANVAS STUDIO
   ============================================================================ */
function initShaderLab() {
  const section = document.getElementById("shader-lab");
  const shell = document.getElementById("shader-shell");
  const stage = document.getElementById("shader-stage");
  if (!stage || !shell) return;

  const statusPill = document.getElementById("shader-status-pill");
  const titleEl = document.getElementById("shader-stage-title");
  const subEl = document.getElementById("shader-stage-sub");
  const miniCta = document.getElementById("shader-mini-cta");

  const PRESET_META = {
    nebula: {
      label: "Dual-Tone Particle Nebula",
      titleHtml: 'Ship websites that move like the <span class="shader-accent-word">tide.</span>',
      sub: "Dual-Tone Particle Nebula — dual-bloom atmosphere and depth-sorted luminous dust reacting softly to pointer parallax.",
      cta: "Explore Nebula →",
    },
    aurora: {
      label: "Fluid GLSL Aurora Mesh",
      titleHtml: 'Real-time <span class="shader-accent-word">GLSL Aurora</span> at 0 KB.',
      sub: "Raw WebGL fullscreen triangle fragment shader — smooth organic interference silk ribbons with DPR capped at 1.5.",
      cta: "Inspect GLSL →",
    },
    halftone: {
      label: "Interactive Halftone Matrix",
      titleHtml: 'Tactile <span class="shader-accent-word">Halftone</span> pointer ripples.',
      sub: "Calibrated architectural dot matrix whose luminance and dot radius ripple radially outward from your cursor.",
      cta: "Feel Matrix →",
    },
    horizon: {
      label: "Liquid Specular Horizon",
      titleHtml: 'Luminous <span class="shader-accent-word">Horizon</span> depth layers.',
      sub: "Sweeping translucent obsidian waves rising out of a soft radial bloom — built for bold dark CTAs and footers.",
      cta: "Launch Horizon →",
    },
    reeded: {
      label: "Reeded Glass + Clear Cursor Lens",
      titleHtml: 'Refracted <span class="shader-accent-word">Reeded Glass</span> lens.',
      sub: "Real studio photography distorted through breathing vertical flutes with chromatic split and a crisp cursor-tracking clear lens.",
      cta: "Move Lens →",
    },
    dither: {
      label: "1-Bit Ordered 4×4 Bayer Dither",
      titleHtml: 'Crisp <span class="shader-accent-word">1-Bit Dither</span> geometry.',
      sub: "Low-resolution morphing sphere and Saturn ring lit by your pointer, thresholded cleanly through a 4×4 Bayer matrix.",
      cta: "Inspect Dither →",
    },
  };

  // Preload matching theme fonts quietly when a palette needs them
  const PALETTE_FONTS = {
    tide: "https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap",
    emerald: "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,700&display=swap",
    violet: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&display=swap",
    mono: "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&display=swap",
  };

  const applyShaderTheme = (paletteKey) => {
    const pal = SHADER_PALETTES[paletteKey] || SHADER_PALETTES.tide;
    if (PALETTE_FONTS[paletteKey]) ensureStylesheet(PALETTE_FONTS[paletteKey]);
    [section, shell].forEach((el) => {
      if (!el) return;
      el.style.setProperty("--shader-accent", pal.accent);
      el.style.setProperty("--shader-accent-2", pal.accent2);
      el.style.setProperty("--shader-ink-on-accent", pal.inkOnAccent);
      el.style.setProperty("--shader-font", pal.fontDisplay);
      el.style.setProperty("--shader-weight", pal.fontWeight);
      el.style.setProperty("--shader-tracking", pal.fontTracking);
    });
  };

  const studio = createShaderStudio(stage, {
    onStatus: (text) => {
      if (statusPill) statusPill.textContent = text;
    },
  });
  applyShaderTheme(state.shaderPalette);

  document.querySelectorAll("[data-shader-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-shader-preset]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      const preset = btn.dataset.shaderPreset;
      const meta = PRESET_META[preset] || PRESET_META.nebula;
      state.shaderPreset = preset;
      state.shaderPresetLabel = meta.label;
      if (titleEl) titleEl.innerHTML = meta.titleHtml;
      if (subEl) subEl.textContent = meta.sub;
      if (miniCta) miniCta.textContent = meta.cta;
      studio.updateConfig({ preset });
    });
  });

  document.querySelectorAll("[data-shader-palette]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-shader-palette]").forEach((b) => b.classList.remove("is-active"));
      btn.classList.add("is-active");
      state.shaderPalette = btn.dataset.shaderPalette;
      applyShaderTheme(state.shaderPalette);
      studio.updateConfig({ palette: state.shaderPalette });
    });
  });

  const speedInput = document.getElementById("shader-speed");
  speedInput?.addEventListener("input", () => {
    state.shaderSpeed = parseFloat(speedInput.value);
    document.getElementById("shader-speed-val").textContent = `${state.shaderSpeed.toFixed(1)}×`;
    studio.updateConfig({ speed: state.shaderSpeed });
  });

  const intInput = document.getElementById("shader-intensity");
  intInput?.addEventListener("input", () => {
    state.shaderIntensity = parseFloat(intInput.value);
    document.getElementById("shader-intensity-val").textContent = state.shaderIntensity.toFixed(2);
    studio.updateConfig({ intensity: state.shaderIntensity });
  });

  const ptrBtn = document.getElementById("shader-pointer-btn");
  ptrBtn?.addEventListener("click", () => {
    state.shaderPointer = !state.shaderPointer;
    ptrBtn.classList.toggle("is-active", state.shaderPointer);
    ptrBtn.setAttribute("aria-pressed", String(state.shaderPointer));
    ptrBtn.textContent = `Pointer Reactive: ${state.shaderPointer ? "ON" : "OFF"}`;
    studio.updateConfig({ pointerReactive: state.shaderPointer });
  });
}

/* ============================================================================
   7C. CHAPTER 07: LIVING WEBSITE CONCEPTS (Filter + 3D Pointer Tilt)
   ============================================================================ */
function initConceptsShowcase() {
  // Ensure Syne is loaded for the MAISON KŌRO fashion editorial split typography
  ensureStylesheet("https://fonts.googleapis.com/css2?family=Syne:wght@700;800&display=swap");

  const filterBtns = document.querySelectorAll("[data-concept-filter]");
  const cards = document.querySelectorAll("#concepts-grid .concept-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cat = btn.dataset.conceptFilter;
      const flipState = Flip.getState(cards);
      filterBtns.forEach((b) => b.classList.toggle("is-active", b === btn));
      cards.forEach((c) => {
        const show = cat === "all" || c.dataset.conceptCat === cat;
        c.classList.toggle("is-hidden", !show);
      });
      Flip.from(flipState, {
        duration: prefersReduced() ? 0 : 0.42,
        ease: "power3.inOut",
        stagger: 0.03,
        absoluteOnLeave: true,
        onComplete: () => ScrollTrigger.refresh(),
      });
    });
  });

  // Subtle GPU 3D perspective tilt on spatial concept cards (desktop fine pointer only)
  const fine = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
  if (fine.matches) {
    document.querySelectorAll("[data-tilt-card]").forEach((card) => {
      const preview = card.querySelector(".concept-preview");
      if (!preview) return;
      card.addEventListener("pointermove", (e) => {
        const r = preview.getBoundingClientRect();
        const rx = ((e.clientY - r.top) / r.height - 0.5) * -8;
        const ry = ((e.clientX - r.left) / r.width - 0.5) * 8;
        gsap.to(preview, {
          rotateX: rx,
          rotateY: ry,
          transformPerspective: 850,
          duration: 0.32,
          ease: "power3.out",
          overwrite: "auto",
        });
      });
      card.addEventListener("pointerleave", () => {
        gsap.to(preview, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.55,
          ease: "power3.out",
          overwrite: "auto",
        });
      });
    });
  }
}

/* ============================================================================
   7D. UNIVERSAL 4-AGENT INSTALLER SWITCHER (Antigravity / Claude / Codex / Cursor)
   ============================================================================ */
function initUniversalInstaller() {
  const btns = document.querySelectorAll("[data-install-agent]");
  const summaryEl = document.getElementById("install-agent-summary");
  const codeEl = document.getElementById("install-agent-code");
  const filesEl = document.getElementById("install-agent-files");
  const copyBtn = document.getElementById("copy-install-cmd-btn");
  if (!btns.length || !codeEl) return;

  const GUIDES = {
    antigravity: {
      summary:
        "Native Antigravity plugin — clone from GitHub (or unzip the kit) into your global plugins folder to activate all 12 skills, guardrails, and the motion-director agent immediately.",
      files: "Uses: kit/plugin.json · rules/AGENTS.md · agents/motion-director.md · skills/* (12)",
      code: `# Clone directly from GitHub
git clone --depth 1 https://github.com/freund-X/motioncraft.git /tmp/mc
cp -r /tmp/mc/kit ~/.gemini/config/plugins/motion-craft

# Or Windows PowerShell (from downloaded .zip)
Expand-Archive motion-craft-kit.zip "$env:USERPROFILE\\.gemini\\config\\plugins\\motion-craft" -Force`,
    },
    claude: {
      summary:
        "Claude Code native support — includes .claude-plugin/plugin.json, CLAUDE.md guardrails, all 12 SKILL.md skills, and the motion-director subagent.",
      files: "Uses: kit/.claude-plugin/plugin.json · CLAUDE.md · skills/* (12) · agents/motion-director.md",
      code: `# Clone & install into your project
git clone --depth 1 https://github.com/freund-X/motioncraft.git /tmp/mc
cp /tmp/mc/kit/CLAUDE.md ./CLAUDE.md
mkdir -p .claude && cp -r /tmp/mc/kit/skills /tmp/mc/kit/agents .claude/`,
    },
    codex: {
      summary:
        "OpenAI Codex CLI reads root AGENTS.md automatically and discovers every SKILL.md inside .agents/skills/ or ~/.codex/skills/.",
      files: "Uses: kit/AGENTS.md · skills/* (12 modular SKILL.md folders + examples)",
      code: `# Per-project (works in any Git repo)
git clone --depth 1 https://github.com/freund-X/motioncraft.git /tmp/mc
cp /tmp/mc/kit/AGENTS.md ./AGENTS.md
mkdir -p .agents/skills && cp -r /tmp/mc/kit/skills/* .agents/skills/

# Or install globally: mkdir -p ~/.codex/skills && cp -r /tmp/mc/kit/skills/* ~/.codex/skills/`,
    },
    grokbuild: {
      summary:
        "Grok Build reads AGENTS.md at your project root and can reference every SKILL.md recipe and example file on demand.",
      files: "Uses: kit/AGENTS.md · skills/* (12 modular recipes + React/Vanilla examples)",
      code: `# Clone & drop into your project workspace
git clone --depth 1 https://github.com/freund-X/motioncraft.git /tmp/mc
cp /tmp/mc/kit/AGENTS.md ./AGENTS.md
mkdir -p .agents/skills && cp -r /tmp/mc/kit/skills/* .agents/skills/

# Then prompt: "Follow design-blueprint-first and build our hero with GSAP + Lenis"`,
    },
  };

  let activeKey = "antigravity";
  const render = () => {
    const g = GUIDES[activeKey] || GUIDES.antigravity;
    btns.forEach((b) => {
      const match = b.dataset.installAgent === activeKey;
      b.classList.toggle("is-active", match);
      b.setAttribute("aria-selected", String(match));
    });
    if (summaryEl) summaryEl.textContent = g.summary;
    if (codeEl) codeEl.textContent = g.code;
    if (filesEl) filesEl.textContent = g.files;
  };

  btns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeKey = btn.dataset.installAgent;
      render();
    });
  });

  copyBtn?.addEventListener("click", async () => {
    await navigator.clipboard?.writeText(codeEl.textContent);
    const labelMap = { antigravity: "Antigravity", claude: "Claude Code", codex: "Codex CLI", grokbuild: "Grok Build" };
    showToast(`Copied ${labelMap[activeKey] || activeKey} install commands!`);
  });

  render();
}

/* ============================================================================
   8. NATIVE <dialog> 2-TAB RECIPE & UNIVERSAL AI PROMPT INSPECTOR
   ============================================================================ */
function initRecipeDrawer() {
  const dialog = document.getElementById("recipe-dialog");
  if (!dialog) return;
  const titleEl = document.getElementById("recipe-dialog-title");
  const badgeEl = document.getElementById("recipe-dialog-badge");
  const notesEl = document.getElementById("recipe-dialog-notes");
  const codeEl = document.getElementById("recipe-dialog-code");
  const copyBtn = document.getElementById("copy-recipe-code-btn");
  const tabBtns = document.querySelectorAll("[data-drawer-tab]");

  let activeRecipe = null;
  let activeTab = "code"; // "code" | "prompt"

  const renderDrawerTab = () => {
    if (!activeRecipe) return;
    tabBtns.forEach((b) => {
      const isMatch = b.dataset.drawerTab === activeTab;
      b.classList.toggle("is-active", isMatch);
      b.setAttribute("aria-selected", String(isMatch));
    });
    if (activeTab === "prompt") {
      codeEl.textContent = activeRecipe.prompt || activeRecipe.code;
      copyBtn.textContent = "Copy Universal AI Prompt";
    } else {
      codeEl.textContent = activeRecipe.code;
      copyBtn.textContent = "Copy Code Snippet";
    }
  };

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeTab = btn.dataset.drawerTab;
      renderDrawerTab();
    });
  });

  document.querySelectorAll("[data-open-recipe]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeRecipe = getRecipeSnippet(btn.dataset.openRecipe, state);
      activeTab = btn.dataset.openTab === "prompt" ? "prompt" : "code";
      titleEl.textContent = activeRecipe.title;
      badgeEl.textContent = activeRecipe.badge;
      notesEl.textContent = activeRecipe.notes;
      renderDrawerTab();
      dialog.showModal();
    });
  });

  document.getElementById("close-recipe-btn")?.addEventListener("click", () => dialog.close());

  // Light dismiss on backdrop click
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });

  copyBtn?.addEventListener("click", async () => {
    await navigator.clipboard?.writeText(codeEl.textContent);
    showToast(activeTab === "prompt" ? "Antigravity prompt copied!" : "Recipe code copied!");
  });
}

/* ============================================================================
   2B. LIVE FONT-PAIRING SWITCHER + CUSTOM GOOGLE FONT LOADER
   ============================================================================ */
function initFontSwitcher() {
  const grid = document.getElementById("font-pairings-grid");
  const badge = document.getElementById("font-active-badge");
  const form = document.getElementById("custom-font-form");
  const input = document.getElementById("custom-font-input");
  const copyBtn = document.getElementById("copy-font-css-btn");
  if (!grid) return;

  let activePairing = FONT_PAIRINGS[0];

  // Render 6 curated studio pairing cards
  grid.innerHTML = "";
  const cards = FONT_PAIRINGS.map((p) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "font-card" + (p.id === activePairing.id ? " is-active" : "");
    btn.dataset.pairingId = p.id;
    btn.setAttribute("aria-pressed", String(p.id === activePairing.id));
    btn.innerHTML = `
      <span class="font-card__title">${p.name}</span>
      <span class="font-card__faces">${p.displayName} + ${p.bodyName}</span>
    `;
    grid.appendChild(btn);
    return btn;
  });

  const selectPairing = async (pairing, { animateHero = true, persist = true } = {}) => {
    activePairing = pairing;
    if (badge) badge.textContent = `LOADING ${pairing.displayName.toUpperCase()}...`;

    cards.forEach((c) => {
      const isMatch = c.dataset.pairingId === pairing.id;
      c.classList.toggle("is-active", isMatch);
      c.setAttribute("aria-pressed", String(isMatch));
    });

    await loadAndApplyPairing(pairing);

    state.fontPairingId = pairing.id;
    state.fontPairingName = `${pairing.name} (${pairing.displayName} + ${pairing.bodyName})`;
    state.fontCssExport = exportPairingCss(pairing);

    if (badge) badge.textContent = `${pairing.displayName} + ${pairing.bodyName}`;
    if (persist) {
      try {
        localStorage.setItem("awwwards_motion_font_pairing", JSON.stringify({
          id: pairing.id,
          customName: pairing.id.startsWith("custom:") ? pairing.displayName : null,
        }));
      } catch {}
    }

    // Motion-safe refresh: wait 1 frame for line-wrap reflow, re-split SplitText & refresh ScrollTrigger
    requestAnimationFrame(async () => {
      if (animateHero) {
        await playHeroReveal({ onlyHeadline: true });
      }
      ScrollTrigger.refresh();
    });
  };

  cards.forEach((btn) => {
    btn.addEventListener("click", () => {
      const pairing = FONT_PAIRINGS.find((p) => p.id === btn.dataset.pairingId);
      if (pairing) selectPairing(pairing);
    });
  });

  form?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const raw = input.value.trim();
    if (!raw) return;
    const base = FONT_PAIRINGS.find((p) => p.id === activePairing.id) || FONT_PAIRINGS[0];
    const customPairing = buildCustomGooglePairing(raw, base);
    await selectPairing(customPairing);
    showToast(`Loaded "${customPairing.displayName}" & refreshed SplitText`);
  });

  copyBtn?.addEventListener("click", async () => {
    await navigator.clipboard?.writeText(state.fontCssExport);
    showToast(`Copied ${activePairing.displayName} CSS tokens!`);
  });

  // Restore saved pairing if user chose one previously
  try {
    const saved = JSON.parse(localStorage.getItem("awwwards_motion_font_pairing") || "null");
    if (saved?.customName) {
      selectPairing(buildCustomGooglePairing(saved.customName, FONT_PAIRINGS[0]), { animateHero: false, persist: false });
    } else if (saved?.id) {
      const found = FONT_PAIRINGS.find((p) => p.id === saved.id);
      if (found && found.id !== FONT_PAIRINGS[0].id) {
        selectPairing(found, { animateHero: false, persist: false });
      }
    }
  } catch {}
}

/* ============================================================================
   BOOTSTRAP
   ============================================================================ */
initFoundation();
initMobileNav();
initClusterNav();
restoreSavedFontPairing();
initFontSwitcher();
initTypographyLab();
initEaseVisualizer();
initSmooothyPlayground();
initScrollChoreography();
initMicroInteractions();
/* ============================================================================
   7C2. CHAPTER 07: SPATIAL 2D WALL & 3D CARD ARC / EXPLODED LAYERS
   ============================================================================ */
function initSpatialLab() {
  const viewport = document.getElementById("spatial-wall-viewport");
  const hud = document.getElementById("spatial-hud");
  const driftBtn = document.getElementById("spatial-drift-btn");
  const resetBtn = document.getElementById("spatial-reset-btn");

  if (viewport) {
    let driftOn = true;
    const wall = mountSpatialWall(viewport, {
      onTelemetry: ({ x, y, drift }) => {
        if (hud) hud.textContent = `X: ${x} · Y: ${y} · ${drift ? "DRIFT ON" : "PAUSED"}`;
      },
    });
    driftBtn?.addEventListener("click", () => {
      driftOn = !driftOn;
      driftBtn.classList.toggle("is-active", driftOn);
      driftBtn.setAttribute("aria-pressed", String(driftOn));
      driftBtn.textContent = `Auto-Drift: ${driftOn ? "ON" : "OFF"}`;
      wall?.setAutoDrift(driftOn);
    });
    resetBtn?.addEventListener("click", () => wall?.resetView());
  }

  initArcAndExplodeLab();
}

/* ============================================================================
   7D. TEMPLATES-FIRST GALLERY (Filter + Live Search + Prompt Copy/Inspect)
   ============================================================================ */
function initTemplatesGallery() {
  const grid = document.getElementById("templates-grid");
  if (!grid) return;
  const cards = Array.from(grid.querySelectorAll("[data-tpl-card]"));
  const filterBtns = Array.from(document.querySelectorAll("[data-tpl-filter]"));
  const searchInput = document.getElementById("template-search");
  const countEl = document.getElementById("template-count");
  const dialog = document.getElementById("recipe-dialog");
  const promptCache = new Map();

  let activeCat = "all";

  const applyFilter = () => {
    const q = (searchInput?.value || "").trim().toLowerCase();
    let shown = 0;
    cards.forEach((card) => {
      const catMatch = activeCat === "all" || card.dataset.category === activeCat;
      const hay = `${card.dataset.search || ""} ${card.textContent || ""}`.toLowerCase();
      const qMatch = !q || hay.includes(q);
      const show = catMatch && qMatch;
      card.hidden = !show;
      if (show) shown += 1;
    });
    if (countEl) countEl.textContent = `${shown} shown`;
  };

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCat = btn.dataset.tplFilter || "all";
      filterBtns.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-selected", String(on));
      });
      applyFilter();
    });
  });

  searchInput?.addEventListener("input", applyFilter);

  const loadTemplatePrompt = async (slug) => {
    if (promptCache.has(slug)) return promptCache.get(slug);
    try {
      const res = await fetch(`./templates/${slug}/PROMPT.md`, { cache: "no-store" });
      if (res.ok) {
        const text = await res.text();
        promptCache.set(slug, text);
        return text;
      }
    } catch {}
    return `See ./templates/${slug}/PROMPT.md for the full Motion Craft prompt.`;
  };

  grid.querySelectorAll("[data-copy-tpl]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const slug = btn.dataset.copyTpl;
      const text = await loadTemplatePrompt(slug);
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied ${slug} AI prompt!`);
      } catch {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast(`Copied ${slug} AI prompt!`);
      }
    });
  });

  grid.querySelectorAll("[data-inspect-tpl]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const slug = btn.dataset.inspectTpl;
      const text = await loadTemplatePrompt(slug);
      if (!dialog) return;
      const badge = document.getElementById("recipe-dialog-badge");
      const title = document.getElementById("recipe-dialog-title");
      const notes = document.getElementById("recipe-dialog-notes");
      const code = document.getElementById("recipe-dialog-code");
      const copyBtn = document.getElementById("copy-recipe-code-btn");
      if (badge) badge.textContent = `TEMPLATE · ${slug.toUpperCase()}`;
      if (title) title.textContent = `${slug} — Universal AI Prompt`;
      if (notes) notes.textContent = `Direct recreation & remix prompt loaded from templates/${slug}/PROMPT.md.`;
      if (code) code.textContent = text;
      if (copyBtn) copyBtn.textContent = "Copy Prompt";
      if (typeof dialog.showModal === "function") dialog.showModal();
      else dialog.setAttribute("open", "");
    });
  });

  applyFilter();
}

initTemplatesGallery();
initShaderLab();
initSpatialLab();
initSignatureThemes();
initExtraConcepts();
initConceptsShowcase();
initUniversalInstaller();
initRecipeDrawer();

document.getElementById("replay-preloader-btn")?.addEventListener("click", () => runPreloader({ force: true }));
document.getElementById("replay-hero-lines-btn")?.addEventListener("click", () => playHeroReveal({ onlyHeadline: true }));

runPreloader();
