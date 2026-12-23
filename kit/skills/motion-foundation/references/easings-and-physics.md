# Studio Easings & Physics Reference

## 1. Signature Studio Curves (GSAP & CSS)

| Feel | GSAP Ease | CSS `cubic-bezier` | Best Used For |
| :--- | :--- | :--- | :--- |
| **Editorial Reveal** | `"expo.out"` / `"power4.out"` | `cubic-bezier(0.16, 1, 0.3, 1)` | Masked text reveals, hero entrances, theme shifts |
| **Crisp Curtain Wipe** | `"power3.inOut"` / `"expo.inOut"` | `cubic-bezier(0.76, 0, 0.24, 1)` | Page transitions, preloader curtains, block-mask sweeps |
| **Tactile Snap UI** | `"power3.out"` | `cubic-bezier(0.22, 1, 0.36, 1)` | Button hover text rolls, dropdowns, accordion open |
| **Magnetic Settle** | `"elastic.out(1, 0.45)"` | CSS `linear()` spring (below) | Magnetic button release, playful badge bounce |
| **Scroll Scrub** | `"none"` inside scrubbed timeline + `scrub: 0.8` | `linear` with `animation-timeline` | Pinned stories, parallax images, center-expand masks |

### CSS `linear()` Snappy Spring (Zero-JS Micro-Interactions)
```css
:root {
  --ease-editorial: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-curtain: cubic-bezier(0.76, 0, 0.24, 1);
  --ease-spring: linear(
    0, 0.009, 0.035 2.1%, 0.141, 0.281 6.7%, 0.723 12.9%, 0.938 16.7%,
    1.017, 1.077, 1.121, 1.149 24.3%, 1.159, 1.163, 1.161, 1.154 29.9%,
    1.129 32.8%, 1.051 39.6%, 1.017 43.1%, 0.991, 0.977 51%, 0.974 53.8%,
    0.975 57.1%, 0.997 69.8%, 1.003 76.9%, 1.004 83.8%, 1
  );
}
```

## 2. Frame-Rate-Independent Physics Math (From `vallafederico/smooothy`)

Never use frame-dependent `current += (target - current) * 0.1` in RAF loops (it runs 2x faster on 120Hz displays than 60Hz displays). Use exponential damping:

```js
export const lerp = (a, b, t) => a + (b - a) * t;

/**
 * Exponential damping independent of refresh rate (60Hz / 120Hz / 240Hz).
 * lambda: higher = snappier (typically 4..10; e.g. 1 / lerpFactor)
 * dt: deltaTime in seconds
 */
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));

/**
 * Symmetric modulo into [-base/2, base/2] for zero-clone infinite loops.
 */
export const symmetricMod = (value, base) => {
  const m = ((value % base) + base) % base;
  return m > base / 2 ? m - base : m;
};
```
