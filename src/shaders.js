/**
 * Zero-Dependency Atmospheric Shader & Canvas Studio (Inspired by Scrolltide)
 * Each palette now carries its OWN complete visual identity (primary accent, secondary accent,
 * high-contrast ink-on-accent, and curated display typography) so Motion Craft's orange never
 * clashes with Lime+Teal, Magenta+Gold, or Silver+Bone themes.
 */

export const SHADER_PALETTES = {
  tide: {
    label: "Tide Cyan + Coral",
    accent: "#00d2ff",
    accent2: "#ff6a3d",
    inkOnAccent: "#071318",
    fontDisplay: '"Syne", system-ui, sans-serif',
    fontWeight: "700",
    fontTracking: "-0.035em",
    aRgb: [255, 96, 52],
    bRgb: [0, 210, 255],
    aGl: [1.0, 0.37, 0.2],
    bGl: [0.0, 0.82, 1.0],
  },
  emerald: {
    label: "Lime + Deep Teal",
    accent: "#c8ff3d",
    accent2: "#00d9b8",
    inkOnAccent: "#08140b",
    fontDisplay: '"Bricolage Grotesque", system-ui, sans-serif',
    fontWeight: "700",
    fontTracking: "-0.03em",
    aRgb: [200, 255, 61],
    bRgb: [0, 217, 184],
    aGl: [0.78, 1.0, 0.24],
    bGl: [0.0, 0.85, 0.72],
  },
  violet: {
    label: "Magenta + Gold",
    accent: "#ffd43b",
    accent2: "#ff3d9a",
    inkOnAccent: "#180d14",
    fontDisplay: '"Instrument Serif", Georgia, serif',
    fontWeight: "400",
    fontTracking: "-0.015em",
    aRgb: [255, 61, 154],
    bRgb: [255, 212, 59],
    aGl: [1.0, 0.24, 0.6],
    bGl: [1.0, 0.83, 0.23],
  },
  mono: {
    label: "Silver + Bone",
    accent: "#f0ede6",
    accent2: "#8fa3bd",
    inkOnAccent: "#101216",
    fontDisplay: '"Fraunces", Georgia, serif',
    fontWeight: "600",
    fontTracking: "-0.025em",
    aRgb: [240, 237, 230],
    bRgb: [143, 163, 189],
    aGl: [0.94, 0.93, 0.9],
    bGl: [0.56, 0.64, 0.74],
  },
};

const VERT_SRC = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const AURORA_FRAG_SRC = `
precision mediump float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform vec3 uColorA;
uniform vec3 uColorB;
uniform float uIntensity;

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  vec2 p = uv * 2.0 - 1.0;
  p.x *= uRes.x / max(uRes.y, 1.0);

  vec2 m = (uMouse - 0.5) * 0.7;
  float t = uTime * 0.52;

  float w1 = sin(p.x * 2.0 + t + m.x * 2.2) * cos(p.y * 1.7 - t * 0.65);
  float w2 = sin(p.x * 3.3 - t * 0.85 + p.y * 2.1 + m.y * 2.2);
  float w3 = cos((p.x - p.y) * 2.6 + t * 0.45);
  float ribbon = 0.5 + 0.5 * sin(w1 * 2.4 + w2 * 1.5 + w3 * 1.1);

  vec3 base = vec3(0.032, 0.034, 0.052);
  vec3 tint = mix(uColorA, uColorB, smoothstep(0.12, 0.88, uv.x + w1 * 0.25));
  float glow = pow(ribbon, 1.85) * (0.42 + uIntensity * 0.52);
  float rim = pow(max(0.0, 1.0 - abs(p.y + w1 * 0.35)), 4.0) * 0.28 * uIntensity;
  float vignette = smoothstep(1.6, 0.18, length(p * 0.72));

  vec3 col = base + tint * (glow + rim) * vignette;
  gl_FragColor = vec4(col, 1.0);
}`;

export function createShaderStudio(container, { onStatus } = {}) {
  const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const canvas2d = document.createElement("canvas");
  const canvasGl = document.createElement("canvas");
  [canvas2d, canvasGl].forEach((c) => {
    c.style.position = "absolute";
    c.style.inset = "0";
    c.style.width = "100%";
    c.style.height = "100%";
    c.style.display = "block";
    container.appendChild(c);
  });

  const ctx = canvas2d.getContext("2d");
  const gl = canvasGl.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });

  let glProg = null;
  let glLocs = null;
  if (gl) {
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };
    glProg = gl.createProgram();
    gl.attachShader(glProg, compile(gl.VERTEX_SHADER, VERT_SRC));
    gl.attachShader(glProg, compile(gl.FRAGMENT_SHADER, AURORA_FRAG_SRC));
    gl.linkProgram(glProg);
    gl.useProgram(glProg);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const pos = gl.getAttribLocation(glProg, "aPos");
    gl.enableVertexAttribArray(pos);
    gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

    glLocs = {
      uRes: gl.getUniformLocation(glProg, "uRes"),
      uTime: gl.getUniformLocation(glProg, "uTime"),
      uMouse: gl.getUniformLocation(glProg, "uMouse"),
      uColorA: gl.getUniformLocation(glProg, "uColorA"),
      uColorB: gl.getUniformLocation(glProg, "uColorB"),
      uIntensity: gl.getUniformLocation(glProg, "uIntensity"),
    };
  }

  const cfg = {
    preset: "nebula",
    palette: "emerald",
    speed: 1.0,
    intensity: 0.9,
    pointerReactive: true,
  };

  let width = 1;
  let height = 1;
  let isVisible = false;
  let rafId = 0;
  let elapsed = 0;
  let lastNow = performance.now();
  const pointer = { tx: 0.5, ty: 0.5, x: 0.5, y: 0.5 };

  const particles = Array.from({ length: 135 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.65 + Math.random() * 1.9,
    vx: (Math.random() - 0.5) * 0.018,
    vy: -0.004 - Math.random() * 0.014,
    depth: 0.3 + Math.random() * 0.7,
    alpha: 0.22 + Math.random() * 0.72,
    phase: Math.random() * Math.PI * 2,
  }));

  const emitStatus = () => {
    const engine = cfg.preset === "aurora" && gl ? "WEBGL GLSL" : "CANVAS 2D";
    const runState = reduced()
      ? "STATIC (REDUCED)"
      : isVisible
        ? "ACTIVE · DPR"
        : "PAUSED OFFSCREEN";
    onStatus?.(`${engine} · ${runState}`);
  };

  const syncCanvasVisibility = () => {
    const useGl = cfg.preset === "aurora" && Boolean(gl && glProg);
    canvasGl.style.display = useGl ? "block" : "none";
    canvas2d.style.display = useGl ? "none" : "block";
    emitStatus();
  };

  const resize = () => {
    const r = container.getBoundingClientRect();
    width = Math.max(1, r.width);
    height = Math.max(1, r.height);

    const dpr2d = Math.min(window.devicePixelRatio || 1, 1.75);
    canvas2d.width = Math.round(width * dpr2d);
    canvas2d.height = Math.round(height * dpr2d);
    ctx?.setTransform(dpr2d, 0, 0, dpr2d, 0, 0);

    if (gl) {
      const dprGl = Math.min(window.devicePixelRatio || 1, 1.5);
      canvasGl.width = Math.round(width * dprGl);
      canvasGl.height = Math.round(height * dprGl);
      gl.viewport(0, 0, canvasGl.width, canvasGl.height);
    }
    drawOneFrame(0.016);
  };

  const drawNebula = (dt, pal) => {
    const [ar, ag, ab] = pal.aRgb;
    const [br, bg, bb] = pal.bRgb;
    ctx.fillStyle = "#07070b";
    ctx.fillRect(0, 0, width, height);

    const px = cfg.pointerReactive ? (pointer.x - 0.5) * 44 : 0;
    const py = cfg.pointerReactive ? (pointer.y - 0.5) * 30 : 0;
    const k = cfg.intensity;

    const lx = width * 0.2 + px + Math.sin(elapsed * 0.6) * 18;
    const ly = height * 0.52 + py + Math.cos(elapsed * 0.5) * 14;
    const gL = ctx.createRadialGradient(lx, ly, 12, lx, ly, width * 0.52);
    gL.addColorStop(0, `rgba(${ar},${ag},${ab},${(0.36 * k).toFixed(3)})`);
    gL.addColorStop(0.55, `rgba(${ar},${ag},${ab},${(0.10 * k).toFixed(3)})`);
    gL.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gL;
    ctx.fillRect(0, 0, width, height);

    const rx = width * 0.8 - px + Math.cos(elapsed * 0.55) * 18;
    const ry = height * 0.45 - py + Math.sin(elapsed * 0.45) * 14;
    const gR = ctx.createRadialGradient(rx, ry, 12, rx, ry, width * 0.52);
    gR.addColorStop(0, `rgba(${br},${bg},${bb},${(0.34 * k).toFixed(3)})`);
    gR.addColorStop(0.55, `rgba(${br},${bg},${bb},${(0.09 * k).toFixed(3)})`);
    gR.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gR;
    ctx.fillRect(0, 0, width, height);

    for (const p of particles) {
      if (!reduced()) {
        p.x = (p.x + p.vx * dt * cfg.speed + 1) % 1;
        p.y = (p.y + p.vy * dt * cfg.speed + 1) % 1;
      }
      const x = p.x * width + px * p.depth * 0.75;
      const y = p.y * height + py * p.depth * 0.75;
      const twinkle = 0.65 + 0.35 * Math.sin(elapsed * 2.2 + p.phase);
      const a = Math.min(1, p.alpha * twinkle * k);
      const mix = p.x;
      const r = Math.round(ar * (1 - mix) + br * mix);
      const g = Math.round(ag * (1 - mix) + bg * mix);
      const b = Math.round(ab * (1 - mix) + bb * mix);
      ctx.fillStyle = `rgba(${Math.min(255, r + 75)},${Math.min(255, g + 75)},${Math.min(255, b + 75)},${a.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, p.r, 0, Math.PI * 2);
      ctx.fill();
    }
  };

  const drawHalftone = (pal) => {
    const [ar, ag, ab] = pal.aRgb;
    const [br, bg, bb] = pal.bRgb;
    ctx.fillStyle = "#07090b";
    ctx.fillRect(0, 0, width, height);

    const spacing = Math.max(18, Math.round(width / 38));
    const mx = (cfg.pointerReactive ? pointer.x : 0.62) * width;
    const my = (cfg.pointerReactive ? pointer.y : 0.48) * height;
    const maxDist = Math.hypot(width, height) * 0.46;

    for (let y = spacing * 0.5; y < height; y += spacing) {
      for (let x = spacing * 0.5; x < width; x += spacing) {
        const d = Math.hypot(x - mx, y - my);
        const ripple = Math.sin(d * 0.032 - elapsed * 2.8) * 0.5 + 0.5;
        const proximity = Math.max(0, 1 - d / maxDist);
        const wave = (0.24 + ripple * 0.34 + proximity * 0.66) * cfg.intensity;
        const radius = Math.max(1, Math.min(spacing * 0.4, wave * (spacing * 0.27)));
        const mix = x / width;
        const r = Math.round(ar * (1 - mix) + br * mix);
        const g = Math.round(ag * (1 - mix) + bg * mix);
        const b = Math.round(ab * (1 - mix) + bb * mix);
        const alpha = Math.min(0.92, 0.14 + proximity * 0.62 + ripple * 0.2);
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  const drawHorizon = (pal) => {
    const [ar, ag, ab] = pal.aRgb;
    const [br, bg, bb] = pal.bRgb;
    ctx.fillStyle = "#06060a";
    ctx.fillRect(0, 0, width, height);

    const mx = cfg.pointerReactive ? (pointer.x - 0.5) * 90 : 0;
    const my = cfg.pointerReactive ? (pointer.y - 0.5) * 28 : 0;

    const cx = width * 0.5 + mx;
    const cy = height * 1.06 + my;
    const gH = ctx.createRadialGradient(cx, cy, 10, cx, cy, width * 0.65);
    gH.addColorStop(0, `rgba(${br},${bg},${bb},${(0.42 * cfg.intensity).toFixed(3)})`);
    gH.addColorStop(0.4, `rgba(${ar},${ag},${ab},${(0.18 * cfg.intensity).toFixed(3)})`);
    gH.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = gH;
    ctx.fillRect(0, 0, width, height);

    const layers = 6;
    for (let l = 0; l < layers; l++) {
      const frac = l / (layers - 1);
      ctx.beginPath();
      const baseY = height * (0.48 + frac * 0.36);
      ctx.moveTo(0, height);
      for (let x = 0; x <= width; x += 14) {
        const nx = x / width;
        const y =
          baseY +
          Math.sin(nx * 5.2 + elapsed * (0.9 + frac * 0.4) + l * 1.1) * (16 + frac * 14) * cfg.intensity +
          Math.cos(nx * 2.8 - elapsed * 0.7 + mx * 0.01) * 12;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(width, height);
      ctx.closePath();

      const r = Math.round(ar * (1 - frac) + br * frac);
      const g = Math.round(ag * (1 - frac) + bg * frac);
      const b = Math.round(ab * (1 - frac) + bb * frac);
      ctx.fillStyle = `rgba(${r},${g},${b},${(0.05 + frac * 0.055) * cfg.intensity})`;
      ctx.fill();
      ctx.strokeStyle = `rgba(${Math.min(255, r + 50)},${Math.min(255, g + 50)},${Math.min(255, b + 50)},${(0.16 + frac * 0.24) * cfg.intensity})`;
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }
  };

  const drawAuroraGl = (pal) => {
    if (!gl || !glProg) {
      drawHorizon(pal);
      return;
    }
    gl.useProgram(glProg);
    gl.uniform2f(glLocs.uRes, canvasGl.width, canvasGl.height);
    gl.uniform1f(glLocs.uTime, elapsed);
    gl.uniform2f(
      glLocs.uMouse,
      cfg.pointerReactive ? pointer.x : 0.5,
      cfg.pointerReactive ? 1.0 - pointer.y : 0.5
    );
    gl.uniform3fv(glLocs.uColorA, pal.aGl);
    gl.uniform3fv(glLocs.uColorB, pal.bGl);
    gl.uniform1f(glLocs.uIntensity, cfg.intensity);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const drawOneFrame = (dt) => {
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 5);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 5);
    const pal = SHADER_PALETTES[cfg.palette] || SHADER_PALETTES.tide;

    if (cfg.preset === "aurora") drawAuroraGl(pal);
    else if (cfg.preset === "halftone") drawHalftone(pal);
    else if (cfg.preset === "horizon") drawHorizon(pal);
    else drawNebula(dt, pal);
  };

  const loop = (now) => {
    if (!isVisible || document.hidden) return;
    const dt = Math.min((now - lastNow) / 1000, 0.05);
    lastNow = now;
    if (!reduced()) elapsed += dt * cfg.speed;
    drawOneFrame(dt);
    if (!reduced()) rafId = requestAnimationFrame(loop);
  };

  const startLoop = () => {
    cancelAnimationFrame(rafId);
    if (!isVisible || reduced()) {
      drawOneFrame(0.016);
      return;
    }
    lastNow = performance.now();
    rafId = requestAnimationFrame(loop);
  };

  const onPointerMove = (e) => {
    const r = container.getBoundingClientRect();
    pointer.tx = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(r.width, 1)));
    pointer.ty = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(r.height, 1)));
  };

  const onPointerLeave = () => {
    pointer.tx = 0.5;
    pointer.ty = 0.5;
  };

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting);
      emitStatus();
      if (isVisible) startLoop();
      else cancelAnimationFrame(rafId);
    },
    { threshold: 0.05 }
  );

  syncCanvasVisibility();
  resize();
  io.observe(container);
  window.addEventListener("resize", resize);
  container.addEventListener("pointermove", onPointerMove, { passive: true });
  container.addEventListener("pointerleave", onPointerLeave);

  return {
    updateConfig(patch) {
      Object.assign(cfg, patch);
      syncCanvasVisibility();
      drawOneFrame(0.016);
    },
    getConfig: () => ({ ...cfg }),
    destroy() {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      container.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("pointerleave", onPointerLeave);
    },
  };
}
