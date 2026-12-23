/**
 * Real spring physics & studio curve math (zero dependencies)
 * Computes CSS linear(...) strings, SVG curves, area fills, overshoot stats,
 * damping ratios, and real-time sample interpolation for synchronized playback tracers.
 */

export const lerp = (a, b, t) => a + (b - a) * t;

export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));

export const symmetricMod = (value, base) => {
  const m = ((value % base) + base) % base;
  return m > base / 2 ? m - base : m;
};

/**
 * Simulates a critically/under-damped spring from 0 -> 1.
 * Returns { durationSec, overshootPct, dampingRatio, feel, samples: [{ t, v }], peakSample }.
 */
export function simulateSpring({ stiffness = 260, damping = 22, mass = 1, steps = 64 } = {}) {
  const dt = 0.002;
  let x = 0;
  let v = 0;
  const raw = [{ time: 0, value: 0 }];
  let time = 0;
  let settledFor = 0;
  const maxTime = 2.6;

  while (time < maxTime) {
    const force = -stiffness * (x - 1) - damping * v;
    const accel = force / mass;
    v += accel * dt;
    x += v * dt;
    time += dt;
    raw.push({ time, value: x });

    if (Math.abs(1 - x) < 0.0015 && Math.abs(v) < 0.005) {
      settledFor += dt;
      if (settledFor >= 0.08) break;
    } else {
      settledFor = 0;
    }
  }

  const durationSec = Math.max(0.25, Number(time.toFixed(2)));
  const samples = [];
  let peakSample = { t: 1, v: 1 };

  for (let i = 0; i <= steps; i++) {
    const frac = i / steps;
    const idx = Math.min(raw.length - 1, Math.round(frac * (raw.length - 1)));
    const val = i === steps ? 1 : raw[idx].value;
    const pt = { t: frac, v: val };
    samples.push(pt);
    if (val > peakSample.v) peakSample = pt;
  }

  const overshootPct = Math.max(0, Number(((peakSample.v - 1) * 100).toFixed(1)));
  const dampingRatio = Number((damping / (2 * Math.sqrt(stiffness * mass))).toFixed(2));
  const feel =
    dampingRatio < 0.45
      ? "Playful Bounce"
      : dampingRatio < 0.82
        ? "Snappy Spring"
        : dampingRatio < 1.05
          ? "Critically Damped"
          : "Heavy Overdamped";

  return { durationSec, overshootPct, dampingRatio, feel, samples, peakSample };
}

/**
 * Formats sampled curve points into a valid CSS linear(...) timing function.
 */
export function samplesToCssLinear(samples, outputCount = 22) {
  const picked = [];
  for (let i = 0; i <= outputCount; i++) {
    const idx = Math.round((i / outputCount) * (samples.length - 1));
    const s = samples[idx];
    const val = i === 0 ? "0" : i === outputCount ? "1" : Number(s.v.toFixed(3));
    if (i === 0 || i === outputCount) {
      picked.push(`${val}`);
    } else {
      picked.push(`${val} ${(s.t * 100).toFixed(1)}%`);
    }
  }
  return `linear(${picked.join(", ")})`;
}

/**
 * Evaluates a cubic-bezier(x1, y1, x2, y2) curve at t in [0..1] for SVG preview.
 */
export function sampleCubicBezier([x1, y1, x2, y2], steps = 64) {
  const cubic = (p1, p2, u) =>
    3 * (1 - u) * (1 - u) * u * p1 + 3 * (1 - u) * u * u * p2 + u * u * u;
  const samples = [];
  for (let i = 0; i <= steps; i++) {
    const u = i / steps;
    samples.push({ t: cubic(x1, x2, u), v: cubic(y1, y2, u) });
  }
  return samples;
}

/**
 * Evaluates normalized y value at normalized progress t in [0..1] across sorted samples.
 */
export function sampleValueAtTime(samples, t) {
  if (!samples.length) return t;
  if (t <= 0) return samples[0].v;
  if (t >= 1) return samples[samples.length - 1].v;

  for (let i = 1; i < samples.length; i++) {
    if (samples[i].t >= t) {
      const a = samples[i - 1];
      const b = samples[i];
      const span = Math.max(b.t - a.t, 1e-5);
      return lerp(a.v, b.v, (t - a.t) / span);
    }
  }
  return 1;
}

export const SVG_W = 420;
export const SVG_H = 236;
export const SVG_PAD_TOP = 66;
export const SVG_PAD_BOTTOM = 28;

export function sampleToSvgPoint(s, width = SVG_W, height = SVG_H, padTop = SVG_PAD_TOP, padBottom = SVG_PAD_BOTTOM) {
  const usableH = height - padTop - padBottom;
  return {
    x: Number((s.t * width).toFixed(1)),
    y: Number((height - padBottom - s.v * usableH).toFixed(1)),
  };
}

/**
 * Converts normalized samples into an SVG stroke path + closed gradient area fill path.
 */
export function samplesToSvgPaths(samples, width = SVG_W, height = SVG_H, padTop = SVG_PAD_TOP, padBottom = SVG_PAD_BOTTOM) {
  const pts = samples.map((s) => sampleToSvgPoint(s, width, height, padTop, padBottom));
  const strokePath = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const baselineY = height - padBottom;
  const last = pts[pts.length - 1] ?? { x: width, y: baselineY };
  const areaPath = `${strokePath} L${last.x},${baselineY} L0,${baselineY} Z`;
  return { strokePath, areaPath };
}
