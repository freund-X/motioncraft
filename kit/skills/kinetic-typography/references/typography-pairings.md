# Curated $0 Awwwards-Grade Font Pairings

Avoid generic defaults (`Inter` + `Space Grotesk`) on creative marketing sites and portfolios. Pick **one** studio pairing below and pair it with tuned optical tracking, line-height, and `document.fonts.ready` -> `ScrollTrigger.refresh()`.

| Mood | Display (Free) | Body + Mono (Free) | Display Tokens | Source |
| :--- | :--- | :--- | :--- | :--- |
| **Editorial Luxury** | `Instrument Serif` | `DM Sans` + `IBM Plex Mono` | `weight: 400`, `tracking: -0.02em`, `line-height: 0.96` | Google Fonts |
| **Studio Grotesk** | `Clash Display` | `Satoshi` + `JetBrains Mono` | `weight: 600`, `tracking: -0.03em`, `line-height: 1.0` | Fontshare + Google |
| **Sculptural Kinetic** | `Syne` | `Manrope` + `Space Mono` | `weight: 700`, `tracking: -0.04em`, `line-height: 0.96` | Google Fonts |
| **Expressive Grotesk** | `Bricolage Grotesque` | `Plus Jakarta Sans` + `JetBrains Mono` | `weight: 700`, `tracking: -0.035em`, `line-height: 1.0` | Google Fonts |
| **Warm Optical Serif** | `Fraunces` | `Outfit` + `IBM Plex Mono` | `weight: 600`, `tracking: -0.03em`, `line-height: 1.02` | Google Fonts |
| **Swiss Agency** | `Unbounded` | `Geist` + `Geist Mono` | `weight: 700`, `tracking: -0.045em`, `line-height: 1.04` | Google Fonts |

## Motion-Safe Runtime Font Switching
Whenever fonts load asynchronously or switch at runtime:
1. Await `document.fonts.load(...)` / `document.fonts.ready` (with a safety timeout).
2. Wait one `requestAnimationFrame` for line-wrap reflow.
3. Call `splitTextInstance.revert()` and re-run `SplitText.create(...)` so overflow line masks match the new glyph metrics.
4. Call `ScrollTrigger.refresh()` so pinned sections and polarity boundaries stay aligned.
