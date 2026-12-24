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
   2. YŪGEN TEA — Single-Estate Steep Atelier (100% original fine-tea theme)
   ============================================================================ */
const TEA_HARVESTS = [
  {
    id: "uji-gyokuro",
    name: "Uji Gyokuro",
    origin: "京都・宇治",
    elevation: "240m",
    temp: "60°C",
    time: "120s",
    flush: "Shade-Grown First Flush",
    lacquer: "#233B2E",
    liquor: "#BDD37A",
    liquorLabel: "Pale Jade Broth",
    notes: "Sweet Marine Umami · Bamboo Shoot · Jade Broth",
    bars: { umami: 0.94, floral: 0.56, body: 0.82 },
  },
  {
    id: "alishan-oolong",
    name: "Alishan Jin Xuan",
    origin: "阿里山",
    elevation: "1,400m",
    temp: "90°C",
    time: "60s",
    flush: "High-Mountain Spring Oolong",
    lacquer: "#355245",
    liquor: "#E6C96E",
    liquorLabel: "Golden Orchid Liquor",
    notes: "Wild Orchid · Sweet Cream · Mountain Mist",
    bars: { umami: 0.62, floral: 0.95, body: 0.72 },
  },
  {
    id: "darjeeling-ff",
    name: "Darjeeling Castleton",
    origin: "DARJEELING",
    elevation: "1,850m",
    temp: "88°C",
    time: "150s",
    flush: "Himalayan First Flush",
    lacquer: "#5C4328",
    liquor: "#D89548",
    liquorLabel: "Warm Amber Muscatel",
    notes: "Muscatel Grape · White Peach · Crisp Cedar",
    bars: { umami: 0.48, floral: 0.88, body: 0.66 },
  },
  {
    id: "kyoto-hojicha",
    name: "Kyoto Karigane Hōjicha",
    origin: "京都焙じ",
    elevation: "310m",
    temp: "92°C",
    time: "45s",
    flush: "Charcoal-Roasted Stem Tea",
    lacquer: "#3E2B22",
    liquor: "#9F5B32",
    liquorLabel: "Roasted Chestnut Amber",
    notes: "Toasted Hinoki · Dark Cacao · Warm Chestnut",
    bars: { umami: 0.54, floral: 0.34, body: 0.92 },
  },
  {
    id: "fuding-silver",
    name: "Fuding Silver Needle",
    origin: "白毫銀針",
    elevation: "900m",
    temp: "82°C",
    time: "180s",
    flush: "Sun-Dried Spring Buds",
    lacquer: "#5A6558",
    liquor: "#E6DFBE",
    liquorLabel: "Luminous Pearl Silk",
    notes: "Honeydew Melon · White Peony · Velvet Silk",
    bars: { umami: 0.58, floral: 0.90, body: 0.46 },
  },
];

function initTeaAtelier() {
  const stage = document.getElementById("tea-stage");
  const canvas = document.getElementById("tea-infusion-canvas");
  const scrubber = document.getElementById("tea-scrubber");
  const progressReadout = document.getElementById("tea-progress-val");
  const autoplayBtn = document.getElementById("tea-autoplay-btn");
  const stageBtns = Array.from(document.querySelectorAll("[data-tea-stage]"));

  const heroLayer = document.getElementById("tea-hero-layer");
  const megaWord = document.getElementById("tea-mega-word");
  const telemetryLayer = document.getElementById("tea-telemetry-layer");
  const steepRing = document.getElementById("tea-steep-ring-progress");
  const timerSecEl = document.getElementById("tea-timer-sec");
  const atelierLayer = document.getElementById("tea-atelier-layer");
  const harvestList = document.getElementById("tea-harvest-list");
  const harvestCounter = document.getElementById("tea-harvest-counter");

  const activeJp = document.getElementById("tea-active-jp");
  const activeName = document.getElementById("tea-active-name");
  const activeSpecs = document.getElementById("tea-active-specs");
  const activeNotes = document.getElementById("tea-active-notes");
  const activeLiquorLabel = document.getElementById("tea-active-liquor-label");
  const barUmami = document.getElementById("tea-bar-umami");
  const barFloral = document.getElementById("tea-bar-floral");
  const barBody = document.getElementById("tea-bar-body");
  const nextBtn = document.getElementById("tea-next-btn");

  if (!stage || !canvas) return;

  const ctx = canvas.getContext("2d");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const RING_CIRC = 2 * Math.PI * 52; // 326.73
  let cw = 800;
  let ch = 480;
  let isVisible = false;
  let rafId = null;
  let time = 0;

  let progress = 0;
  let activeHarvestIdx = 0;
  let isAutoPlaying = false;
  let autoTween = null;

  const clamp01 = (v) => Math.max(0, Math.min(1, v));
  const rangeLerp = (v, a, b) => clamp01((v - a) / (b - a));

  // Precomputed drifting sculpted tea leaves
  const leaves = Array.from({ length: 12 }, (_, i) => ({
    xFrac: 0.14 + ((i * 29) % 72) / 100,
    yFrac: 0.18 + ((i * 43) % 68) / 100,
    scale: 0.65 + (i % 4) * 0.24,
    angle: (i / 12) * Math.PI * 2,
    driftSpeed: 0.25 + (i % 5) * 0.08,
    phase: i * 1.17,
    hue: i % 2 === 0 ? "#4D7B57" : "#7B9E5C",
  }));

  // 6 multi-harmonic rising steam plumes
  const plumes = Array.from({ length: 6 }, (_, i) => ({
    xBase: 0.18 + (i / 5) * 0.64,
    amp: 14 + (i % 3) * 10,
    freq: 0.012 + (i % 2) * 0.005,
    speed: 0.9 + (i % 4) * 0.22,
    width: 24 + (i % 3) * 12,
    phase: i * 1.35,
  }));

  const resizeCanvas = () => {
    const r = stage.getBoundingClientRect();
    cw = Math.max(320, Math.round(r.width));
    ch = Math.max(380, Math.round(r.height));
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    drawScene();
  };

  function drawTeaLeaf(x, y, scale, angle, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(-26, 0);
    ctx.bezierCurveTo(-12, -16, 12, -14, 28, 0);
    ctx.bezierCurveTo(12, 14, -12, 16, -26, 0);
    ctx.fillStyle = color;
    ctx.fill();
    // Delicate central midrib vein
    ctx.beginPath();
    ctx.moveTo(-22, 0);
    ctx.quadraticCurveTo(0, -2, 22, 0);
    ctx.strokeStyle = "rgba(232, 240, 222, 0.42)";
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();
  }

  function drawScene() {
    if (!ctx) return;
    const bloom = rangeLerp(progress, 0.16, 0.56);
    const steamFade = 1 - rangeLerp(progress, 0.28, 0.62);
    const cx = cw * 0.5;
    const cy = ch * 0.52;
    const maxR = Math.max(cw, ch) * 0.78;

    // Stage 1: Porcelain-celadon base transitioning smoothly to deep jade-ink
    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = "#EDF1EA";
    ctx.fillRect(0, 0, cw, ch);

    if (bloom > 0.01) {
      const inkGrad = ctx.createRadialGradient(cx, cy, 18, cx, cy, maxR * (0.28 + bloom * 0.92));
      inkGrad.addColorStop(0, `rgba(182, 141, 76, ${0.45 * bloom})`);
      inkGrad.addColorStop(0.26, `rgba(47, 93, 70, ${0.88 * bloom})`);
      inkGrad.addColorStop(0.58, `rgba(21, 38, 31, ${0.96 * bloom})`);
      inkGrad.addColorStop(1, `rgba(17, 28, 24, ${bloom})`);
      ctx.fillStyle = inkGrad;
      ctx.fillRect(0, 0, cw, ch);
    }

    // Layered water-infusion convection rings (Stage 2–3)
    if (bloom > 0.04) {
      for (let k = 0; k < 4; k++) {
        const ringR = (0.16 + k * 0.13 + bloom * 0.18) * Math.min(cw, ch);
        const rx = cx + Math.cos(time * 0.4 + k * 1.6) * 20;
        const ry = cy + Math.sin(time * 0.35 + k * 1.2) * 14;
        const rg = ctx.createRadialGradient(rx, ry, ringR * 0.1, rx, ry, ringR);
        rg.addColorStop(0, k % 2 === 0 ? "rgba(189, 211, 122, 0.22)" : "rgba(182, 141, 76, 0.18)");
        rg.addColorStop(1, "rgba(17, 28, 24, 0)");
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(rx, ry, ringR, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // 6 curling translucent rising silk steam plumes (Stage 1)
    if (steamFade > 0.02) {
      plumes.forEach((p) => {
        ctx.save();
        ctx.beginPath();
        const startX = cw * p.xBase;
        for (let y = ch + 20; y >= -20; y -= 14) {
          const norm = 1 - y / ch;
          const sway =
            Math.sin(y * p.freq - time * p.speed + p.phase) * p.amp * (0.4 + norm * 0.9) +
            Math.cos(y * p.freq * 0.55 + time * 0.5 + p.phase) * (p.amp * 0.35);
          if (y === ch + 20) ctx.moveTo(startX + sway, y);
          else ctx.lineTo(startX + sway, y);
        }
        const sg = ctx.createLinearGradient(0, ch, 0, 0);
        sg.addColorStop(0, "rgba(255, 255, 255, 0)");
        sg.addColorStop(0.32, `rgba(255, 255, 255, ${0.42 * steamFade})`);
        sg.addColorStop(0.75, `rgba(220, 234, 222, ${0.26 * steamFade})`);
        sg.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.strokeStyle = sg;
        ctx.lineWidth = p.width;
        ctx.lineCap = "round";
        ctx.stroke();
        ctx.restore();
      });
    }

    // Drifting sculpted whole tea leaves unfurling smoothly in water currents
    leaves.forEach((lf, i) => {
      const floatX = cw * lf.xFrac + Math.sin(time * lf.driftSpeed + lf.phase) * (18 + bloom * 26);
      const floatY = ch * lf.yFrac + Math.cos(time * lf.driftSpeed * 0.8 + lf.phase) * (14 + bloom * 22);
      const rot = lf.angle + time * (0.14 + bloom * 0.16) * (i % 2 === 0 ? 1 : -1);
      const alpha = 0.24 + bloom * 0.42;
      drawTeaLeaf(floatX, floatY, lf.scale * (0.85 + bloom * 0.25), rot, lf.hue, alpha);
    });
  }

  // Build 5 harvest selector rows
  const harvestBtns = TEA_HARVESTS.map((h, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "tea-harvest-btn";
    btn.setAttribute("role", "tab");
    btn.setAttribute("aria-selected", "false");
    btn.innerHTML = `
      <span class="tea-harvest-btn__left">
        <span class="tea-harvest-dot" style="background: ${h.liquor};"></span>
        <strong>${h.name}</strong>
      </span>
      <span class="tea-harvest-btn__right">${h.origin} · ${h.elevation}</span>
    `;
    btn.addEventListener("click", () => setActiveHarvest(idx));
    harvestList?.appendChild(btn);
    return btn;
  });

  const setActiveHarvest = (idx) => {
    const n = TEA_HARVESTS.length;
    activeHarvestIdx = ((idx % n) + n) % n;
    const h = TEA_HARVESTS[activeHarvestIdx];

    if (atelierLayer) {
      atelierLayer.style.setProperty("--tea-lacquer", h.lacquer);
      atelierLayer.style.setProperty("--tea-liquor", h.liquor);
    }
    if (activeJp) activeJp.textContent = `${h.origin} · ${h.elevation}`;
    if (activeName) activeName.textContent = h.name;
    if (activeSpecs) activeSpecs.textContent = `${h.temp} · ${h.time} · ${h.flush}`;
    if (activeNotes) activeNotes.textContent = h.notes;
    if (activeLiquorLabel) activeLiquorLabel.textContent = h.liquorLabel;
    if (harvestCounter) {
      harvestCounter.textContent = `${String(activeHarvestIdx + 1).padStart(2, "0")} / ${String(n).padStart(2, "0")}`;
    }

    if (barUmami) barUmami.style.transform = `scaleX(${h.bars.umami})`;
    if (barFloral) barFloral.style.transform = `scaleX(${h.bars.floral})`;
    if (barBody) barBody.style.transform = `scaleX(${h.bars.body})`;

    harvestBtns.forEach((b, i) => {
      const on = i === activeHarvestIdx;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", String(on));
    });
  };

  const applyProgress = (p) => {
    progress = clamp01(p);
    if (scrubber) scrubber.value = String(Math.round(progress * 100));
    if (progressReadout) progressReadout.textContent = `${Math.round(progress * 100)}%`;

    // Stage 1: Porcelain-celadon hero copy fade
    if (heroLayer) {
      const op = 1 - rangeLerp(progress, 0.14, 0.34);
      heroLayer.style.opacity = String(op);
      heroLayer.style.transform = `translate3d(0, ${-22 * (1 - op)}px, 0)`;
    }

    // Stage 2: Hollow INFUSION wordmark
    if (megaWord) {
      const enter = rangeLerp(progress, 0.22, 0.4);
      const exit = 1 - rangeLerp(progress, 0.54, 0.7);
      const op = enter * exit;
      megaWord.style.opacity = String(op);
      megaWord.style.transform = `translate3d(-50%, -50%, 0) scale(${0.9 + enter * 0.16})`;
    }

    // Stage 3: SVG circular steep ring + botanical telemetry
    if (telemetryLayer) {
      const enter = rangeLerp(progress, 0.48, 0.62);
      const exit = 1 - rangeLerp(progress, 0.74, 0.84);
      const op = enter * exit;
      telemetryLayer.style.opacity = String(op);
      telemetryLayer.style.transform = `scale(${0.92 + enter * 0.08})`;
      const steepPct = rangeLerp(progress, 0.42, 0.76);
      if (steepRing) {
        steepRing.style.strokeDashoffset = String((RING_CIRC * (1 - steepPct)).toFixed(2));
      }
      if (timerSecEl) {
        const secs = Math.round(steepPct * 90);
        const mm = String(Math.floor(secs / 60)).padStart(2, "0");
        const ss = String(secs % 60).padStart(2, "0");
        timerSecEl.textContent = `${mm}:${ss}`;
      }
    }

    // Stage 4: Horizontal Shoji double-shutter clip-path reveal
    if (atelierLayer) {
      const open = rangeLerp(progress, 0.74, 0.96);
      const insetSide = ((1 - open) * 50).toFixed(1);
      atelierLayer.style.clipPath = `inset(0% ${insetSide}% 0% ${insetSide}%)`;
      atelierLayer.style.visibility = open > 0.01 ? "visible" : "hidden";
      atelierLayer.style.pointerEvents = open > 0.6 ? "auto" : "none";
    }

    // Sync active stage pill
    const activeStageIdx = progress < 0.28 ? 0 : progress < 0.54 ? 1 : progress < 0.75 ? 2 : 3;
    stageBtns.forEach((b, i) => b.classList.toggle("is-active", i === activeStageIdx));

    drawScene();
  };

  const stageTargets = [0, 0.42, 0.64, 1];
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
      autoplayBtn.textContent = "Auto-Play Steep";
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
    autoplayBtn.textContent = "Pause Steep";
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

  nextBtn?.addEventListener("click", () => setActiveHarvest(activeHarvestIdx + 1));

  // Pause canvas RAF when offscreen
  const loop = () => {
    if (!isVisible || prefersReduced()) {
      rafId = null;
      return;
    }
    time += 0.016;
    drawScene();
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

  window.addEventListener("resize", resizeCanvas);

  resizeCanvas();
  setActiveHarvest(0);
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
  initTeaAtelier();
}
