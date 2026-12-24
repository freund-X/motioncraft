// Zero-cost Three.js (MIT) + Rapier WASM (Apache-2.0) starter:
// Dynamic 3D objects spawn on pointer hold, collide against headline bounding boxes,
// pause automatically offscreen, and dispose cleanly on unmount.
import * as THREE from "three";
import RAPIER from "@dimforge/rapier3d-compat";

export async function mountHeadlinePhysicsSandbox({
  container,
  headlineEl,
  maxItems = 80,
} = {}) {
  if (!container || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return { destroy() {} };
  }

  await RAPIER.init();
  const world = new RAPIER.World({ x: 0, y: -9.81, z: 0 });

  const scene = new THREE.Scene();
  const width = Math.max(1, container.clientWidth);
  const height = Math.max(1, container.clientHeight);

  const frustum = 10;
  const aspect = width / height;
  const camera = new THREE.OrthographicCamera(
    (-frustum * aspect) / 2,
    (frustum * aspect) / 2,
    frustum / 2,
    -frustum / 2,
    0.1,
    100
  );
  camera.position.z = 16;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setSize(width, height);
  container.appendChild(renderer.domElement);

  const light = new THREE.DirectionalLight(0xffffff, 1.4);
  light.position.set(4, 8, 10);
  scene.add(light, new THREE.AmbientLight(0xffffff, 0.55));

  // Static viewport floor & walls
  const halfW = (frustum * aspect) / 2;
  const halfH = frustum / 2;
  world.createCollider(RAPIER.ColliderDesc.cuboid(halfW + 1, 0.5, 2).setTranslation(0, -halfH - 0.5, 0));
  world.createCollider(RAPIER.ColliderDesc.cuboid(0.5, halfH + 4, 2).setTranslation(-halfW - 0.5, 0, 0));
  world.createCollider(RAPIER.ColliderDesc.cuboid(0.5, halfH + 4, 2).setTranslation(halfW + 0.5, 0, 0));

  // Sync static collider to headline DOM element
  let headlineBody = null;
  const syncHeadlineCollider = () => {
    if (!headlineEl) return;
    if (headlineBody) world.removeRigidBody(headlineBody);
    const cr = container.getBoundingClientRect();
    const hr = headlineEl.getBoundingClientRect();
    const cx = ((hr.left - cr.left + hr.width / 2) / Math.max(cr.width, 1) - 0.5) * frustum * aspect;
    const cy = (0.5 - (hr.top - cr.top + hr.height / 2) / Math.max(cr.height, 1)) * frustum;
    const hx = (hr.width / Math.max(cr.width, 1)) * frustum * aspect * 0.5;
    const hy = (hr.height / Math.max(cr.height, 1)) * frustum * 0.42;
    headlineBody = world.createRigidBody(RAPIER.RigidBodyDesc.fixed().setTranslation(cx, cy, 0));
    world.createCollider(RAPIER.ColliderDesc.cuboid(hx, hy, 1.2).setRestitution(0.45), headlineBody);
  };
  syncHeadlineCollider();

  // InstancedMesh pool for crisp 120fps physics particles
  const radius = 0.28;
  const geo = new THREE.IcosahedronGeometry(radius, 1);
  const mat = new THREE.MeshStandardMaterial({ color: 0xff5a2e, roughness: 0.35, metalness: 0.15 });
  const mesh = new THREE.InstancedMesh(geo, mat, maxItems);
  mesh.count = 0;
  scene.add(mesh);

  const bodies = [];
  const dummy = new THREE.Object3D();

  const spawnItem = (worldX, worldY) => {
    if (bodies.length >= maxItems) return;
    const body = world.createRigidBody(
      RAPIER.RigidBodyDesc.dynamic()
        .setTranslation(worldX, worldY, 0)
        .setLinvel((Math.random() - 0.5) * 2.5, 2.2 + Math.random() * 2, 0)
    );
    world.createCollider(RAPIER.ColliderDesc.ball(radius).setRestitution(0.55).setFriction(0.4), body);
    bodies.push(body);
    mesh.count = bodies.length;
  };

  let holding = false;
  let pointerWorldX = 0;
  let pointerWorldY = halfH - 0.8;
  let spawnTimer = 0;
  let visible = true;
  let rafId = 0;

  const onDown = (e) => {
    holding = true;
    const r = container.getBoundingClientRect();
    pointerWorldX = ((e.clientX - r.left) / Math.max(r.width, 1) - 0.5) * frustum * aspect;
    pointerWorldY = (0.5 - (e.clientY - r.top) / Math.max(r.height, 1)) * frustum;
    spawnItem(pointerWorldX, pointerWorldY);
  };
  const onUp = () => (holding = false);

  const loop = () => {
    if (!visible || document.hidden) return;
    if (holding && (spawnTimer += 1) % 4 === 0) spawnItem(pointerWorldX, pointerWorldY);
    world.step();

    for (let i = 0; i < bodies.length; i++) {
      const t = bodies[i].translation();
      const rot = bodies[i].rotation();
      dummy.position.set(t.x, t.y, t.z);
      dummy.quaternion.set(rot.x, rot.y, rot.z, rot.w);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
    rafId = requestAnimationFrame(loop);
  };

  const io = new IntersectionObserver((entries) => {
    visible = Boolean(entries[0]?.isIntersecting);
    if (visible) rafId = requestAnimationFrame(loop);
    else cancelAnimationFrame(rafId);
  });

  container.addEventListener("pointerdown", onDown);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("resize", syncHeadlineCollider);
  io.observe(container);
  rafId = requestAnimationFrame(loop);

  return {
    destroy() {
      cancelAnimationFrame(rafId);
      io.disconnect();
      container.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("resize", syncHeadlineCollider);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      world.free();
    },
  };
}
