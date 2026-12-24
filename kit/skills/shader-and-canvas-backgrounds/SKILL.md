---
name: shader-and-canvas-backgrounds
description: >-
  Builds zero-dependency, 100% free atmospheric Canvas 2D and raw WebGL/GLSL
  shader backgrounds inspired by Scrolltide: dual-tone particle nebulae, fluid
  aurora mesh gradients, interactive halftone dot matrices, and specular horizon
  glows. Enforces DPR capping, IntersectionObserver pausing, and reduced-motion
  safety. Use when adding subtle WebGL/canvas atmosphere behind DOM content.
---

# Atmospheric Shader & Canvas Backgrounds (Zero Dependencies)

Deliver Scrolltide-grade atmospheric backgrounds with **0 KB of paid libraries** using pure Canvas 2D or raw WebGL fragment shaders.

## Six Signature Presets

1. **Dual-Tone Particle Nebula (Canvas 2D):** Warm coral/amber radial bloom on the left + electric cyan bloom on the right over obsidian ink, layered with softly drifting depth-sorted luminous dust that shifts subtly with pointer parallax. See [dual-tone-nebula.js](./examples/dual-tone-nebula.js).
2. **Fluid Aurora Mesh (Raw WebGL GLSL):** Fullscreen triangle (`gl.TRIANGLES`, 3 vertices — zero vertex buffer boilerplate) evaluating layered organic sine/cosine interference bands mixed with smooth specular highlights. See [glsl-aurora-shader.js](./examples/glsl-aurora-shader.js).
3. **Interactive Halftone Dot Matrix (Canvas 2D):** Calibrated grid of dots whose radius and luminance ripple radially outward from pointer coordinates and scroll velocity.
4. **Liquid Specular Horizon (Canvas 2D / CSS):** Low-intensity radial horizon glow rising from deep black above footers or dark CTA sections — pairs effortlessly with 1px top-edge specular card rims.
5. **Reeded / Fluted Glass Refraction + Clear Cursor Lens (Raw WebGL):** Renders real photography (`TEXTURE_2D`, `UNPACK_FLIP_Y_WEBGL = true`, cover-fit aspect UVs) through breathing vertical fluted ribs with subtle R/G/B chromatic split, opening a crisp undistorted circular lens around the pointer (gently wandering when idle). See [reeded-glass-lens.js](./examples/reeded-glass-lens.js).
6. **1-Bit Ordered 4×4 Bayer Dither (Canvas 2D):** Renders a shaded low-resolution morphing 3D sphere/torus offscreen (`width / 4 × height / 4`, drawn back with `imageSmoothingEnabled = false`) and thresholds pixels through a 4×4 Bayer matrix into crisp high-contrast 1-bit palette tones.

## Non-Negotiable Performance & A11y Guardrails
1. **DPR Cap:** Clamp `Math.min(window.devicePixelRatio || 1, 1.75)` (use `<= 1.5` for fullscreen fragment shaders) so 4K/Retina laptops stay at 60–120fps.
2. **Auto-Pause Offscreen:** Attach an `IntersectionObserver` to the `<canvas>` container AND listen to `document.visibilitychange`. Never spin `requestAnimationFrame` when the canvas is scrolled out of view.
3. **Frame-Rate-Independent Time:** Advance `uTime` via clamped `deltaTime` (`Math.min(dt, 0.05)`) rather than incrementing by a constant per frame.
4. **Reduced Motion:** Under `(prefers-reduced-motion: reduce)`, render **one crisp static frame** and stop the RAF loop immediately.
5. **Graceful WebGL Fallback:** If `canvas.getContext("webgl")` returns `null`, fall back seamlessly to the Canvas 2D dual-tone renderer or CSS radial gradients.

## Verification Checklist
- Scrolling away from the shader section stops RAF execution (`isVisible === false`).
- Text over the canvas keeps WCAG AA contrast (`>= 4.5:1`) via subtle readability scrims.
- Resizing the viewport cleanly updates `canvas.width`, `canvas.height`, and `gl.viewport(...)` without stretching.
