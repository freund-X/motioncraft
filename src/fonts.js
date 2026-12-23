/**
 * 6 Curated $0 Awwwards-Grade Font Pairings + Dynamic Google Font Loader
 * Every pairing includes optical tracking, line-height, weight & scale tokens
 * so display typography looks intentionally art-directed rather than generic.
 */

export const FONT_PAIRINGS = [
  {
    id: "editorial",
    name: "Editorial Luxury",
    tag: "Details.so · Serif",
    displayName: "Instrument Serif",
    bodyName: "DM Sans",
    monoName: "IBM Plex Mono",
    displayStack: '"Instrument Serif", Georgia, serif',
    bodyStack: '"DM Sans", system-ui, -apple-system, sans-serif',
    monoStack: '"IBM Plex Mono", ui-monospace, monospace',
    weight: "400",
    tracking: "-0.02em",
    lineHeight: "1.08",
    scale: "1.12",
    cssUrls: [
      "https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400..700;1,9..40,400&family=IBM+Plex+Mono:wght@400;600&family=Instrument+Serif:ital@0;1&display=swap",
    ],
    probeFont: '400 32px "Instrument Serif"',
  },
  {
    id: "fontshare",
    name: "Studio Grotesk",
    tag: "Fontshare · Clash",
    displayName: "Clash Display",
    bodyName: "Satoshi",
    monoName: "JetBrains Mono",
    displayStack: '"Clash Display", system-ui, sans-serif',
    bodyStack: '"Satoshi", system-ui, -apple-system, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    weight: "600",
    tracking: "-0.03em",
    lineHeight: "1.1",
    scale: "1.0",
    cssUrls: [
      "https://api.fontshare.com/v2/css?f[]=clash-display@500,600,700&f[]=satoshi@400,500,700&display=swap",
      "https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;600;700&display=swap",
    ],
    probeFont: '600 32px "Clash Display"',
  },
  {
    id: "kinetic",
    name: "Sculptural Kinetic",
    tag: "Creative Dev · Syne",
    displayName: "Syne",
    bodyName: "Manrope",
    monoName: "Space Mono",
    displayStack: '"Syne", system-ui, sans-serif',
    bodyStack: '"Manrope", system-ui, -apple-system, sans-serif',
    monoStack: '"Space Mono", ui-monospace, monospace',
    weight: "700",
    tracking: "-0.035em",
    lineHeight: "1.12",
    scale: "0.94",
    cssUrls: [
      "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700&family=Space+Mono:wght@400;700&family=Syne:wght@600;700;800&display=swap",
    ],
    probeFont: '700 32px "Syne"',
  },
  {
    id: "neogrotesk",
    name: "Expressive Grotesk",
    tag: "Euro Studio · Bricolage",
    displayName: "Bricolage Grotesque",
    bodyName: "Plus Jakarta Sans",
    monoName: "JetBrains Mono",
    displayStack: '"Bricolage Grotesque", system-ui, sans-serif',
    bodyStack: '"Plus Jakarta Sans", system-ui, -apple-system, sans-serif',
    monoStack: '"JetBrains Mono", ui-monospace, monospace',
    weight: "700",
    tracking: "-0.03em",
    lineHeight: "1.12",
    scale: "1.0",
    cssUrls: [
      "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=JetBrains+Mono:wght@400;600&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap",
    ],
    probeFont: '700 32px "Bricolage Grotesque"',
  },
  {
    id: "optical",
    name: "Warm Optical Serif",
    tag: "Storytelling · Fraunces",
    displayName: "Fraunces",
    bodyName: "Outfit",
    monoName: "IBM Plex Mono",
    displayStack: '"Fraunces", Georgia, serif',
    bodyStack: '"Outfit", system-ui, -apple-system, sans-serif',
    monoStack: '"IBM Plex Mono", ui-monospace, monospace',
    weight: "600",
    tracking: "-0.025em",
    lineHeight: "1.12",
    scale: "1.02",
    cssUrls: [
      "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,500..700;1,9..144,400&family=IBM+Plex+Mono:wght@400;600&family=Outfit:wght@400;500;600;700&display=swap",
    ],
    probeFont: '600 32px "Fraunces"',
  },
  {
    id: "swiss",
    name: "Swiss Agency",
    tag: "Bold Impact · Unbounded",
    displayName: "Unbounded",
    bodyName: "Geist",
    monoName: "Geist Mono",
    displayStack: '"Unbounded", system-ui, sans-serif',
    bodyStack: '"Geist", system-ui, -apple-system, sans-serif',
    monoStack: '"Geist Mono", ui-monospace, monospace',
    weight: "700",
    tracking: "-0.035em",
    lineHeight: "1.16",
    scale: "0.78",
    cssUrls: [
      "https://fonts.googleapis.com/css2?family=Geist+Mono:wght@400;600&family=Geist:wght@400;500;600;700&family=Unbounded:wght@500;700&display=swap",
    ],
    probeFont: '700 32px "Unbounded"',
  },
];

const loadedStylesheets = new Set();

export function ensureStylesheet(url) {
  if (loadedStylesheets.has(url)) return Promise.resolve();
  const existing = [...document.querySelectorAll('link[rel="stylesheet"]')].find(
    (l) => l.href === url
  );
  if (existing) {
    loadedStylesheets.add(url);
    return Promise.resolve();
  }

  return new Promise((resolve) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = url;
    link.onload = () => {
      loadedStylesheets.add(url);
      resolve();
    };
    link.onerror = () => resolve(); // Fail gracefully without blocking UI
    document.head.appendChild(link);
  });
}

export function buildCustomGooglePairing(rawFamilyName, basePairing = FONT_PAIRINGS[0]) {
  const cleanName = rawFamilyName.trim().replace(/['"]/g, "");
  const queryFamily = cleanName.replace(/\s+/g, "+");
  // Request common display weights; Google Fonts falls back to available weights cleanly if needed
  const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(cleanName).replace(/%20/g, "+")}:wght@400;600;700&display=swap`;
  const fallbackUrl = `https://fonts.googleapis.com/css2?family=${queryFamily}&display=swap`;

  return {
    id: `custom:${cleanName.toLowerCase()}`,
    name: `Custom: ${cleanName}`,
    tag: "Custom Google Font",
    displayName: cleanName,
    bodyName: basePairing.bodyName,
    monoName: basePairing.monoName,
    displayStack: `"${cleanName}", ${basePairing.displayStack}`,
    bodyStack: basePairing.bodyStack,
    monoStack: basePairing.monoStack,
    weight: "600",
    tracking: "-0.025em",
    lineHeight: "1.02",
    scale: "1.0",
    cssUrls: [...basePairing.cssUrls, url, fallbackUrl],
    probeFont: `600 32px "${cleanName}"`,
  };
}

export async function loadAndApplyPairing(pairing) {
  await Promise.all(pairing.cssUrls.map(ensureStylesheet));

  // Wait for the display font face to actually resolve (capped at 2.2s)
  if (document.fonts) {
    await Promise.race([
      Promise.allSettled([
        document.fonts.load(pairing.probeFont),
        document.fonts.load(`400 32px "${pairing.displayName}"`),
        document.fonts.ready,
      ]),
      new Promise((r) => setTimeout(r, 2200)),
    ]);
  }

  const root = document.documentElement;
  root.style.setProperty("--font-display", pairing.displayStack);
  root.style.setProperty("--font-sans", pairing.bodyStack);
  root.style.setProperty("--font-mono", pairing.monoStack);
  root.style.setProperty("--display-weight", pairing.weight);
  root.style.setProperty("--display-tracking", pairing.tracking);
  root.style.setProperty("--display-line-height", pairing.lineHeight);
  root.style.setProperty("--display-scale", pairing.scale);
  root.dataset.fontPairing = pairing.id;
}

export function exportPairingCss(pairing) {
  const imports = pairing.cssUrls.map((u) => `@import url("${u}");`).join("\n");
  return `/* ${pairing.name} — ${pairing.displayName} + ${pairing.bodyName} + ${pairing.monoName} ($0) */
${imports}

:root {
  --font-display: ${pairing.displayStack};
  --font-sans: ${pairing.bodyStack};
  --font-mono: ${pairing.monoStack};
  --display-weight: ${pairing.weight};
  --display-tracking: ${pairing.tracking};
  --display-line-height: ${pairing.lineHeight};
}

h1, h2, h3 {
  font-family: var(--font-display);
  font-weight: var(--display-weight);
  letter-spacing: var(--display-tracking);
  line-height: var(--display-line-height);
}`;
}
