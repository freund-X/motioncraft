---
name: interactive-3d-and-physics
description: >-
  Guides zero-cost interactive 3D and rigid-body physics experiences using MIT
  Three.js, Apache-2.0 Rapier WASM physics, and procedural Web Audio API foley:
  3D radial product wheels, curved cylinder gallery descents, physics objects
  colliding with headline typography, and 3D page-curl/paper-cut parallax
  spreads. Enforces DPR capping, IntersectionObserver pausing, and GPU disposal.
---

# Interactive 3D & Rigid-Body Physics (100% Free Stack)

Build playful, tactile 3D web experiences with **Three.js (MIT)**, **Rapier WASM (`@dimforge/rapier3d-compat`, Apache-2.0)**, and optional **procedural Web Audio API foley** — zero paid licenses required.

## Four Signature Architectures

1. **3D Radial Product Wheel:**
   - Arrange product meshes evenly around a circular turntable (`angle = (i / count) * Math.PI * 2`), driven by damped scroll/drag angle (`damp()`), plus hover spin on the front hero item and smooth full-page accent color morphing per active product.

2. **Curved Cylinder Gallery Descent ("The Well"):**
   - Wrap portfolio screen planes around the inside of a vertical cylinder (`x = r * cos(θ), z = r * sin(θ)` looking inward toward the axis), scrubbing camera `y` and subtle rotation with `Lenis` + `ScrollTrigger`, opening individual screens into a flat inspection plane on click.

3. **Rigid-Body Physics Colliding with Typography:**
   - Pair Three.js `InstancedMesh` (for spawning dozens of 3D items at 60–120fps) with **Rapier** dynamic bodies colliding against static `Cuboid` colliders matched to giant display headline bounding boxes (`getBoundingClientRect()` converted to world units) plus viewport floor/wall bounds. See [rapier-type-physics.js](./examples/rapier-type-physics.js).

4. **3D Page-Curl / Paper-Cut Parallax Spreads:**
   - Subdivide a horizontal book-page `PlaneGeometry(w, h, 32, 16)` and bend vertices smoothly along a drag-driven curl angle in the vertex shader (or CPU update), revealing multi-layer `z`-separated parallax diorama planes per spread with optional subtle Web Audio paper-rustle foley unlocked on first gesture.

## Non-Negotiable Performance, A11y & Disposal Rules
- **DPR Cap:** `renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5))`.
- **Pause Offscreen:** Use `IntersectionObserver` + `document.hidden` to halt both `renderer.render(...)` and `world.step()`.
- **Reduced Motion:** Under `(prefers-reduced-motion: reduce)`, render one composed static camera angle and skip continuous physics/idle rotation.
- **Full Teardown:** On route swap or unmount, dispose geometries, materials, textures, `renderer.dispose()`, Rapier `world.free()`, and event listeners.
- **Audio Ethics:** Always start sound **off** or gate Web Audio synthesis strictly behind explicit user interaction.
