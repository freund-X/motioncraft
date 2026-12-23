// Zero-dependency Raw WebGL Fluid Aurora Mesh Fragment Shader
// Single fullscreen triangle (no Three.js needed), DPR-capped, IntersectionObserver-paused.

const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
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

  vec2 m = (uMouse - 0.5) * 0.6;
  float t = uTime * 0.45;

  float w1 = sin(p.x * 2.1 + t + m.x * 2.0) * cos(p.y * 1.8 - t * 0.7);
  float w2 = sin(p.x * 3.4 - t * 0.8 + p.y * 2.2 + m.y * 2.0);
  float wave = 0.5 + 0.5 * sin(w1 * 2.2 + w2 * 1.4 + t * 0.4);

  vec3 base = vec3(0.035, 0.038, 0.055);
  vec3 tint = mix(uColorA, uColorB, smoothstep(0.15, 0.88, uv.x + w1 * 0.22));
  float glow = pow(wave, 2.2) * (0.55 + uIntensity * 0.45);
  float vignette = smoothstep(1.45, 0.25, length(p * 0.78));

  vec3 col = base + tint * glow * vignette;
  gl_FragColor = vec4(col, 1.0);
}`;

export function mountFluidAurora(canvas, {
  colorA = [1.0, 0.30, 0.18],
  colorB = [0.0, 0.82, 1.0],
  speed = 1,
  intensity = 0.8,
} = {}) {
  const gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;

  const compile = (type, src) => {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    return sh;
  };

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, "uRes");
  const uTime = gl.getUniformLocation(prog, "uTime");
  const uMouse = gl.getUniformLocation(prog, "uMouse");
  const uColorA = gl.getUniformLocation(prog, "uColorA");
  const uColorB = gl.getUniformLocation(prog, "uColorB");
  const uIntensity = gl.getUniformLocation(prog, "uIntensity");

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let visible = true;
  let rafId = 0;
  let elapsed = 0;
  let lastT = performance.now();
  const mouse = { x: 0.5, y: 0.5 };

  const resize = () => {
    const r = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };

  const render = (now) => {
    if (!visible || document.hidden) return;
    const dt = Math.min((now - lastT) / 1000, 0.05);
    lastT = now;
    if (!reduced) elapsed += dt * speed;

    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, elapsed);
    gl.uniform2f(uMouse, mouse.x, mouse.y);
    gl.uniform3fv(uColorA, colorA);
    gl.uniform3fv(uColorB, colorB);
    gl.uniform1f(uIntensity, intensity);
    gl.drawArrays(gl.TRIANGLES, 0, 3);

    if (!reduced) rafId = requestAnimationFrame(render);
  };

  const io = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
    if (visible && !reduced) {
      lastT = performance.now();
      rafId = requestAnimationFrame(render);
    } else {
      cancelAnimationFrame(rafId);
    }
  });

  resize();
  render(performance.now());
  io.observe(canvas);
  window.addEventListener("resize", resize);

  return {
    destroy() {
      cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener("resize", resize);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
  };
}
