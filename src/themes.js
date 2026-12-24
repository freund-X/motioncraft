import gsap from "gsap";
import { ensureStylesheet } from "./fonts.js";

const prefersReduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ============================================================================
   1. KISSA GROOVE — 3D Vinyl LP Listening Bar Crate (original archival theme)
   ============================================================================ */
const VINYL_CATALOG = [
  {
    id: "midnight-kissa",
    catNo: "KG-014",
    genre: "jazz",
    genreLabel: "Jazz",
    title: "Midnight Kissa",
    jpTitle: "深夜の喫茶",
    artist: "Haru Sato Quartet",
    year: "1974",
    rpm: "33⅓ RPM",
    pressing: "180g Virgin Vinyl · Half-Speed Master",
    labelColor: "#C83E2B",
    spineBg: "#231E26",
    cover: "./assets/images/vinyl-01-midnight-kissa.jpg",
    notes:
      "Recorded live on a single ribbon mic in a six-seat Jinbōchō listening bar. Warm horn saturation meets brushed snare restraint.",
    sideA: ["A1. Red Lacquer Counter (5:12)", "A2. Rain on Paper Shoji (6:40)", "A3. Last Tram to Kanda (4:58)"],
    sideB: ["B1. Warm Brass Echo (7:04)", "B2. Vermilion Sun Disc (5:31)"],
  },
  {
    id: "velvet-horizon",
    catNo: "KG-021",
    genre: "ambient",
    genreLabel: "Ambient",
    title: "Velvet Horizon",
    jpTitle: "藍色の砂丘",
    artist: "Mina Takahashi",
    year: "1979",
    rpm: "33⅓ RPM",
    pressing: "180g Clear Indigo · First Japanese Press",
    labelColor: "#1F3FB0",
    spineBg: "#182442",
    cover: "./assets/images/vinyl-02-velvet-horizon.svg",
    notes:
      "Tape-looped Rhodes chords drifting across analog horizon tones. Engineered for late-night spatial listening with wide stereo separation.",
    sideA: ["A1. Cobalt Dune I (8:18)", "A2. Amber Rim Study (6:05)"],
    sideB: ["B1. Drift Over Salt (9:42)", "B2. Quiet Latitude (4:49)"],
  },
  {
    id: "tokyo-rain",
    catNo: "KG-033",
    genre: "soul",
    genreLabel: "Soul",
    title: "Tokyo Rain",
    jpTitle: "雨の渋谷",
    artist: "Ren & The Glass Room",
    year: "1983",
    rpm: "45 RPM",
    pressing: "Double LP · 180g Heavyweight Gatefold",
    labelColor: "#0E7A67",
    spineBg: "#132926",
    cover: "./assets/images/vinyl-03-tokyo-rain.svg",
    notes:
      "Wet-asphalt basslines, clavinet shimmer, and velvet vocal harmonies captured through vintage Neve preamps at midnight.",
    sideA: ["A1. Neon Through Ribbed Glass (4:36)", "A2. Crossing at 2AM (5:02)", "A3. Emerald Canopy (4:18)"],
    sideB: ["B1. Slow Taxi Home (6:15)", "B2. Afterglow FM (5:48)"],
  },
  {
    id: "solar-echo",
    catNo: "KG-042",
    genre: "electronic",
    genreLabel: "Electronic",
    title: "Solar Echo",
    jpTitle: "真鍮の残響",
    artist: "Kōhei Morita",
    year: "1987",
    rpm: "33⅓ RPM",
    pressing: "180g Basalt Black · Direct-to-Disc",
    labelColor: "#B5893D",
    spineBg: "#1F1B17",
    cover: "./assets/images/vinyl-04-solar-echo.svg",
    notes:
      "Brass horn resonances sampled directly into early modular delay banks, pressed without digital limiting for stark dynamic relief.",
    sideA: ["A1. Acoustic Horn (6:11)", "A2. Basalt Ripple (5:27)"],
    sideB: ["B1. Chiaroscuro Pulse (7:33)", "B2. Zero Decay (6:02)"],
  },
  {
    id: "travertine-studies",
    catNo: "KG-051",
    genre: "ambient",
    genreLabel: "Ambient",
    title: "Travertine Studies",
    jpTitle: "石の静寂",
    artist: "Sora Ensemble",
    year: "1976",
    rpm: "33⅓ RPM",
    pressing: "180g Bone Cream · Obi Strip Edition",
    labelColor: "#9D7A54",
    spineBg: "#332B24",
    cover: "./assets/images/slide-01-architecture.jpg",
    notes:
      "Natural atrium acoustics mapped with solo cello and wooden marimba. Six-second stone decay tail woven into every bar.",
    sideA: ["A1. Atrium Morning (6:52)", "A2. Slanted Sunbeam (5:44)"],
    sideB: ["B1. Limestone Step (7:15)", "B2. Dusk Gallery (5:08)"],
  },
  {
    id: "chrome-nocturne",
    catNo: "KG-058",
    genre: "electronic",
    genreLabel: "Electronic",
    title: "Chrome Nocturne",
    jpTitle: "銀色の夜想曲",
    artist: "Yuki Araki",
    year: "1985",
    rpm: "45 RPM",
    pressing: "180g Silver Splatter · Numbered /500",
    labelColor: "#5C6B7A",
    spineBg: "#1B1F25",
    cover: "./assets/images/slide-02-chrome.jpg",
    notes:
      "FM synthesis sharpened to mirror chrome edges — liquid arpeggios layered over crisp analog LinnDrum grooves.",
    sideA: ["A1. Mercury Arc (4:50)", "A2. Liquid Reflection (5:22)"],
    sideB: ["B1. Cold Filament (6:14)", "B2. Steel Dawn (4:38)"],
  },
  {
    id: "prism-sessions",
    catNo: "KG-064",
    genre: "jazz",
    genreLabel: "Jazz",
    title: "Prism Sessions",
    jpTitle: "分光の記録",
    artist: "Nori Quartet",
    year: "1978",
    rpm: "33⅓ RPM",
    pressing: "180g Audiophile Pressing · Stereo",
    labelColor: "#2D5F9A",
    spineBg: "#1C2433",
    cover: "./assets/images/slide-05-prisms.jpg",
    notes:
      "Post-bop harmony refracted through vibraphone and Fender Rhodes. Warm tape hiss preserved intentionally.",
    sideA: ["A1. Amber Angle (5:40)", "A2. Cobalt Refraction (6:18)"],
    sideB: ["B1. Dual Spectrum (7:02)", "B2. Closing Chord (4:12)"],
  },
  {
    id: "quiet-glass",
    catNo: "KG-070",
    genre: "soul",
    genreLabel: "Soul",
    title: "Quiet Glass",
    jpTitle: "静かな硝子",
    artist: "Aoi & Trio",
    year: "1981",
    rpm: "33⅓ RPM",
    pressing: "180g Warm Plaster · Remastered 2026",
    labelColor: "#B06D43",
    spineBg: "#2E251F",
    cover: "./assets/images/slide-04-botanical.jpg",
    notes:
      "Acoustic soul ballads bathed in gentle spring reverb. Intimate upright bass leads each track with calm, unhurried swing.",
    sideA: ["A1. Ribbed Vessel (4:16)", "A2. Tea at Five (5:05)"],
    sideB: ["B1. Linen Shadow (4:54)", "B2. Slow Evening (6:20)"],
  },
];

function initVinylCrate() {
  const root = document.getElementById("vinyl-stage");
  const shelf = document.getElementById("vinyl-shelf");
  const tabsWrap = document.getElementById("vinyl-genre-tabs");
  const tabsInd = document.getElementById("vinyl-tabs-ind");
  const captionTitle = document.getElementById("vinyl-caption-title");
  const captionJp = document.getElementById("vinyl-caption-jp");
  const captionMeta = document.getElementById("vinyl-caption-meta");
  const prevBtn = document.getElementById("vinyl-prev");
  const nextBtn = document.getElementById("vinyl-next");
  const inspectBtn = document.getElementById("vinyl-inspect-btn");
  const counterEl = document.getElementById("vinyl-counter");

  // Detail modal sheet with SVG ink-bleed reveal
  const detailSheet = document.getElementById("vinyl-detail-sheet");
  const detailBackdrop = detailSheet?.querySelector("[data-vinyl-close]");
  const detailClose = document.getElementById("vinyl-detail-close");
  const detailTitle = document.getElementById("vinyl-detail-title");
  const detailJp = document.getElementById("vinyl-detail-jp");
  const detailArtist = document.getElementById("vinyl-detail-artist");
  const detailSpecs = document.getElementById("vinyl-detail-specs");
  const detailNotes = document.getElementById("vinyl-detail-notes");
  const detailTracks = document.getElementById("vinyl-detail-tracks");
  const detailCoverImg = document.getElementById("vinyl-detail-cover-img");
  const inkCircles = detailSheet ? Array.from(detailSheet.querySelectorAll("#vinyl-ink-mask circle")) : [];

  if (!root || !shelf) return;

  let activeIndex = 0;
  let activeGenre = "all";
  let isDetailOpen = false;
  let pointerStartX = null;

  // Build 3D LP sleeve prisms
  const sleeveEls = VINYL_CATALOG.map((lp, idx) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "lp-sleeve";
    el.dataset.lpIndex = String(idx);
    el.dataset.genre = lp.genre;
    el.setAttribute("aria-label", `${lp.title} by ${lp.artist} (${lp.year})`);
    el.style.setProperty("--label-color", lp.labelColor);
    el.style.setProperty("--spine-bg", lp.spineBg);

    el.innerHTML = `
      <span class="lp-disc" aria-hidden="true">
        <span class="lp-disc__grooves"></span>
        <span class="lp-disc__label">
          <span class="lp-disc__spindle"></span>
        </span>
      </span>
      <span class="lp-face lp-face--spine" aria-hidden="true">
        <span class="lp-spine__dot"></span>
        <span class="lp-spine__title">${lp.title}</span>
        <span class="lp-spine__cat">${lp.catNo}</span>
      </span>
      <span class="lp-face lp-face--cover" aria-hidden="true">
        <img src="${lp.cover}" alt="${lp.title} vinyl cover" loading="lazy" />
        <span class="lp-cover__sheen"></span>
      </span>
    `;

    el.addEventListener("click", () => {
      if (idx === activeIndex) {
        openDetail(lp);
      } else {
        setActive(idx);
      }
    });

    shelf.appendChild(el);
    return el;
  });

  const positionIndicator = (btn) => {
    if (!tabsInd || !tabsWrap || !btn) return;
    const wrapRect = tabsWrap.getBoundingClientRect();
    const btnRect = btn.getBoundingClientRect();
    const x = btnRect.left - wrapRect.left;
    tabsInd.style.width = `${btnRect.width}px`;
    tabsInd.style.transform = `translate3d(${x}px, 0, 0)`;
  };

  const updateCaption = (lp) => {
    if (captionTitle) {
      if (!prefersReduced()) {
        gsap.fromTo(
          [captionTitle, captionJp],
          { yPercent: 105, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power3.out", overwrite: "auto" }
        );
      }
      captionTitle.textContent = lp.title;
    }
    if (captionJp) captionJp.textContent = `${lp.jpTitle} · ${lp.artist}`;
    if (captionMeta) captionMeta.textContent = `${lp.catNo} · ${lp.genreLabel.toUpperCase()} · ${lp.year} · ${lp.rpm}`;
    if (counterEl) {
      counterEl.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(VINYL_CATALOG.length).padStart(2, "0")}`;
    }
  };

  const layoutShelf = () => {
    const isNarrow = window.innerWidth <= 720;
    const spineGap = isNarrow ? 34 : 52;
    const heroPad = isNarrow ? 112 : 168;

    sleeveEls.forEach((el, idx) => {
      const diff = idx - activeIndex;
      const absDiff = Math.abs(diff);
      const lp = VINYL_CATALOG[idx];
      const matches = activeGenre === "all" || lp.genre === activeGenre;

      el.classList.toggle("is-active", idx === activeIndex);
      el.classList.toggle("is-dimmed", !matches);
      el.dataset.cursorZone = idx === activeIndex ? "OPEN 盤面" : "SELECT LP";

      let tx = 0;
      let tz = 0;
      let ry = 0;
      let rz = 0;

      if (diff === 0) {
        tx = isNarrow ? -14 : -26;
        tz = 90;
        ry = -86;
        rz = -1.8;
      } else {
        const sign = Math.sign(diff);
        tx = sign * (heroPad + (absDiff - 1) * spineGap);
        tz = -absDiff * 24;
        ry = sign * 8;
        rz = 0;
      }

      const shade = diff === 0 ? 0 : Math.min(0.42, absDiff * 0.1 + (matches ? 0 : 0.25));
      el.style.setProperty("--shade", String(shade));
      el.style.zIndex = String(100 - absDiff * 6);
      el.style.transform = `translate3d(${tx}px, 0, ${tz}px) rotateY(${ry}deg) rotateZ(${rz}deg)`;
      el.style.opacity = absDiff > (isNarrow ? 3 : 5) ? "0" : matches ? "1" : "0.42";
    });
  };

  const setActive = (idx) => {
    const count = VINYL_CATALOG.length;
    activeIndex = ((idx % count) + count) % count;
    layoutShelf();
    updateCaption(VINYL_CATALOG[activeIndex]);
  };

  const openDetail = (lp) => {
    if (!detailSheet || isDetailOpen) return;
    isDetailOpen = true;

    if (detailTitle) detailTitle.textContent = lp.title;
    if (detailJp) detailJp.textContent = `${lp.jpTitle} · ${lp.catNo}`;
    if (detailArtist) detailArtist.textContent = `${lp.artist} · ${lp.year}`;
    if (detailSpecs) detailSpecs.textContent = `${lp.rpm} · ${lp.pressing}`;
    if (detailNotes) detailNotes.textContent = lp.notes;
    if (detailCoverImg) {
      detailCoverImg.setAttribute("href", lp.cover);
      detailCoverImg.setAttribute("xlink:href", lp.cover);
    }
    if (detailTracks) {
      const aItems = lp.sideA.map((t) => `<li>${t}</li>`).join("");
      const bItems = lp.sideB.map((t) => `<li>${t}</li>`).join("");
      detailTracks.innerHTML = `
        <div><strong>SIDE A</strong><ul>${aItems}</ul></div>
        <div><strong>SIDE B</strong><ul>${bItems}</ul></div>
      `;
    }

    detailSheet.classList.add("is-open");
    detailSheet.setAttribute("aria-hidden", "false");
    detailSheet.removeAttribute("inert");

    const targets = [190, 170, 165, 175, 220];
    if (prefersReduced()) {
      inkCircles.forEach((c, i) => c.setAttribute("r", String(targets[i] ?? 220)));
      gsap.set(detailSheet, { opacity: 1 });
    } else {
      inkCircles.forEach((c) => c.setAttribute("r", "0"));
      gsap.fromTo(detailSheet, { opacity: 0 }, { opacity: 1, duration: 0.28, ease: "power2.out" });
      inkCircles.forEach((c, i) => {
        gsap.to(c, {
          attr: { r: targets[i] ?? 220 },
          duration: 0.92,
          delay: 0.08 + i * 0.065,
          ease: "power3.out",
        });
      });
      gsap.fromTo(
        detailSheet.querySelectorAll("[data-vinyl-reveal]"),
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.055, delay: 0.1, ease: "power3.out" }
      );
    }
  };

  const closeDetail = () => {
    if (!detailSheet || !isDetailOpen) return;
    isDetailOpen = false;
    const finish = () => {
      detailSheet.classList.remove("is-open");
      detailSheet.setAttribute("aria-hidden", "true");
      detailSheet.setAttribute("inert", "");
    };
    if (prefersReduced()) {
      finish();
      return;
    }
    gsap.to(detailSheet, { opacity: 0, duration: 0.22, ease: "power2.in", onComplete: finish });
  };

  // Genre filter tabs
  const genreBtns = Array.from(tabsWrap?.querySelectorAll("[data-vinyl-genre]") || []);
  genreBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeGenre = btn.dataset.vinylGenre || "all";
      genreBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      positionIndicator(btn);
      if (activeGenre === "all") {
        layoutShelf();
      } else {
        const firstMatch = VINYL_CATALOG.findIndex((lp) => lp.genre === activeGenre);
        if (firstMatch >= 0) setActive(firstMatch);
        else layoutShelf();
      }
    });
  });

  prevBtn?.addEventListener("click", () => setActive(activeIndex - 1));
  nextBtn?.addEventListener("click", () => setActive(activeIndex + 1));
  inspectBtn?.addEventListener("click", () => openDetail(VINYL_CATALOG[activeIndex]));
  detailBackdrop?.addEventListener("click", closeDetail);
  detailClose?.addEventListener("click", closeDetail);

  // User-gesture-only procedural Web Audio API warm listening-bar lo-fi chord & soft vinyl dust
  const audioBtn = document.getElementById("vinyl-audio-btn");
  let audioCtx = null;
  let masterGain = null;
  let isPlayingTone = false;

  const stopAudio = () => {
    isPlayingTone = false;
    if (audioBtn) {
      audioBtn.classList.remove("is-playing");
      audioBtn.setAttribute("aria-pressed", "false");
      audioBtn.textContent = "♪ Lo-Fi Tone: OFF";
    }
    try {
      if (audioCtx && masterGain) {
        const now = audioCtx.currentTime;
        masterGain.gain.cancelScheduledValues(now);
        masterGain.gain.setTargetAtTime(0.0001, now, 0.08);
        const ctxToClose = audioCtx;
        audioCtx = null;
        masterGain = null;
        setTimeout(() => ctxToClose.close?.().catch(() => {}), 320);
      }
    } catch {}
  };

  const startAudio = () => {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
      masterGain = audioCtx.createGain();
      masterGain.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      masterGain.gain.exponentialRampToValueAtTime(0.07, audioCtx.currentTime + 0.45);
      masterGain.connect(audioCtx.destination);

      // Warm Rhodes-like Fmaj9 chord (soft sine + gentle lowpass)
      const filter = audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.value = 620;
      filter.connect(masterGain);

      [174.61, 220.0, 261.63, 329.63, 392.0].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = i % 2 === 0 ? "sine" : "triangle";
        osc.frequency.value = freq;
        osc.detune.value = (i - 2) * 3.5;
        g.gain.value = i === 0 ? 0.24 : 0.14;
        osc.connect(g);
        g.connect(filter);
        osc.start();
      });

      // Soft filtered vinyl dust floor
      const bufSize = audioCtx.sampleRate * 2;
      const noiseBuf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      const data = noiseBuf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = Math.random() > 0.996 ? (Math.random() * 2 - 1) * 0.4 : (Math.random() * 2 - 1) * 0.015;
      }
      const noise = audioCtx.createBufferSource();
      noise.buffer = noiseBuf;
      noise.loop = true;
      const nFilter = audioCtx.createBiquadFilter();
      nFilter.type = "bandpass";
      nFilter.frequency.value = 1800;
      nFilter.Q.value = 0.8;
      const nGain = audioCtx.createGain();
      nGain.gain.value = 0.18;
      noise.connect(nFilter);
      nFilter.connect(nGain);
      nGain.connect(masterGain);
      noise.start();

      isPlayingTone = true;
      if (audioBtn) {
        audioBtn.classList.add("is-playing");
        audioBtn.setAttribute("aria-pressed", "true");
        audioBtn.textContent = "♪ Lo-Fi Tone: ON";
      }
    } catch {
      stopAudio();
    }
  };

  audioBtn?.addEventListener("click", () => {
    if (isPlayingTone) stopAudio();
    else startAudio();
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && isPlayingTone) stopAudio();
  });

  // Horizontal swipe / drag on shelf
  shelf.addEventListener("pointerdown", (e) => {
    pointerStartX = e.clientX;
  });
  shelf.addEventListener("pointerup", (e) => {
    if (pointerStartX === null) return;
    const dx = e.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(dx) > 42) {
      setActive(activeIndex + (dx < 0 ? 1 : -1));
    }
  });

  // Keyboard navigation
  root.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isDetailOpen) {
      e.preventDefault();
      closeDetail();
    } else if (!isDetailOpen && e.key === "ArrowRight") {
      setActive(activeIndex + 1);
    } else if (!isDetailOpen && e.key === "ArrowLeft") {
      setActive(activeIndex - 1);
    }
  });

  window.addEventListener("resize", () => {
    layoutShelf();
    const activeTab = genreBtns.find((b) => b.classList.contains("is-active"));
    if (activeTab) positionIndicator(activeTab);
  });

  // Initial render
  setActive(0);
  requestAnimationFrame(() => {
    const firstTab = genreBtns.find((b) => b.classList.contains("is-active"));
    if (firstTab) positionIndicator(firstTab);
  });
}

/* ============================================================================
   2. UMBER & STEAM — Ceremonial Espresso Spiral & Orbital Origin Ring
   ============================================================================ */
const COFFEE_ORIGINS = [
  { id: "sidamo", name: "Sidamo", note: "Jasmine & Peach", roast: "Light Roast", tint: "#C9A27E", badgeBg: "#6E7F5A" },
  { id: "huila", name: "Huila", note: "Caramel & Cocoa", roast: "Medium Roast", tint: "#C48A5A", badgeBg: "#B66E41" },
  { id: "tarrazu", name: "Tarrazú", note: "Honey / Citrus", roast: "Medium-Light", tint: "#B89062", badgeBg: "#9C6E3B" },
  { id: "antioquia", name: "Antioquia", note: "Toffee & Almond", roast: "Medium-Dark", tint: "#9C7554", badgeBg: "#695543" },
  { id: "yirgacheffe", name: "Yirgacheffe", note: "Bergamot & Tea", roast: "Filter Roast", tint: "#D0AF88", badgeBg: "#4F6B6D" },
];

function initEspressoSpiral() {
  const stage = document.getElementById("spiral-stage");
  const canvas = document.getElementById("spiral-vortex-canvas");
  const scrubber = document.getElementById("spiral-scrubber");
  const progressReadout = document.getElementById("spiral-progress-val");
  const autoplayBtn = document.getElementById("spiral-autoplay-btn");
  const stageBtns = Array.from(document.querySelectorAll("[data-spiral-stage]"));

  const heroLayer = document.getElementById("spiral-hero-layer");
  const vortexWord = document.getElementById("spiral-mega-word");
  const calloutsLayer = document.getElementById("spiral-callouts");
  const ringLayer = document.getElementById("spiral-ring-layer");
  const ringTrack = document.getElementById("spiral-ring-track");
  const dotsWrap = document.getElementById("spiral-dots");
  const lblLeft = document.getElementById("spiral-lbl-left");
  const lblRight = document.getElementById("spiral-lbl-right");
  const ringTitle = document.getElementById("spiral-active-name");
  const ringMeta = document.getElementById("spiral-active-meta");
  const tasteBtn = document.getElementById("spiral-taste-btn");

  if (!stage || !canvas) return;

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let cw = 800;
  let ch = 460;
  let isVisible = false;
  let rafId = null;
  let time = 0;

  let progress = 0;
  let activeOriginIdx = 1; // Default Huila · Caramel
  let isAutoPlaying = false;
  let autoTween = null;

  const resizeCanvas = () => {
    const r = stage.getBoundingClientRect();
    cw = Math.max(320, Math.round(r.width));
    ch = Math.max(360, Math.round(r.height));
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawVortex();
  };

  // Precomputed stable crema micro-bubbles
  const bubbles = Array.from({ length: 42 }, (_, i) => ({
    angle: (i / 42) * Math.PI * 2 + (i % 5) * 0.23,
    radiusFactor: 0.08 + ((i * 37) % 100) / 145,
    size: 1.5 + (i % 4) * 1.15,
    speed: 0.35 + (i % 7) * 0.08,
  }));

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const rangeLerp = (v, a, b) => clamp01((v - a) / (b - a));

  function drawVortex() {
    if (!ctx) return;
    const zoom = 1 + rangeLerp(progress, 0.16, 0.72) * 0.48;
    const vortexAlpha = clamp01(0.32 + rangeLerp(progress, 0.05, 0.34) * 0.68);
    const pourAlpha = 1 - rangeLerp(progress, 0.18, 0.42);
    const cx = cw * (progress < 0.32 ? 0.34 : 0.5 - (0.34 - 0.5) * 0);
    const shiftedCx = cw * (0.34 + (0.5 - 0.34) * rangeLerp(progress, 0.08, 0.36));
    const cy = ch * 0.54;
    const baseR = Math.min(cw, ch) * 0.46 * zoom;

    // Background blend from warm linen to deep espresso roast
    const roastBlend = rangeLerp(progress, 0.18, 0.48);
    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = roastBlend < 0.5 ? "#F3EDE4" : "#1C130E";
    ctx.fillRect(0, 0, cw, ch);

    if (roastBlend > 0.01) {
      const darkGrad = ctx.createRadialGradient(shiftedCx, cy, baseR * 0.06, shiftedCx, cy, Math.max(cw, ch) * 0.8);
      darkGrad.addColorStop(0, `rgba(62, 37, 22, ${roastBlend})`);
      darkGrad.addColorStop(0.55, `rgba(28, 19, 14, ${roastBlend})`);
      darkGrad.addColorStop(1, `rgba(18, 12, 9, ${roastBlend})`);
      ctx.fillStyle = darkGrad;
      ctx.fillRect(0, 0, cw, ch);
    }

    // Concentric crema cup & spiral vortex
    ctx.save();
    ctx.translate(shiftedCx, cy);
    ctx.globalAlpha = vortexAlpha;

    // Outer espresso rim glow
    const rim = ctx.createRadialGradient(0, 0, baseR * 0.15, 0, 0, baseR * 1.15);
    rim.addColorStop(0, "#D8A978");
    rim.addColorStop(0.32, "#A86C3F");
    rim.addColorStop(0.68, "#4A2C1B");
    rim.addColorStop(1, "rgba(28, 19, 14, 0)");
    ctx.fillStyle = rim;
    ctx.beginPath();
    ctx.arc(0, 0, baseR * 1.15, 0, Math.PI * 2);
    ctx.fill();

    // Logarithmic tiger-stripe crema arms
    const arms = 6;
    const spin = time * 0.38 + progress * 3.8;
    for (let a = 0; a < arms; a++) {
      ctx.beginPath();
      const baseAngle = (a / arms) * Math.PI * 2 + spin;
      for (let s = 0; s <= 44; s++) {
        const t = s / 44;
        const r = t * baseR * 0.98;
        const theta = baseAngle + t * 3.1;
        const x = Math.cos(theta) * r;
        const y = Math.sin(theta) * r * (0.86 + 0.14 * roastBlend);
        if (s === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = a % 2 === 0 ? "rgba(229, 184, 134, 0.56)" : "rgba(139, 94, 60, 0.52)";
      ctx.lineWidth = Math.max(2, (10 - (a % 2) * 3) * zoom);
      ctx.lineCap = "round";
      ctx.stroke();
    }

    // Floating crema micro-bubbles
    bubbles.forEach((b) => {
      const r = b.radiusFactor * baseR * 0.95;
      const th = b.angle + time * b.speed * 0.32 + progress * 2.2;
      ctx.fillStyle = "rgba(246, 224, 196, 0.48)";
      ctx.beginPath();
      ctx.arc(Math.cos(th) * r, Math.sin(th) * r * 0.9, b.size * (0.8 + zoom * 0.25), 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // Vertical glossy espresso stream (Stage 1)
    if (pourAlpha > 0.02) {
      ctx.save();
      ctx.globalAlpha = pourAlpha;
      const streamX = shiftedCx;
      const streamW = 14 + Math.sin(time * 5.2) * 2.2;
      const sg = ctx.createLinearGradient(streamX - streamW, 0, streamX + streamW, 0);
      sg.addColorStop(0, "rgba(38, 22, 14, 0.85)");
      sg.addColorStop(0.35, "rgba(176, 114, 68, 0.98)");
      sg.addColorStop(0.55, "rgba(232, 185, 132, 0.92)");
      sg.addColorStop(1, "rgba(32, 18, 12, 0.9)");
      ctx.fillStyle = sg;
      ctx.beginPath();
      ctx.roundRect(streamX - streamW * 0.5, 0, streamW, cy, 8);
      ctx.fill();
      ctx.restore();
    }
  }

  // Build orbital bag cards & vertical pagination dots
  const bagEls = COFFEE_ORIGINS.map((origin, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "spiral-bag";
    btn.setAttribute("aria-label", `${origin.name} — ${origin.note}`);
    btn.innerHTML = `
      <span class="spiral-bag__media">
        <img src="./assets/images/coffee-bag-studio.svg" alt="${origin.name} single-origin coffee bag" loading="lazy" />
        <span class="spiral-bag__label" style="background: ${origin.badgeBg};">
          <strong>${origin.name}</strong>
          <small>${origin.note}</small>
        </span>
      </span>
    `;
    btn.addEventListener("click", () => setActiveOrigin(idx));
    ringTrack?.appendChild(btn);
    return btn;
  });

  const dotBtns = COFFEE_ORIGINS.map((origin, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "spiral-dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", origin.name);
    dot.addEventListener("click", () => setActiveOrigin(idx));
    dotsWrap?.appendChild(dot);
    return dot;
  });

  const setActiveOrigin = (idx) => {
    const n = COFFEE_ORIGINS.length;
    activeOriginIdx = ((idx % n) + n) % n;
    const prevIdx = (activeOriginIdx - 1 + n) % n;
    const nextIdx = (activeOriginIdx + 1) % n;

    bagEls.forEach((el, i) => {
      let rel = i - activeOriginIdx;
      if (rel > n / 2) rel -= n;
      if (rel < -n / 2) rel += n;
      const abs = Math.abs(rel);
      const isNarrow = window.innerWidth <= 720;
      const xStep = isNarrow ? 118 : 208;
      const tx = rel * xStep;
      const ty = abs * (isNarrow ? 10 : 18);
      const sc = rel === 0 ? 1 : abs === 1 ? 0.78 : 0.6;
      const op = abs > 1 ? (isNarrow ? 0 : 0.25) : abs === 1 ? 0.86 : 1;

      el.classList.toggle("is-active", rel === 0);
      el.style.zIndex = String(40 - abs * 10);
      el.style.opacity = String(op);
      el.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${sc})`;
      el.style.pointerEvents = abs <= 1 ? "auto" : "none";
    });

    dotBtns.forEach((d, i) => {
      const on = i === activeOriginIdx;
      d.classList.toggle("is-active", on);
      d.setAttribute("aria-selected", String(on));
    });

    if (lblLeft) lblLeft.textContent = `${COFFEE_ORIGINS[prevIdx].name} · ${COFFEE_ORIGINS[prevIdx].note}`;
    if (lblRight) lblRight.textContent = `${COFFEE_ORIGINS[nextIdx].name} · ${COFFEE_ORIGINS[nextIdx].note}`;
    if (ringTitle) ringTitle.textContent = `${COFFEE_ORIGINS[activeOriginIdx].name} · ${COFFEE_ORIGINS[activeOriginIdx].note}`;
    if (ringMeta) ringMeta.textContent = `${COFFEE_ORIGINS[activeOriginIdx].roast} · Single Origin`;
  };

  const applyProgress = (p) => {
    progress = clamp01(p);
    if (scrubber) scrubber.value = String(Math.round(progress * 100));
    if (progressReadout) progressReadout.textContent = `${Math.round(progress * 100)}%`;

    // Stage 1 hero copy fade
    if (heroLayer) {
      const op = 1 - rangeLerp(progress, 0.14, 0.34);
      heroLayer.style.opacity = String(op);
      heroLayer.style.transform = `translate3d(0, ${-24 * (1 - op)}px, 0)`;
      heroLayer.style.pointerEvents = op > 0.2 ? "auto" : "none";
    }

    // Stage 2 hollow VORTEX mega word
    if (vortexWord) {
      const enter = rangeLerp(progress, 0.22, 0.42);
      const exit = 1 - rangeLerp(progress, 0.56, 0.72);
      const op = enter * exit;
      const sc = 0.88 + enter * 0.22;
      vortexWord.style.opacity = String(op);
      vortexWord.style.transform = `translate3d(-50%, -50%, 0) scale(${sc})`;
    }

    // Stage 3 radial tasting callouts
    if (calloutsLayer) {
      const enter = rangeLerp(progress, 0.48, 0.62);
      const exit = 1 - rangeLerp(progress, 0.72, 0.82);
      const op = enter * exit;
      calloutsLayer.style.opacity = String(op);
      calloutsLayer.style.transform = `scale(${0.86 + enter * 0.14})`;
    }

    // Stage 4 expanding circular iris clip-path revealing orbital ring
    if (ringLayer) {
      const iris = rangeLerp(progress, 0.72, 0.96);
      ringLayer.style.clipPath = `circle(${(iris * 130).toFixed(1)}% at 50% 50%)`;
      ringLayer.style.pointerEvents = iris > 0.6 ? "auto" : "none";
      ringLayer.style.visibility = iris > 0.01 ? "visible" : "hidden";
    }

    // Highlight closest stage button
    const activeStageIdx = progress < 0.28 ? 0 : progress < 0.54 ? 1 : progress < 0.75 ? 2 : 3;
    stageBtns.forEach((b, i) => b.classList.toggle("is-active", i === activeStageIdx));

    drawVortex();
  };

  const stageTargets = [0, 0.44, 0.64, 1];
  stageBtns.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      stopAutoPlay();
      const target = stageTargets[i] ?? 0;
      if (prefersReduced()) {
        applyProgress(target);
      } else {
        const proxy = { p: progress };
        gsap.to(proxy, {
          p: target,
          duration: 0.85,
          ease: "power3.inOut",
          onUpdate: () => applyProgress(proxy.p),
        });
      }
    });
  });

  scrubber?.addEventListener("input", () => {
    stopAutoPlay();
    applyProgress(parseFloat(scrubber.value) / 100);
  });

  const stopAutoPlay = () => {
    isAutoPlaying = false;
    autoTween?.kill();
    autoTween = null;
    if (autoplayBtn) {
      autoplayBtn.classList.remove("is-active");
      autoplayBtn.setAttribute("aria-pressed", "false");
      autoplayBtn.textContent = "Auto-Play Sequence";
    }
  };

  autoplayBtn?.addEventListener("click", () => {
    if (isAutoPlaying) {
      stopAutoPlay();
      return;
    }
    if (prefersReduced()) {
      applyProgress(progress > 0.9 ? 0 : 1);
      return;
    }
    isAutoPlaying = true;
    autoplayBtn.classList.add("is-active");
    autoplayBtn.setAttribute("aria-pressed", "true");
    autoplayBtn.textContent = "Pause Sequence";
    const startP = progress > 0.95 ? 0 : progress;
    const proxy = { p: startP };
    autoTween = gsap.to(proxy, {
      p: 1,
      duration: Math.max(1.2, (1 - startP) * 5.2),
      ease: "none",
      onUpdate: () => applyProgress(proxy.p),
      onComplete: stopAutoPlay,
    });
  });

  tasteBtn?.addEventListener("click", () => {
    setActiveOrigin(activeOriginIdx + 1);
  });

  // Pause vortex RAF when offscreen
  const loop = () => {
    if (!isVisible || prefersReduced()) {
      rafId = null;
      return;
    }
    time += 0.016;
    drawVortex();
    rafId = requestAnimationFrame(loop);
  };

  const io = new IntersectionObserver(
    ([entry]) => {
      isVisible = entry.isIntersecting;
      if (isVisible && !rafId && !prefersReduced()) {
        rafId = requestAnimationFrame(loop);
      }
    },
    { threshold: 0.05 }
  );
  io.observe(stage);

  window.addEventListener("resize", () => {
    resizeCanvas();
    setActiveOrigin(activeOriginIdx);
  });

  resizeCanvas();
  setActiveOrigin(activeOriginIdx);
  applyProgress(0);
}

/* ============================================================================
   3. EXTRA LIVING CONCEPTS (KINETA, NOCTURNE, AERO DRIFT)
   ============================================================================ */
export function initExtraConcepts() {
  // 1. KINETA — Hover-Inflate Mega-Typography
  const kinetaLetters = Array.from(document.querySelectorAll("[data-kineta-letter]"));
  if (kinetaLetters.length && !prefersReduced()) {
    kinetaLetters.forEach((letter, idx) => {
      letter.addEventListener("pointerenter", () => {
        gsap.to(letter, {
          scaleY: 1.4,
          scaleX: 0.86,
          y: -8,
          rotation: idx % 2 === 0 ? -4 : 4,
          color: "#c8ff3d",
          duration: 0.28,
          ease: "power3.out",
          overwrite: "auto",
        });
        [idx - 1, idx + 1].forEach((n) => {
          if (kinetaLetters[n]) {
            gsap.to(kinetaLetters[n], {
              scaleY: 1.18,
              y: -3,
              duration: 0.28,
              ease: "power3.out",
              overwrite: "auto",
            });
          }
        });
      });
      letter.addEventListener("pointerleave", () => {
        gsap.to(kinetaLetters, {
          scaleY: 1,
          scaleX: 1,
          y: 0,
          rotation: 0,
          color: "#111114",
          duration: 0.65,
          ease: "elastic.out(1, 0.55)",
          overwrite: "auto",
        });
      });
    });
  }

  // 2. NOCTURNE — Cursor Ink-Hole Spotlight Reveal
  const nocturne = document.querySelector("[data-nocturne-stage]");
  if (nocturne) {
    let hovered = false;
    nocturne.addEventListener("pointerenter", () => { hovered = true; });
    nocturne.addEventListener("pointermove", (e) => {
      const r = nocturne.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width) * 100;
      const y = ((e.clientY - r.top) / r.height) * 100;
      nocturne.style.setProperty("--spot-x", `${x.toFixed(1)}%`);
      nocturne.style.setProperty("--spot-y", `${y.toFixed(1)}%`);
    });
    nocturne.addEventListener("pointerleave", () => { hovered = false; });

    if (!prefersReduced()) {
      let t = 0;
      let active = false;
      const io = new IntersectionObserver(
        ([entry]) => {
          active = entry.isIntersecting;
          if (active) step();
        },
        { threshold: 0.1 }
      );
      const step = () => {
        if (!active) return;
        if (!hovered) {
          t += 0.015;
          const x = 50 + Math.cos(t) * 26;
          const y = 50 + Math.sin(t * 1.4) * 20;
          nocturne.style.setProperty("--spot-x", `${x.toFixed(1)}%`);
          nocturne.style.setProperty("--spot-y", `${y.toFixed(1)}%`);
        }
        requestAnimationFrame(step);
      };
      io.observe(nocturne);
    }
  }

  // 3. AERO DRIFT — Colorway Flood Switcher
  const aeroStage = document.querySelector("[data-aero-stage]");
  if (aeroStage) {
    const flood = aeroStage.querySelector(".concept-aero__flood");
    const shoe = aeroStage.querySelector(".concept-aero__shoe");
    const badge = aeroStage.querySelector("[data-aero-label]");
    const swatches = Array.from(aeroStage.querySelectorAll("[data-aero-color]"));

    swatches.forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const color = btn.dataset.aeroColor || "#D95B38";
        const label = btn.dataset.aeroName || "CLAY";
        swatches.forEach((s) => {
          const on = s === btn;
          s.classList.toggle("is-active", on);
          s.setAttribute("aria-pressed", String(on));
        });
        if (badge) badge.textContent = `AERO · ${label}`;
        aeroStage.style.setProperty("--aero-accent", color);

        if (flood) {
          flood.style.background = color;
          if (prefersReduced()) {
            aeroStage.style.background = color;
          } else {
            gsap.fromTo(
              flood,
              { scale: 0, opacity: 1 },
              {
                scale: 3.1,
                duration: 0.62,
                ease: "power3.out",
                onComplete: () => {
                  aeroStage.style.background = color;
                },
              }
            );
          }
        }
        if (shoe && !prefersReduced()) {
          gsap.fromTo(
            shoe,
            { y: 4, rotate: -6, scale: 0.96 },
            { y: -6, rotate: -10, scale: 1.03, duration: 0.58, ease: "elastic.out(1, 0.58)", overwrite: "auto" }
          );
        }
      });
    });
  }
}

export function initSignatureThemes() {
  ensureStylesheet(
    "https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,800&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,600;1,6..72,400&display=swap"
  );
  initVinylCrate();
  initEspressoSpiral();
}
