import * as THREE from "three";
import { box, breathe, createMaterials, createRenderer, disposeScene, prepare, palette, studioLight } from "./parts";

export type SceneHandle = { start(): void; stop(): void; dispose(): void };
/** Cursor in scene units, measured from the centre of the region. Drifts back to 0,0 when the cursor leaves. */
export type Pointer = { x: number; y: number; on: number };
export type Update = (time: number, pointer: Pointer) => void;
export type Kit = { root: THREE.Group; m: ReturnType<typeof stageMaterials> };
/** Adds objects to `root` (about 8 units wide and high) and returns what happens every frame. */
export type Build = (kit: Kit) => Update;

export const solid = (color: string, roughness = 0.36) => new THREE.MeshStandardMaterial({ color, roughness });
const stageMaterials = () => ({ ...createMaterials(), sky: solid("#62bff2"), orange: solid("#f37046"), purple: solid("#7b76ee") });

export const mesh = <M extends THREE.Material>(geometry: THREE.BufferGeometry, material: M, x = 0, y = 0, z = 0) => {
  const object = new THREE.Mesh(geometry, material);
  object.position.set(x, y, z);
  return object;
};
export const block = (w: number, h: number, d: number, material: THREE.Material, x = 0, y = 0, z = 0, radius = 0.12) =>
  mesh(box(w, h, d, Math.min(radius, w * 0.45, h * 0.45, d * 0.45)), material, x, y, z);
export const ball = (radius: number, material: THREE.Material, x = 0, y = 0, z = 0) => mesh(new THREE.SphereGeometry(radius, 40, 28), material, x, y, z);
export const rod = (radius: number, height: number, material: THREE.Material, x = 0, y = 0, z = 0) =>
  mesh(new THREE.CylinderGeometry(radius, radius, height, 40), material, x, y, z);
export const group = (...objects: THREE.Object3D[]) => {
  const holder = new THREE.Group();
  if (objects.length) holder.add(...objects);
  return holder;
};
export const polygon = (points: number[][]) => new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
export const extrude = (shape: THREE.Shape, depth: number, material: THREE.Material, bevel = 0.05) => {
  const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3, curveSegments: 32 });
  geometry.translate(0, 0, -depth / 2);
  return new THREE.Mesh(geometry, material);
};
export const ringPart = (inner: number, outer: number, from: number, to: number) => {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outer, from, to, false);
  shape.absarc(0, 0, inner, to, from, true);
  shape.closePath();
  return shape;
};
/** 0 before `from`, 1 after `to`, eased between. */
export const ease = (value: number, from: number, to: number) => THREE.MathUtils.smoothstep(value, from, to);
export const loop = (time: number, seconds: number) => (time / seconds) % 1;
export const grow = (object: THREE.Object3D, amount: number) => object.scale.setScalar(Math.max(0.001, amount));
export const link = (from: THREE.Vector3, to: THREE.Vector3, radius: number, material: THREE.Material) => {
  const span = to.clone().sub(from);
  const line = mesh(new THREE.CylinderGeometry(radius, radius, span.length(), 8), material);
  line.position.copy(from).addScaledVector(span, 0.5);
  line.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), span.normalize());
  return line;
};

/** Points the camera so that 8.4 x 8.4 scene units fill `region`, wherever the layout puts it. */
export function frameRegion(renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera, area: HTMLElement, region: HTMLElement) {
  const { clientWidth: width, clientHeight: height } = area;
  const inner = region.getBoundingClientRect();
  const outer = area.getBoundingClientRect();
  if (!width || !height || !inner.width || !inner.height) return false;
  const unit = Math.min(inner.width, inner.height) / 8.4;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, width < 760 ? 1.5 : 1.75));
  renderer.setSize(width, height, false);
  camera.aspect = width / height;
  camera.position.z = height / unit / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
  camera.setViewOffset(width, height, width / 2 - (inner.left - outer.left + inner.width / 2), height / 2 - (inner.top - outer.top + inner.height / 2), width, height);
  camera.updateProjectionMatrix();
  return true;
}

/** Light grey studio: soft room light, one key light, and a wall that only shows shadows. */
export function studioScene(renderer: THREE.WebGLRenderer) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(palette.studio);
  const freeLight = studioLight(renderer, scene, 0.55);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  const key = new THREE.DirectionalLight("#ffffff", 2.6);
  key.position.set(-6, 9, 10);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -10, right: 10, top: 8, bottom: -8, near: 1, far: 34 });
  key.shadow.normalBias = 0.04;
  key.shadow.radius = 5;
  const backdrop = new THREE.Mesh(new THREE.PlaneGeometry(80, 50), new THREE.ShadowMaterial({ opacity: 0.13 }));
  backdrop.position.z = -3.6;
  backdrop.receiveShadow = true;
  scene.add(key, backdrop);
  return { scene, freeLight };
}

export const castShadows = (object: THREE.Object3D) =>
  object.traverse((child) => {
    child.castShadow = child.receiveShadow = !(child instanceof THREE.Mesh && child.material.transparent);
  });

/** Draws every frame while started. The canvas can be reused when the visitor comes back, so its context is left clean. */
export function runner(renderer: THREE.WebGLRenderer, draw: (dt: number) => void, release: () => void): SceneHandle {
  let frame = 0;
  let last = 0;
  const run = (now: number) => {
    frame = requestAnimationFrame(run);
    draw(Math.max(0, Math.min(0.05, (now - last) / 1000)));
    last = now;
  };
  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  return {
    start() {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(run);
    },
    stop,
    dispose() {
      stop();
      release();
      renderer.resetState();
      renderer.dispose();
    },
  };
}

export async function createStage(canvas: HTMLCanvasElement, area: HTMLElement, region: HTMLElement, build: Build): Promise<SceneHandle> {
  const renderer = createRenderer(canvas);
  await breathe();
  const { scene, freeLight } = studioScene(renderer);
  const camera = new THREE.PerspectiveCamera(32, 2, 0.1, 120);
  const root = new THREE.Group();
  const holder = group(root);
  scene.add(holder);
  await breathe();
  const update = build({ root, m: stageMaterials() });
  castShadows(root);

  const target: Pointer = { x: 0, y: 0, on: 0 };
  const pointer: Pointer = { x: 0, y: 0, on: 0 };
  const onMove = (event: PointerEvent) => {
    const rect = region.getBoundingClientRect();
    const unit = Math.min(rect.width, rect.height) / 8.4;
    target.x = THREE.MathUtils.clamp((event.clientX - rect.left - rect.width / 2) / unit, -8, 6);
    target.y = THREE.MathUtils.clamp(-(event.clientY - rect.top - rect.height / 2) / unit, -5, 5);
    target.on = 1;
  };
  const onLeave = () => {
    target.x = target.y = target.on = 0;
  };
  area.addEventListener("pointermove", onMove, { passive: true });
  area.addEventListener("pointerleave", onLeave);

  let time = 1.5;
  const draw = (dt: number) => {
    time += dt;
    const follow = 1 - Math.exp(-6 * dt);
    pointer.x += (target.x - pointer.x) * follow;
    pointer.y += (target.y - pointer.y) * follow;
    pointer.on += (target.on - pointer.on) * follow;
    holder.rotation.set(-pointer.y * 0.03, pointer.x * 0.035, 0);
    update(time, pointer);
    renderer.render(scene, camera);
  };
  const fit = () => {
    if (frameRegion(renderer, camera, area, region)) draw(0);
  };
  // The still picture stays until every material is ready, so nothing freezes.
  frameRegion(renderer, camera, area, region);
  await breathe();
  await prepare(renderer, scene, camera);
  const observer = new ResizeObserver(fit);
  observer.observe(area);
  fit();

  return runner(renderer, draw, () => {
    observer.disconnect();
    area.removeEventListener("pointermove", onMove);
    area.removeEventListener("pointerleave", onLeave);
    disposeScene(scene);
    freeLight();
  });
}
