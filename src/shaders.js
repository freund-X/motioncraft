/**
 * Zero-Dependency Atmospheric Shader & Canvas Studio (Inspired by Scrolltide)
 * 6 live presets:
 *  - "nebula"   : Dual-Tone Particle Nebula (Canvas 2D)
 *  - "aurora"   : Fluid GLSL Aurora Mesh (Raw WebGL fragment shader)
 *  - "halftone" : Interactive Halftone Dot Matrix (Canvas 2D)
 *  - "horizon"  : Liquid Specular Horizon (Canvas 2D)
 *  - "reeded"   : Reeded / Fluted Glass Refraction + Clear Cursor Lens (Raw WebGL texture shader)
 *  - "dither"   : 1-Bit Ordered 4x4 Bayer Dither Morphing Orb (Canvas 2D)
 *
 * Each palette carries its OWN complete visual identity (accent, secondary, ink-on-accent,
 * display typography) so Motion Craft's brand orange never clashes with other themes.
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

const REEDED_FRAG_SRC = `
precision mediump float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform float uImgAspect;
uniform float uTime;
uniform vec2 uMouse;
uniform float uIntensity;
uniform vec3 uRimColor;

vec2 coverUv(vec2 uv, float canvasAspect, float imgAspect) {
  vec2 scale = vec2(1.0);
  if (canvasAspect > imgAspect) scale.y = imgAspect / canvasAspect;
  else scale.x = canvasAspect / imgAspect;
  return (uv - 0.5) * scale + 0.5;
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  float aspect = uRes.x / max(uRes.y, 1.0);

  vec2 d = (uv - uMouse) * vec2(aspect, 1.0);
  float dist = length(d);
  float lensRadius = 0.23;
  float lensMask = 1.0 - smoothstep(lensRadius - 0.045, lensRadius + 0.025, dist);

  float ribs = mix(14.0, 42.0, clamp(uIntensity, 0.2, 1.4) / 1.4);
  float flutePhase = uv.x * ribs * 6.2831853 + sin(uTime * 0.75 + uv.y * 2.1) * 0.38;
  float refractAmt = sin(flutePhase) * 0.019 * uIntensity * (1.0 - lensMask);
  float spec = pow(max(0.0, cos(flutePhase)), 6.0) * 0.14 * (1.0 - lensMask);

  vec2 baseUv = coverUv(uv + vec2(refractAmt, 0.0), aspect, uImgAspect);
  vec2 rUv = coverUv(uv + vec2(refractAmt * 1.32, 0.0), aspect, uImgAspect);
  vec2 bUv = coverUv(uv + vec2(refractAmt * 0.70, 0.0), aspect, uImgAspect);

  vec3 refracted = vec3(
    texture2D(uTex, clamp(rUv, 0.0, 1.0)).r,
    texture2D(uTex, clamp(baseUv, 0.0, 1.0)).g,
    texture2D(uTex, clamp(bUv, 0.0, 1.0)).b
  ) + spec * vec3(0.95, 0.98, 1.0);

  vec3 sharp = texture2D(uTex, clamp(coverUv(uv, aspect, uImgAspect), 0.0, 1.0)).rgb;
  float rim = exp(-pow((dist - lensRadius) / 0.013, 2.0)) * 0.52;
  vec3 col = mix(refracted, sharp, lensMask) + uRimColor * rim;

  // Keep subtle bottom-left readability depth for overlaid headline
  float fade = smoothstep(0.0, 0.75, length((uv - vec2(0.18, 0.22)) * vec2(aspect, 1.0)));
  col *= mix(0.68, 1.0, fade);

  gl_FragColor = vec4(col, 1.0);
}`;

const BAYER_4X4 = [
  0, 8, 2, 10,
  12, 4, 14, 6,
  3, 11, 1, 9,
  15, 7, 13, 5,
];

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

  // Offscreen buffer for crisp 1-bit Bayer dither
  const ditherCanvas = document.createElement("canvas");
  const ditherCtx = ditherCanvas.getContext("2d");
  let ditherImgData = null;

  let glProg = null;
  let glLocs = null;
  let glReededProg = null;
  let glReededLocs = null;
  let reededTex = null;
  let reededImgAspect = 16 / 9;

  if (gl) {
    const compile = (type, src) => {
      const s = gl.createShader(type);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);

    const buildProg = (fragSrc) => {
      const p = gl.createProgram();
      gl.attachShader(p, compile(gl.VERTEX_SHADER, VERT_SRC));
      gl.attachShader(p, compile(gl.FRAGMENT_SHADER, fragSrc));
      gl.linkProgram(p);
      return p;
    };

    // Program 1: Fluid GLSL Aurora
    glProg = buildProg(AURORA_FRAG_SRC);
    const posAurora = gl.getAttribLocation(glProg, "aPos");
    gl.useProgram(glProg);
    gl.enableVertexAttribArray(posAurora);
    gl.vertexAttribPointer(posAurora, 2, gl.FLOAT, false, 0, 0);
    glLocs = {
      uRes: gl.getUniformLocation(glProg, "uRes"),
      uTime: gl.getUniformLocation(glProg, "uTime"),
      uMouse: gl.getUniformLocation(glProg, "uMouse"),
      uColorA: gl.getUniformLocation(glProg, "uColorA"),
      uColorB: gl.getUniformLocation(glProg, "uColorB"),
      uIntensity: gl.getUniformLocation(glProg, "uIntensity"),
    };

    // Program 2: Reeded Glass Refraction + Clear Cursor Lens
    glReededProg = buildProg(REEDED_FRAG_SRC);
    const posReeded = gl.getAttribLocation(glReededProg, "aPos");
    gl.useProgram(glReededProg);
    gl.enableVertexAttribArray(posReeded);
    gl.vertexAttribPointer(posReeded, 2, gl.FLOAT, false, 0, 0);
    glReededLocs = {
      uTex: gl.getUniformLocation(glReededProg, "uTex"),
      uRes: gl.getUniformLocation(glReededProg, "uRes"),
      uImgAspect: gl.getUniformLocation(glReededProg, "uImgAspect"),
      uTime: gl.getUniformLocation(glReededProg, "uTime"),
      uMouse: gl.getUniformLocation(glReededProg, "uMouse"),
      uIntensity: gl.getUniformLocation(glReededProg, "uIntensity"),
      uRimColor: gl.getUniformLocation(glReededProg, "uRimColor"),
    };

    // Same-origin studio photography texture
    reededTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, reededTex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([14, 15, 20, 255]));

    const texImg = new Image();
    texImg.src = "./assets/images/studio-reel.jpg";
    texImg.onload = () => {
      reededImgAspect = texImg.naturalWidth / Math.max(texImg.naturalHeight, 1);
      gl.bindTexture(gl.TEXTURE_2D, reededTex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, texImg);
      if (cfg.preset === "reeded") drawOneFrame(0.016);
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
  const pointer = { tx: 0.5, ty: 0.5, x: 0.5, y: 0.5, inside: false };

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

  const isGlPreset = () => (cfg.preset === "aurora" && Boolean(gl && glProg)) || (cfg.preset === "reeded" && Boolean(gl && glReededProg));

  const emitStatus = () => {
    const engine = isGlPreset() ? "WEBGL GLSL" : "CANVAS 2D";
    const runState = reduced()
      ? "STATIC (REDUCED)"
      : isVisible
        ? "ACTIVE · DPR"
        : "PAUSED OFFSCREEN";
    onStatus?.(`${engine} · ${runState}`);
  };

  const syncCanvasVisibility = () => {
    const useGl = isGlPreset();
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

    // Resize low-res Bayer dither buffer
    ditherCanvas.width = Math.max(48, Math.round(width / 4));
    ditherCanvas.height = Math.max(32, Math.round(height / 4));
    ditherImgData = ditherCtx ? ditherCtx.createImageData(ditherCanvas.width, ditherCanvas.height) : null;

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

  // Preset 6: 1-Bit Ordered 4x4 Bayer Dither morphing between sphere & torus ring
  const drawDither = (pal) => {
    if (!ditherCtx || !ditherImgData) return;
    const dw = ditherCanvas.width;
    const dh = ditherCanvas.height;
    const data = ditherImgData.data;
    const [ar, ag, ab] = pal.aRgb;
    const [br, bg, bb] = pal.bRgb;
    const aspect = dw / Math.max(dh, 1);

    const lx = (cfg.pointerReactive && pointer.inside ? pointer.x - 0.5 : Math.sin(elapsed * 0.65) * 0.35) * 1.8;
    const ly = (cfg.pointerReactive && pointer.inside ? 0.5 - pointer.y : Math.cos(elapsed * 0.45) * 0.3) * 1.4;
    const morph = 0.5 + 0.5 * Math.sin(elapsed * 0.85);
    const rotA = elapsed * 0.7;
    const cosA = Math.cos(rotA);
    const sinA = Math.sin(rotA);

    let idx = 0;
    for (let y = 0; y < dh; y++) {
      const ny = (0.5 - y / dh) * 2.0;
      const by = (y & 3) * 4;
      for (let x = 0; x < dw; x++) {
        // Place hero sculpture slightly right of headline text
        const nx = (x / dw - 0.62) * 2.0 * aspect;
        const r = Math.hypot(nx, ny);

        // Morphing shaded sphere <-> tilted Saturn/torus ring
        const rx = nx * cosA - ny * sinA;
        const ry = nx * sinA + ny * cosA;
        const sphereMask = r < 0.74 ? Math.sqrt(Math.max(0, 0.74 * 0.74 - r * r)) / 0.74 : 0;
        const ringDist = Math.abs(Math.hypot(rx * 0.82, ry * 1.65) - 0.88);
        const ringMask = Math.max(0, 1 - ringDist / 0.14);

        let lum = 0.04;
        if (sphereMask > 0) {
          const nz = sphereMask;
          const dot = Math.max(0, (nx * lx + ny * ly + nz * 0.85) / 1.18);
          lum = Math.max(lum, dot * 0.92 * cfg.intensity + (1 - nz) * 0.16 * morph);
        }
        if (ringMask > 0) {
          const band = ringMask * (0.55 + 0.45 * morph);
          lum = Math.max(lum, band * 0.82 * cfg.intensity);
        }
        // Subtle ambient halo
        lum += Math.exp(-r * 2.2) * 0.18 * cfg.intensity;

        const threshold = (BAYER_4X4[by + (x & 3)] + 0.5) / 16.0;
        const on = lum > threshold;

        if (on) {
          const useB = nx > 0.08 + Math.sin(elapsed * 0.5) * 0.18;
          data[idx++] = useB ? br : ar;
          data[idx++] = useB ? bg : ag;
          data[idx++] = useB ? bb : ab;
          data[idx++] = 255;
        } else {
          data[idx++] = 7;
          data[idx++] = 8;
          data[idx++] = 12;
          data[idx++] = 255;
        }
      }
    }

    ditherCtx.putImageData(ditherImgData, 0, 0);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(ditherCanvas, 0, 0, width, height);
    ctx.imageSmoothingEnabled = true;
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

  const drawReededGl = (pal) => {
    if (!gl || !glReededProg || !reededTex) {
      drawHorizon(pal);
      return;
    }
    const usePointer = cfg.pointerReactive && pointer.inside;
    const mx = usePointer ? pointer.x : 0.56 + Math.sin(elapsed * 0.65) * 0.18;
    const my = usePointer ? 1.0 - pointer.y : 0.52 + Math.cos(elapsed * 0.48) * 0.14;

    gl.useProgram(glReededProg);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, reededTex);
    gl.uniform1i(glReededLocs.uTex, 0);
    gl.uniform2f(glReededLocs.uRes, canvasGl.width, canvasGl.height);
    gl.uniform1f(glReededLocs.uImgAspect, reededImgAspect);
    gl.uniform1f(glReededLocs.uTime, elapsed);
    gl.uniform2f(glReededLocs.uMouse, mx, my);
    gl.uniform1f(glReededLocs.uIntensity, cfg.intensity);
    gl.uniform3fv(glReededLocs.uRimColor, pal.aGl);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const drawOneFrame = (dt) => {
    pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 6);
    pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 6);
    const pal = SHADER_PALETTES[cfg.palette] || SHADER_PALETTES.emerald;

    if (cfg.preset === "aurora") drawAuroraGl(pal);
    else if (cfg.preset === "reeded") drawReededGl(pal);
    else if (cfg.preset === "halftone") drawHalftone(pal);
    else if (cfg.preset === "horizon") drawHorizon(pal);
    else if (cfg.preset === "dither") drawDither(pal);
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
    pointer.inside = true;
    pointer.tx = Math.max(0, Math.min(1, (e.clientX - r.left) / Math.max(r.width, 1)));
    pointer.ty = Math.max(0, Math.min(1, (e.clientY - r.top) / Math.max(r.height, 1)));
  };

  const onPointerLeave = () => {
    pointer.inside = false;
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
