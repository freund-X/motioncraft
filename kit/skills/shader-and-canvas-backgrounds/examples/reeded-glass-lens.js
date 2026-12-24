// Zero-dependency WebGL Reeded / Fluted Glass Refraction + Clear Cursor Lens
// Renders real photography through breathing vertical glass flutes with subtle RGB chromatic
// split and a crisp, undistorted circular lens tracking the cursor (autonomous drift when idle).

const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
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
  float lensRadius = 0.22;
  float lensMask = 1.0 - smoothstep(lensRadius - 0.04, lensRadius + 0.03, dist);

  float ribs = mix(14.0, 40.0, clamp(uIntensity, 0.2, 1.4));
  float flutePhase = uv.x * ribs * 6.2831853 + sin(uTime * 0.7 + uv.y * 2.0) * 0.35;
  float refractAmt = sin(flutePhase) * 0.018 * uIntensity * (1.0 - lensMask);
  float spec = pow(max(0.0, cos(flutePhase)), 6.0) * 0.14 * (1.0 - lensMask);

  vec2 baseUv = coverUv(uv + vec2(refractAmt, 0.0), aspect, uImgAspect);
  vec2 rUv = coverUv(uv + vec2(refractAmt * 1.28, 0.0), aspect, uImgAspect);
  vec2 bUv = coverUv(uv + vec2(refractAmt * 0.72, 0.0), aspect, uImgAspect);

  vec3 refracted = vec3(
    texture2D(uTex, clamp(rUv, 0.0, 1.0)).r,
    texture2D(uTex, clamp(baseUv, 0.0, 1.0)).g,
    texture2D(uTex, clamp(bUv, 0.0, 1.0)).b
  ) + spec * vec3(0.95, 0.98, 1.0);

  vec3 sharp = texture2D(uTex, clamp(coverUv(uv, aspect, uImgAspect), 0.0, 1.0)).rgb;
  float rim = exp(-pow((dist - lensRadius) / 0.012, 2.0)) * 0.45;
  vec3 col = mix(refracted, sharp, lensMask) + uRimColor * rim;

  gl_FragColor = vec4(col, 1.0);
}`;

export function mountReededGlassLens(canvas, imageUrl, { rimColor = [0.78, 1.0, 0.24], intensity = 0.9 } = {}) {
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
  const pos = gl.getAttribLocation(prog, "aPos");
  gl.enableVertexAttribArray(pos);
  gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([14, 15, 20, 255]));

  let imgAspect = 16 / 9;
  const img = new Image();
  img.crossOrigin = "anonymous";
  img.src = imageUrl;
  img.onload = () => {
    imgAspect = img.naturalWidth / Math.max(img.naturalHeight, 1);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  };

  const locs = {
    uTex: gl.getUniformLocation(prog, "uTex"),
    uRes: gl.getUniformLocation(prog, "uRes"),
    uImgAspect: gl.getUniformLocation(prog, "uImgAspect"),
    uTime: gl.getUniformLocation(prog, "uTime"),
    uMouse: gl.getUniformLocation(prog, "uMouse"),
    uIntensity: gl.getUniformLocation(prog, "uIntensity"),
    uRimColor: gl.getUniformLocation(prog, "uRimColor"),
  };

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointer = { x: 0.5, y: 0.5, inside: false };
  let elapsed = 0;
  let lastT = performance.now();
  let visible = true;
  let rafId = 0;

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
    if (!reduced) elapsed += dt;

    const mx = pointer.inside ? pointer.x : 0.5 + Math.sin(elapsed * 0.65) * 0.22;
    const my = pointer.inside ? pointer.y : 0.5 + Math.cos(elapsed * 0.45) * 0.16;

    gl.useProgram(prog);
    gl.uniform1i(locs.uTex, 0);
    gl.uniform2f(locs.uRes, canvas.width, canvas.height);
    gl.uniform1f(locs.uImgAspect, imgAspect);
    gl.uniform1f(locs.uTime, elapsed);
    gl.uniform2f(locs.uMouse, mx, my);
    gl.uniform1f(locs.uIntensity, intensity);
    gl.uniform3fv(locs.uRimColor, rimColor);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!reduced) rafId = requestAnimationFrame(render);
  };

  const onMove = (e) => {
    const r = canvas.getBoundingClientRect();
    pointer.inside = true;
    pointer.x = (e.clientX - r.left) / Math.max(r.width, 1);
    pointer.y = 1 - (e.clientY - r.top) / Math.max(r.height, 1);
  };
  const onLeave = () => (pointer.inside = false);

  const io = new IntersectionObserver((entries) => {
    visible = Boolean(entries[0]?.isIntersecting);
    if (visible && !reduced) {
      lastT = performance.now();
      rafId = requestAnimationFrame(render);
    } else {
      cancelAnimationFrame(rafId);
    }
  });

  resize();
  io.observe(canvas);
  canvas.addEventListener("pointermove", onMove, { passive: true });
  canvas.addEventListener("pointerleave", onLeave);
  window.addEventListener("resize", resize);
  render(performance.now());

  return {
    destroy() {
      cancelAnimationFrame(rafId);
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
      gl.deleteTexture(tex);
      gl.deleteBuffer(buf);
      gl.deleteProgram(prog);
    },
  };
}
