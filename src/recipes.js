/**
 * Generates BOTH live customized Code AND Scrolltide-style pre-resolved Antigravity Build Prompts
 * reflecting the user's current playground tweaks (fonts, springs, Smooothy, scroll, shaders, micro-UI).
 */
export function getRecipeSnippet(recipeId, state = {}) {
  const activeFont = state.fontPairingName ?? "Editorial Luxury (Instrument Serif + DM Sans)";

  const map = {
    fonts: {
      title: `Studio Font Pairing — ${activeFont}`,
      badge: "$0 Webfonts + Motion-Safe Swap",
      notes: "Always await document.fonts.ready before SplitText and call ScrollTrigger.refresh() after any runtime font change.",
      code: `${state.fontCssExport ?? ""}\n\n// Motion-safe refresh after font load\ndocument.fonts.ready.then(() => {\n  heroSplit?.revert();\n  heroSplit = SplitText.create("[data-motion-lines]", { type: "lines", mask: "lines" });\n  ScrollTrigger.refresh();\n});`,
      prompt: `Use the Motion Craft plugin (design-blueprint-first + kinetic-typography).
Lock the site typography to ${activeFont} using zero-cost Google Fonts / Fontshare CSS tokens:
- Maintain display line-height >= 1.08 and tight editorial tracking.
- Wrap all hero SplitText line masks with padding-bottom: 0.2em and margin-bottom: -0.2em so descenders (g, y, p, j) never clip.
- Wait for document.fonts.ready before splitting lines and call ScrollTrigger.refresh() afterwards.`,
    },
    typography: {
      title: "Kinetic Typography — Block-Mask, SplitText & Odometer",
      badge: "GSAP 3.13+ (Free)",
      notes: `Active pairing: ${activeFont}. Wait for document.fonts.ready before SplitText; use tabular-nums on vertical odometer strips.`,
      code: `${state.fontCssExport ? state.fontCssExport + "\n\n" : ""}// Block-Mask Sweep (duration: ${state.blockDuration ?? 0.36}s, color: ${state.blockColor ?? "#ff4d2e"})
import gsap from "gsap";

export function playBlockSweep(lineEl) {
  const text = lineEl.querySelector("[data-block-text]");
  const bar = lineEl.querySelector("[data-block-mask]");
  return gsap.timeline()
    .set(text, { opacity: 0 })
    .set(bar, { scaleX: 0, transformOrigin: "left center" })
    .to(bar, { scaleX: 1, duration: ${state.blockDuration ?? 0.36}, ease: "power3.inOut" })
    .set(text, { opacity: 1 })
    .set(bar, { transformOrigin: "right center" })
    .to(bar, { scaleX: 0, duration: ${state.blockDuration ?? 0.36}, ease: "power3.out" });
}`,
      prompt: `Use the Motion Craft plugin (kinetic-typography) with ${activeFont}.
Implement:
1. Hero SplitText overflow line-mask reveal with descender-safe 0.2em bottom mask padding.
2. Section heading Block-Mask Sweep (duration: ${state.blockDuration ?? 0.36}s, mask color: ${state.blockColor ?? "#ff4d2e"}, transform-origin flip left -> right).
3. Rolling 0-9 vertical tabular-nums odometer for pricing/KPIs with expo.out easing.
4. Blur-to-Crisp streaming text reveal (word-by-word opacity 0->1 + filter blur(10px)->0px, cleared on settle).
5. Full prefers-reduced-motion fallback.`,
    },
    ease: {
      title: "Ease & Spring Visualizer Export",
      badge: "CSS linear() + GSAP",
      notes: "CSS linear() springs run at 0 KB JS overhead; pair with GSAP for multi-step timelines.",
      code: `/* CSS Timing Function (${state.easeLabel ?? "Spring"}) */
.interactive-card {
  transition: transform ${state.easeDuration ?? 0.72}s ${state.easeCss ?? "cubic-bezier(0.16, 1, 0.3, 1)"};
}

// GSAP Equivalent
gsap.to(".interactive-card", {
  x: 240,
  duration: ${state.easeDuration ?? 0.72},
  ease: "${state.easeGsap ?? "expo.out"}"
});`,
      prompt: `Use the Motion Craft plugin (motion-foundation).
Adopt "${state.easeLabel ?? "Spring Snappy"}" as the project's primary tactile motion personality:
- Duration: ${state.easeDuration ?? 0.72}s
- CSS timing function: ${state.easeCss ?? "cubic-bezier(0.16, 1, 0.3, 1)"}
- GSAP equivalent: "${state.easeGsap ?? "expo.out"}"
Apply this curve consistently across interactive cards, modal entrances, and micro-UI transitions instead of default CSS ease/linear.`,
    },
    smooothy: {
      title: "Smooothy Physics Slider + Velocity Parallax",
      badge: "MIT · vallafederico/smooothy",
      notes: "Give [data-p] generous overscan (inset: -36%) and clamp translate3d to ±19% so infinite symmetricMod never exposes card edges.",
      code: `import Core, { damp } from "smooothy";
import gsap from "gsap";

const wrapper = document.querySelector("[data-smooothy]");
const parallaxEls = [...wrapper.querySelectorAll("[data-p]")];
let lerpedSpeed = 0;

const slider = new Core(wrapper, {
  infinite: ${state.infinite ?? true},
  snap: ${state.snap ?? true},
  lerpFactor: ${state.lerpFactor ?? 0.25},
  setOffset: ({ itemWidth, wrapperWidth }) => (${state.infinite ?? true} ? itemWidth : wrapperWidth),
  onUpdate({ speed, deltaTime, parallaxValues }) {
    lerpedSpeed = damp(lerpedSpeed, speed, 5, deltaTime);
    parallaxEls.forEach((el, i) => {
      const norm = Math.max(-1.25, Math.min(1.25, (parallaxValues[i] ?? 0) * 0.55));
      const x = Math.max(-19, Math.min(19, norm * ${(state.parallax ?? 14) * 0.65} + lerpedSpeed * ${(state.velocitySkew ?? 10) * 0.45}));
      el.style.transform = \`translate3d(\${x.toFixed(2)}%, 0, 0)\`;
    });
  }
});

gsap.ticker.add(() => slider.update());`,
      prompt: `Use the Motion Craft plugin (physics-sliders-and-marquees) with MIT-licensed Smooothy.
Build an editorial showcase slider with:
- infinite: ${state.infinite ?? true}, snap: ${state.snap ?? true}, lerpFactor: ${state.lerpFactor ?? 0.25}
- Inner [data-p] photographic parallax (inset: -36% overscan, clamped ±19% shift using parallax=${state.parallax ?? 14} and velocityLag=${state.velocitySkew ?? 10}) so edges never bleed.
- Drag-vs-click link protection (>8px suppresses <a>), body user-select lock while dragging, and live keyboard/dot controls.`,
    },
    scroll: {
      title: "Scroll Choreography — Word Illumination, Opaque Stack & Polarity",
      badge: "GSAP ScrollTrigger + Native CSS",
      notes: "Keep stacked cards 100% opaque (dim via ::after scrim) and wrap horizontal pin in min-width: 768px matchMedia.",
      code: `import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

// 1. Scroll-Linked Word Illumination (Scrolltide Pattern)
gsap.to("[data-illum-word]", {
  opacity: 1,
  stagger: 0.06,
  ease: "none",
  scrollTrigger: {
    trigger: "[data-illum-stage]",
    start: "top 78%",
    end: "bottom 42%",
    scrub: 0.5,
  },
});

// 2. Opaque Stacked Depth Cards (zero bleed-through via --dim-opacity scrim)
const cards = gsap.utils.toArray("[data-motion-stack-card]");
cards.forEach((card, i) => {
  if (!cards[i + 1]) return;
  gsap.to(card, {
    scale: 0.94,
    yPercent: -3,
    "--dim-opacity": 0.48,
    ease: "none",
    scrollTrigger: { trigger: cards[i + 1], start: "top 82%", end: "top 18%", scrub: 0.6 },
  });
});`,
      prompt: `Use the Motion Craft plugin (scroll-choreography + section-and-page-transitions).
Build a scroll storytelling chapter featuring:
1. Curved dark-seam cut-in (36px border-radius) over light bone sections with faint architectural vertical hairlines.
2. Scroll-linked word-by-word text illumination (opacity 0.22 -> 1.0) paired with a live reading progress meter.
3. Opaque sticky stacked cards (explicit ascending z-index, dimmed via ::after scrim — never animate card opacity!).
4. Desktop-only (>=768px) pinned horizontal showcase track collapsing to a vertical stack on mobile.`,
    },
    micro: {
      title: "Cursor Zones, Magnetic Pull, GSAP Flip & Flick Stack",
      badge: "GSAP quickTo + Flip + Draggable",
      notes: "Use overwrite: 'auto' (never true!) on cursor bubble scale/opacity so quickTo x/y tracking stays locked to the pointer.",
      code: `// Magnetic Button (strength: ${state.magneticStrength ?? 0.32})
btn.addEventListener("pointermove", (e) => {
  const r = btn.getBoundingClientRect();
  const dx = (e.clientX - (r.left + r.width / 2)) * ${state.magneticStrength ?? 0.32};
  const dy = (e.clientY - (r.top + r.height / 2)) * ${state.magneticStrength ?? 0.32};
  gsap.to(btn, { x: dx, y: dy, duration: 0.28, ease: "power3.out", overwrite: true });
});
btn.addEventListener("pointerleave", () => {
  gsap.to(btn, { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.45)", overwrite: true });
});

// Cursor Zone Bubble (desktop fine pointer only)
const xTo = gsap.quickTo(cursor, "x", { duration: 0.14, ease: "power3.out" });
const yTo = gsap.quickTo(cursor, "y", { duration: 0.14, ease: "power3.out" });
// Snap on entry, then animate scale/opacity with overwrite: "auto"`,
      prompt: `Use the Motion Craft plugin (cursor-and-microinteractions).
Add tactile micro-interactions:
1. Single gsap.quickTo [data-cursor-zone] bubble (0.14s, overwrite: "auto", snapped to pointer coords on entry, auto-disabled on touch).
2. Magnetic pull buttons (strength: ${state.magneticStrength ?? 0.32}) with dual-layer CSS rolling pill text.
3. GSAP Flip shared-element filter tabs & grid with live mini-demos.
4. Velocity-aware Draggable flick-card stack (synchronous gsap.set zIndex swap, invisible back-of-deck teleport).`,
    },
    shaders: {
      title: `Atmospheric Shader Studio — ${state.shaderPresetLabel ?? "Dual-Tone Particle Nebula"}`,
      badge: "Zero-Dep Canvas 2D / WebGL GLSL",
      notes: "Each palette sets scoped CSS custom properties (--shader-accent, --shader-font) so UI controls, specular rims, and hero typography harmonize with the active shader.",
      code: `// Preset: "${state.shaderPreset ?? "nebula"}" | Theme: "${state.shaderPalette ?? "emerald"}"
// Speed: ${state.shaderSpeed ?? 1.0} | Intensity: ${state.shaderIntensity ?? 0.9} | Pointer Reactive: ${state.shaderPointer ?? true}
import { createShaderStudio } from "./shaders.js";

const studio = createShaderStudio(document.getElementById("hero-bg"), {
  onStatus: (s) => console.log(s),
});

studio.updateConfig({
  preset: "${state.shaderPreset ?? "nebula"}",
  palette: "${state.shaderPalette ?? "emerald"}",
  speed: ${state.shaderSpeed ?? 1.0},
  intensity: ${state.shaderIntensity ?? 0.9},
  pointerReactive: ${state.shaderPointer ?? true},
});`,
      prompt: `Use the Motion Craft plugin (shader-and-canvas-backgrounds + design-blueprint-first).
Mount a zero-dependency atmospheric background behind the hero/CTA section:
- Preset: ${state.shaderPresetLabel ?? "Dual-Tone Particle Nebula"} ("${state.shaderPreset ?? "nebula"}")
- Palette: "${state.shaderPalette ?? "emerald"}" | Speed: ${state.shaderSpeed ?? 1.0} | Intensity: ${state.shaderIntensity ?? 0.9} | Pointer reactive: ${state.shaderPointer ?? true}
- Scope the section's accent color, active controls, top specular rim, and display typeface to match this palette instead of clashing with a fixed brand color.
- Enforce DPR cap (<= 1.5 WebGL / <= 1.75 Canvas 2D), pause RAF offscreen with IntersectionObserver, render a crisp static frame under prefers-reduced-motion, and add a subtle readability scrim behind foreground text.`,
    },
    "concept-fashion": {
      title: "MAISON KŌRO — Split-Type Fashion Editorial Hero",
      badge: "Concept · Editorial Hero",
      notes: "High-contrast alabaster canvas with giant parting architectural typography flanking a centered fashion silhouette.",
      code: `// Hover / Scroll Split-Type Parting Effect (GSAP)
gsap.to(".koro-word-left", { xPercent: -12, duration: 0.65, ease: "expo.out" });
gsap.to(".koro-word-right", { xPercent: 12, duration: 0.65, ease: "expo.out" });
gsap.to(".koro-portrait", { scale: 1.06, duration: 0.75, ease: "expo.out" });`,
      prompt: `Use the Motion Craft plugin (design-blueprint-first + kinetic-typography + scroll-choreography).
Build a luxury fashion editorial hero ("MAISON KŌRO") on a crisp warm alabaster (#f6f4ef) canvas:
- Center a high-fashion editorial portrait with oversized bold display typography split cleanly to the left and right edges ("KŌ" / "RO").
- On scroll & hover, subtly part the split letters outward (±12%) while scaling the portrait forward (1.0 -> 1.06) using expo.out easing.
- Pair with minimal hairline metadata, a floating glass navbar, and zero generic card clutter.`,
    },
    "concept-rotunda": {
      title: "ATELIER SOLSTICE — 3D Architectural Gallery Showcase",
      badge: "Concept · 3D Perspective & Polarity",
      notes: "Pointer-driven 3D perspective tilt over twilight architectural photography with 1px top-edge cyan specular highlight.",
      code: `// Subtle GPU 3D Pointer Perspective Tilt
card.addEventListener("pointermove", (e) => {
  const r = card.getBoundingClientRect();
  const rx = ((e.clientY - r.top) / r.height - 0.5) * -9;
  const ry = ((e.clientX - r.left) / r.width - 0.5) * 9;
  gsap.to(card, { rotateX: rx, rotateY: ry, transformPerspective: 900, duration: 0.35, ease: "power3.out" });
});`,
      prompt: `Use the Motion Craft plugin (design-blueprint-first + section-and-page-transitions + scroll-choreography).
Build an architectural portfolio showcase ("ATELIER SOLSTICE") in deep obsidian (#0b0c10) with electric cyan (#00d2ff) specular rim highlights:
- Full-bleed twilight architectural photography with pointer-tracked 3D perspective tilt (±8deg) and CSS Scroll-Driven center-expand clip-path reveal.
- Instrument Serif headings paired with IBM Plex Mono architectural coordinates and Lenis smooth scroll.`,
    },
    "concept-hardware": {
      title: "MONO·01 — Industrial Audio Hardware Product Stage",
      badge: "Concept · Product & Spec Callouts",
      notes: "Macro brushed aluminum hardware photography paired with staggered floating spec badges and magnetic CTA.",
      code: `// Staggered Floating Spec Callout Reveal on Hover/Scroll
gsap.fromTo(".spec-pill", { y: 12, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.06, duration: 0.45, ease: "power3.out" });`,
      prompt: `Use the Motion Craft plugin (design-blueprint-first + cursor-and-microinteractions + kinetic-typography).
Build a Dieter Rams / Teenage Engineering inspired industrial hardware product page ("MONO·01"):
- Macro anodized aluminum photography on dark slate with a single signal-vermilion accent.
- Staggered floating glass spec callout pills ("48kHz DAC", "CNC 6061", "120FPS UI"), tabular-nums rolling pricing odometer, and Smooothy horizontal hardware gallery.`,
    },
    "concept-lookbook": {
      title: "VERRE & LUMIÈRE — Interactive Editorial Lookbook",
      badge: "Concept · Editorial Spread",
      notes: "Warm plaster tones with unfolding spread panels, serif pull-quote mask reveal, and calm horizontal browsing.",
      code: `// Editorial Spread Unfold + Mask Reveal
gsap.to(".spread-panel", { scaleX: 1, duration: 0.7, ease: "expo.out" });
gsap.from(".spread-quote", { yPercent: 110, duration: 0.8, ease: "power3.out" });`,
      prompt: `Use the Motion Craft plugin (design-blueprint-first + kinetic-typography + physics-sliders-and-marquees).
Build a serene editorial lookbook ("VERRE & LUMIÈRE") on warm bone plaster (#f4f2ed) with Instrument Serif + DM Sans:
- Open-book two-column spread with subtle page-fold shadow, descender-safe SplitText pull-quote reveals, and a Smooothy infinite variable-width photography strip.`,
    },
    "concept-optics": {
      title: "PRISMA LABS — Creative Tech & Shader Landing",
      badge: "Concept · Shaders & Scramble UI",
      notes: "Refractive studio optics paired with raw WebGL aurora atmosphere, specular sheen hover, and monospace scramble titles.",
      code: `// Combine Fluid GLSL Aurora + Character Scramble Metadata
mountFluidAurora(canvas, { colorA: [1.0, 0.24, 0.6], colorB: [1.0, 0.83, 0.23] });`,
      prompt: `Use the Motion Craft plugin (design-blueprint-first + shader-and-canvas-backgrounds + kinetic-typography).
Build a creative-tech landing page ("PRISMA LABS") combining a DPR-capped raw WebGL Fluid Aurora hero with refractive studio photography:
- Character-scramble telemetry labels, magnetic dual-layer rolling pill CTAs, 1px top-edge specular glow cards, and full prefers-reduced-motion static fallbacks.`,
    },
    spatial: {
      title: "Infinite 2D Spatial Parallax Wall (Zero-Clone)",
      badge: "DOM + damp() + symmetricMod()",
      notes: "Extends Smooothy's 1D wrapping math to X and Y across 3 depth planes with body user-select lock during drags and IntersectionObserver pausing.",
      code: `import { damp, symmetricMod } from "./spring-math.js";

// Wrap each card independently inside wrapW x wrapH with depth multiplier
const px = symmetricMod(item.x + currentX * item.depth - vw * 0.5, wrapW) + vw * 0.5 - item.w * 0.5;
const py = symmetricMod(item.y + currentY * item.depth - vh * 0.5, wrapH) + vh * 0.5 - item.h * 0.5;
el.style.transform = \`translate3d(\${px.toFixed(1)}px, \${py.toFixed(1)}px, 0)\`;

// Smooth pointer velocity with frame-rate-independent exponential damping
currentX = damp(currentX, targetX, 7, dt);
currentY = damp(currentY, targetY, 7, dt);`,
      prompt: `Use the Motion Craft plugin (physics-sliders-and-marquees).
Build an infinite 2D draggable parallax gallery wall:
- Arrange 8-12 art-directed photographic cards across 3 depth multipliers (0.68, 1.0, 1.32).
- Wrap positions seamlessly using 2D symmetricMod() over a virtual tile with frame-rate-independent damp().
- Lock body user-select during drags, pause RAF offscreen via IntersectionObserver, and add a Center View reset control.`,
    },
    "arc-explode": {
      title: "CSS 3D Fanned Card Arc & Z-Axis Exploded Layers",
      badge: "Pure CSS 3D · Zero WebGL Weight",
      notes: "Delivers tactile 3D showcase depth using GPU perspective, rotateY, and translateZ — ideal before reaching for Three.js.",
      code: `// 3D Fanned Card Arc
const rel = i - activeIndex;
card.style.transform = \`translate3d(\${tx}px, \${ty}px, \${-Math.abs(rel) * 58}px) rotateY(\${-rel * spreadDeg}deg)\`;

// Z-Axis Exploded Layers (inside rotateX(54deg) rotateZ(-28deg) rig)
const gap = (explodePct / 100) * 54;
layer.style.transform = \`translateZ(\${(layers.length - 1 - i) * gap - gap * 1.4}px)\`;`,
      prompt: `Use the Motion Craft plugin (interactive-3d-and-physics + design-blueprint-first).
Create a lightweight CSS 3D product & portfolio showcase with zero WebGL overhead:
1. 3D Fanned Card Arc (perspective: 1100px, rotateY fan, hover/click focus forward, live spread control).
2. Z-Axis Exploded Layer inspector (4 isometric planes separated by translateZ with interactive layer readouts).
3. Add capability micro-badges (Drawn with, Responds to, Reduced motion: Supported).`,
    },
    "theme-vinyl": {
      title: "SIDE A — Smoked-Walnut 3D Vinyl Pressing Vault & VU Meter",
      badge: "Skill: tactile-themes-and-masks · $0",
      notes: "Original dark smoked-walnut & hi-fi amber vinyl lounge: pure CSS preserve-3d sleeves, pull-out spinning disc, brushed brass rail, animated 5-bar amber VU meter, and SVG feTurbulence ink-bleed gatefold liner notes.",
      code: `// 3D Sleeve Prism + Pull-Out Disc
.lp-sleeve { transform-style: preserve-3d; }
.lp-face--spine { transform: translateZ(calc(var(--lp-size) / 2)); }
.lp-face--cover { transform: rotateY(90deg) translateZ(calc(var(--lp-spine) / 2)); }
.lp-sleeve.is-active .lp-disc { transform: rotateY(90deg) translateX(38%); }

// Organic SVG Ink-Bleed Reveal
gsap.to("#vinyl-ink-mask circle", {
  attr: { r: (i) => [190, 170, 165, 175, 220][i] },
  duration: 0.92,
  stagger: 0.065,
  ease: "power3.out"
});`,
      prompt: `Use the Motion Craft plugin (tactile-themes-and-masks + design-blueprint-first).
Build an original independent hi-fi pressing lounge 3D Vinyl Vault ("SIDE A") using the 13-Block Numerical Spec:
1. Brief: Smoked walnut dark ground (#161412 → #272019 radial glow) + amplifier amber (#E5A93C) + brushed brass shelf ledge.
2. Stack: Pure CSS preserve-3d + GSAP 3.13+ + optional user-gesture Web Audio Rhodes chord (zero Three.js).
3. Typography: Bricolage Grotesque 800 bold grotesk titles + IBM Plex Mono matrix/catalog stamps (SA-014, 33⅓ RPM).
4. Textures: Subtle soft-light SVG feTurbulence grain + 5-bar amber VU level meter animated when audio plays.
5. Crate Mechanics: 8 perpendicular spine/cover sleeves; active LP rotates rotateY(-86deg) and slides out a spinning grooved vinyl disc (paused under prefers-reduced-motion).
6. Filter Tabs: Sliding amber pill indicator (translate3d + width) filtering Jazz, Ambient, Soul, Electronic.
7. Detail Sheet: Dark smoked gatefold modal with SVG <filter><feTurbulence/><feDisplacementMap scale="95"/></filter> ink-bleed <mask> expanding over the album sleeve.`,
    },
    "theme-tea": {
      title: "YŪGEN TEA — Full-Bleed Brewing, Macro Infusion & Shoji Atelier",
      badge: "Skill: tactile-themes-and-masks · $0",
      notes: "Cinema-grade full-bleed photographic film stack with subtle Ken Burns parallax, transparent Canvas 2D steam/motes overlay (mix-blend-mode: screen), animated SVG circular steep ring, and horizontal shoji double-shutter reveal.",
      code: `// Full-bleed crossfade film stack + Ken Burns scale
shot1.style.opacity = 1 - rangeLerp(progress, 0.24, 0.40);
shot2.style.opacity = rangeLerp(progress, 0.22, 0.38) * (1 - rangeLerp(progress, 0.52, 0.66));
shot2.style.transform = \`scale(\${1.02 + rangeLerp(progress, 0.22, 0.66) * 0.11})\`;

// Horizontal Shoji Double-Shutter Reveal (Stage 4)
const open = clamp01((progress - 0.74) / 0.22);
const side = ((1 - open) * 50).toFixed(1);
atelierLayer.style.clipPath = \`inset(0% \${side}% 0% \${side}%)\`;

// Transparent Canvas 2D steam plumes over real photography
ctx.clearRect(0, 0, cw, ch); // mix-blend-mode: screen`,
      prompt: `Use the Motion Craft plugin (tactile-themes-and-masks + design-blueprint-first).
Build a full-bleed single-estate ceremonial tea experience ("YŪGEN TEA"):
- Stage 1 (0–28%): Full-bleed dark-clay kyūsu teapot pouring arc over wet emerald leaves (tea-01-brewing-pour.jpg), transparent Canvas 2D curling steam wisps (mix-blend-mode: screen), porcelain-ivory Newsreader copy ("STEEP IN SILENCE.") on the right negative space.
- Stage 2 (28–56%): Crossfade into extreme macro underwater tea leaves unfurling in golden-jade infusion ribbons (tea-02-macro-infusion.jpg) with slow Ken Burns push behind hollow stroked "INFUSION" typography.
- Stage 3 (56–76%): Intimate close-up yunomi teacup shot behind animated SVG circular steep timer ring (stroke-dashoffset) and 3 frosted botanical telemetry pills.
- Stage 4 (76–100%): Horizontal shoji double-shutter wipe (clip-path: inset(0% 50% 0% 50%) -> inset(0% 0% 0% 0%)) revealing a full-bleed celadon chazutsu tea caddy atelier with frosted-glass 5-harvest selector, live brewed liquor swatch (--tea-liquor), and GPU scaleX aroma meters (Umami, Floral, Body).
Honor prefers-reduced-motion and pause canvas RAF offscreen via IntersectionObserver.`,
    },
    "concept-kineta": {
      title: "KINETA — Hover-Inflate Mega-Typography",
      badge: "Concept · Elastic Type-as-Media",
      notes: "Wraps each glyph in an inline-block span and drives GPU scaleY/scaleX/y/rotation with neighboring letter ripple.",
      code: `gsap.to(letter, {
  scaleY: 1.4, scaleX: 0.86, y: -8, rotation: -4,
  duration: 0.28, ease: "power3.out", overwrite: "auto"
});
// Settle elastically on pointerleave
gsap.to(allLetters, {
  scaleY: 1, scaleX: 1, y: 0, rotation: 0,
  duration: 0.65, ease: "elastic.out(1, 0.55)"
});`,
      prompt: `Use the Motion Craft plugin (tactile-themes-and-masks + kinetic-typography).
Build a minimal bone-white hero ("KINETA") dominated by giant Syne 800 display letters:
- Each letter inflates elastically on pointerenter (scaleY 1.4, scaleX 0.86, y -8px) with softer neighbor falloff and settles back via elastic.out(1, 0.55).
- Zero layout reflow (transform only); instant static fallback under prefers-reduced-motion.`,
    },
    "concept-nocturne": {
      title: "NOCTURNE — Cursor Ink-Hole Spotlight Portfolio",
      badge: "Concept · Radial Mask Reveal",
      notes: "Steers CSS variables --spot-x / --spot-y inside a mask-image radial-gradient, with subtle auto-orbit drift when idle so touch devices stay lively.",
      code: `stage.style.setProperty("--spot-x", \`\${x}%\`);
stage.style.setProperty("--spot-y", \`\${y}%\`);
// CSS: mask-image: radial-gradient(circle 88px at var(--spot-x) var(--spot-y), #000 0%, transparent 100%);`,
      prompt: `Use the Motion Craft plugin (tactile-themes-and-masks + cursor-and-microinteractions).
Build an obsidian portfolio hero ("NOCTURNE") where muted giant display typography sits behind a pointer-tracked radial spotlight mask revealing twilight architectural photography.
Include gentle offscreen-paused auto-orbit drift when idle and static fallback under prefers-reduced-motion.`,
    },
    "concept-aero": {
      title: "AERO DRIFT — Photorealistic Radial Colorway Wipe",
      badge: "Concept · Radial clip-path Configurator",
      notes: "Layers 4 full-bleed studio sneaker photographs matched on the same camera horizon, radiating each new colorway out of the swatch cluster via clip-path: circle() + subtle camera scale settle.",
      code: `const proxy = { r: 0 };
nextSlide.classList.add("is-wiping");
gsap.fromTo(nextImg, { scale: 1.08 }, { scale: 1, duration: 0.65, ease: "power3.out" });
gsap.to(proxy, {
  r: 150, duration: 0.62, ease: "power3.inOut",
  onUpdate: () => nextSlide.style.clipPath = \`circle(\${proxy.r}% at 84% 86%)\`,
  onComplete: () => nextSlide.classList.replace("is-wiping", "is-base")
});`,
      prompt: `Use the Motion Craft plugin (tactile-themes-and-masks + cursor-and-microinteractions).
Build a photorealistic footwear configurator ("AERO DRIFT"):
- 4 matched studio sneaker photographs (Terracotta Clay, Electric Cobalt, Matcha Moss, Obsidian Noir) on atmospheric radial-lit seamless cycloramas.
- Clicking a circular swatch expands the next full-bleed colorway via clip-path: circle(0% -> 150% at 84% 86%) right from the swatch pill with a gentle scale(1.08 -> 1) settle.
- Honor prefers-reduced-motion with instant swaps.`,
    },
    blueprint: {
      title: "16-Point Studio Starter Blueprint Prompt",
      badge: "design-blueprint-first · $0",
      notes: "Paste this into any new Antigravity chat to lock art direction, typography, motion, and anti-slop rules before a single line of code is written.",
      code: `// Enabled automatically whenever the Motion Craft plugin is active!
// Skills invoked: design-blueprint-first + motion-director`,
      prompt: `Activate the Motion Craft plugin (design-blueprint-first + motion-director) before writing any code.
First output a compact 16-Point "Decided Before You Code" Blueprint for my website covering:
1. Grid & measure  2. Curated $0 studio font pairing (no generic Inter + Space Grotesk)  3. Descender-safe SplitText line masks (0.2em bottom buffer)  4. 60/30/10 polarity ratios  5. Curved dark-seam cut-ins & [data-theme-section] auto nav  6. Primary easing curve (CSS linear() spring or expo.out)  7. Stagger timing scale  8. Scroll trigger budget (max 1-2 signature moments)  9. 1px top-edge specular rim hover  10. Zero-dep Canvas/GLSL atmosphere (DPR-capped, IntersectionObserver-paused)  11. Art-directed photography framing  12. Mobile 390px collapse rules  13. Native <dialog data-lenis-prevent> & focus states  14. prefers-reduced-motion fallbacks  15. Crisp editorial copy tone  16. Explicit "What NOT to do" anti-slop ban list.
Once locked, build the site strictly using free commercial libraries (GSAP 3.13+, Lenis, Smooothy, raw WebGL/CSS).`,
    },
  };

  return map[recipeId] || map.typography;
}
