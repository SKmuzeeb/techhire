import * as THREE from "three";
import {
  apiModule, breathe, createMaterials, createRenderer, database, disposeScene, prepare, interfaceTexture, palette, studioLight, uiPiece, uiPieces,
} from "./parts";
import type { SceneHandle } from "./stage";

/** Distances along the flight. The camera travels down the negative z axis through one product. */
const gates = { interface: 0, services: -26, tests: -50, data: -74, servers: -100, exit: -156 };
const smooth = (value: number, from: number, to: number) => THREE.MathUtils.smoothstep(value, from, to);

/** Cloud bands and craters in greys, painted once. The planet's colour tints it. */
function planetTexture(seed: number) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const paint = canvas.getContext("2d") as CanvasRenderingContext2D;
  let state = seed * 9301;
  const random = () => (state = (state * 9301 + 49297) % 233280) / 233280;
  paint.fillStyle = "#b4b4b4";
  paint.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 46; i++) {
    const shade = 90 + random() * 150;
    paint.fillStyle = `rgba(${shade}, ${shade}, ${shade}, 0.3)`;
    const y = random() * 512;
    const thick = 6 + random() * 34;
    const wave = 4 + random() * 10;
    paint.beginPath();
    paint.moveTo(0, y);
    for (let x = 0; x <= 1024; x += 16) paint.lineTo(x, y + Math.sin((x / 1024) * Math.PI * 2 * (1 + (i % 4))) * wave);
    for (let x = 1024; x >= 0; x -= 16) paint.lineTo(x, y + thick + Math.sin((x / 1024) * Math.PI * 2 * (2 + (i % 3))) * wave);
    paint.fill();
  }
  for (let i = 0; i < 70; i++) {
    const [x, y, r] = [random() * 1024, 60 + random() * 392, 2 + random() ** 3 * 26];
    paint.fillStyle = "rgba(60, 60, 60, 0.32)";
    paint.beginPath();
    paint.arc(x, y, r, 0, 7);
    paint.fill();
    paint.strokeStyle = "rgba(255, 255, 255, 0.35)";
    paint.lineWidth = Math.max(1, r / 8);
    paint.stroke();
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** A soft round star. */
function roundDot() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 32;
  const paint = canvas.getContext("2d") as CanvasRenderingContext2D;
  const glow = paint.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, "#fff");
  glow.addColorStop(0.35, "rgba(255, 255, 255, 0.85)");
  glow.addColorStop(1, "rgba(255, 255, 255, 0)");
  paint.fillStyle = glow;
  paint.fillRect(0, 0, 32, 32);
  return new THREE.CanvasTexture(canvas);
}

export type FlightHandle = SceneHandle & { setProgress(value: number): void };

/** `onTravel` receives, for each of the six captions, how far the camera is through its stretch (0 to 1). */
export async function createFlightScene(canvas: HTMLCanvasElement, area: HTMLElement, onTravel: (stretches: number[], dark: number) => void): Promise<FlightHandle> {
  const renderer = createRenderer(canvas);
  await breathe();
  const scene = new THREE.Scene();
  const studio = new THREE.Color(palette.studio);
  const black = new THREE.Color(palette.black);
  const air = new THREE.Color(palette.studio);
  scene.background = air;
  const fog = new THREE.Fog(air, 20, 62);
  scene.fog = fog;
  const freeLight = studioLight(renderer, scene, 0.5);
  const m = createMaterials();
  const camera = new THREE.PerspectiveCamera(50, 2, 0.1, 90);
  const lamp = new THREE.DirectionalLight("#ffffff", 2);
  lamp.position.set(-4, 7, 9);
  const headlight = new THREE.PointLight("#d5d5d5", 42, 34, 1.7);
  scene.add(lamp, headlight);

  // 1. Interface: components assemble into a screen, then open for the camera.
  const screen = interfaceTexture();
  const pieces = uiPieces.map((piece, i) => {
    const group = uiPiece(screen, piece, m, 0.0102);
    const home = group.position.clone();
    const away = new THREE.Vector3(home.x * 1.1 + Math.sin(i * 2.1) * 3, home.y * 1.4 + Math.cos(i * 1.3) * 2.4, 2 + (i % 4) * 2.2);
    scene.add(group);
    return { group, home, away, tilt: new THREE.Vector3(Math.sin(i * 3) * 0.9, Math.cos(i * 2) * 1.1, Math.sin(i) * 0.4) };
  });

  await breathe();

  // 2. Services: modules wired to a ring the camera flies through.
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3, 0.05, 12, 100), m.glow);
  ring.position.z = gates.services;
  scene.add(ring);
  const modules = (["WhatsApp", "Enquiry form", "Maps", "Photos", "Prices", "Booking", "Payments", "Email"] as const).map((text, i, all) => {
    const angle = (i / all.length) * Math.PI * 2 + 0.2;
    const dark = i % 3 === 1 || i % 4 === 0;
    const object = apiModule(text, m, i % 4 === 0 ? m.blue : dark ? m.ink : i % 2 ? m.pale : m.white, dark, 2.5, 1.9, 0.8);
    const radius = 6.5 + (i % 2) * 1.1;
    object.position.set(Math.cos(angle) * radius * 1.12, Math.sin(angle) * radius * 0.82, gates.services + Math.sin(i * 2.2) * 2);
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 1, 6), m.glow);
    const from = new THREE.Vector3(Math.cos(angle) * 3, Math.sin(angle) * 3, gates.services);
    const span = object.position.clone().sub(from);
    wire.position.copy(from).addScaledVector(span, 0.5);
    wire.scale.y = span.length();
    wire.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), span.normalize());
    scene.add(object, wire);
    return { object, phase: i };
  });

  await breathe();

  // 3 and 5. Space: planets to fly past, with moons and stars all around.
  const planets = [
    { at: [-11, 3.5, gates.tests - 4], size: 7, color: "#d9d9d9", seed: 3, ring: false },
    { at: [7.5, -4.2, gates.tests + 5], size: 1.5, color: "#58b9f3", seed: 8, ring: false },
    { at: [16, 6, gates.servers - 8], size: 7, color: "#62bff2", seed: 5, ring: true },
    { at: [-8, -5, gates.servers + 4], size: 2.4, color: "#9c9c9c", seed: 11, ring: false },
    { at: [-12, 5, gates.servers - 24], size: 4.6, color: "#f2f2f2", seed: 14, ring: true },
  ].map(({ at, size, color, seed, ring: ringed }) => {
    const object = new THREE.Group();
    object.position.set(at[0], at[1], at[2]);
    object.rotation.z = 0.35;
    const surface = planetTexture(seed);
    const body = new THREE.Mesh(new THREE.SphereGeometry(size, 64, 40), new THREE.MeshStandardMaterial({ color, map: surface, bumpMap: surface, bumpScale: 1.4, roughness: 0.95, envMapIntensity: 0.25, fog: false }));
    object.add(body);
    if (ringed) {
      for (const [inner, outer, opacity] of [[1.32, 1.58, 0.6], [1.63, 1.8, 0.28]]) {
        const band = new THREE.Mesh(new THREE.RingGeometry(size * inner, size * outer, 120), new THREE.MeshBasicMaterial({ color: "#e4e4e4", side: THREE.DoubleSide, transparent: true, opacity, depthWrite: false, fog: false }));
        band.rotation.x = 1.25;
        object.add(band);
      }
    }
    scene.add(object);
    return { object, body, surface };
  });

  const starCount = 1400;
  const starDepth = 90;
  const starPlaces = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const angle = i * 2.39996;
    const radius = 5 + ((i * 61) % 1000) / 1000 * 34;
    starPlaces.set([Math.cos(angle) * radius, Math.sin(angle) * radius * 0.8, -((i * 137) % 1000) / 1000 * starDepth], i * 3);
  }
  const starShape = new THREE.BufferGeometry().setAttribute("position", new THREE.BufferAttribute(starPlaces, 3));
  const starDot = roundDot();
  const starPaint = new THREE.PointsMaterial({ color: "#ffffff", map: starDot, size: 0.3, transparent: true, opacity: 0, depthWrite: false, fog: false, toneMapped: false });
  // Two copies, one behind the other, so the sky never ends.
  const skies = [0, 1].map(() => {
    const sky = new THREE.Points(starShape, starPaint);
    sky.frustumCulled = false;
    scene.add(sky);
    return sky;
  });

  // 4. Data: databases that slide open as you pass.
  const stores = Array.from({ length: 6 }, (_, i) => {
    const object = database(m, [m.white, m.blue, m.pale, m.steel][i % 4], 1.7, 4);
    const angle = i * 2.25;
    object.position.set(Math.cos(angle) * 7.4, Math.sin(angle) * 5.6, gates.data + 9 - i * 3.6);
    object.rotation.set(Math.sin(i) * 0.5, 0, Math.cos(i * 1.7) * 0.5);
    object.scale.setScalar(1.25);
    scene.add(object);
    return { object, rest: object.children.map((child) => child.position.y) };
  });

  const place = new THREE.Object3D();
  const tint = new THREE.Color();

  // Light streaks that travel with the camera.
  const total = 130;
  const requests = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.06, 1), new THREE.MeshBasicMaterial({ toneMapped: false }), total);
  requests.frustumCulled = false;
  const stream = Array.from({ length: total }, (_, i) => ({
    angle: i * 2.399, radius: 1.5 + ((i * 37) % 100) / 34, speed: 7 + ((i * 53) % 60) / 8, offset: (i * 61) % 170,
  }));
  stream.forEach((_, i) => requests.setColorAt(i, tint.set(i % 5 === 0 ? "#62bff2" : i % 3 ? "#999999" : "#ffffff")));
  scene.add(requests);

  const look = { x: 0, y: 0, tx: 0, ty: 0 };
  const onMove = (event: PointerEvent) => {
    look.tx = (event.clientX / window.innerWidth) * 2 - 1;
    look.ty = (event.clientY / window.innerHeight) * 2 - 1;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  let target = 0;
  let progress = 0;
  let startZ = 17;

  const draw = (time: number, dt: number) => {
    progress += (target - progress) * (1 - Math.exp(-7 * dt));
    look.x += (look.tx - look.x) * 0.05;
    look.y += (look.ty - look.y) * 0.05;

    const z = THREE.MathUtils.lerp(startZ, gates.exit, Math.max(0, (progress - 0.07) / 0.93));
    camera.position.set(look.x * 0.7 + Math.sin(z * 0.06) * 0.5, -look.y * 0.5 + Math.cos(z * 0.05) * 0.25, z);
    camera.rotation.set(-look.y * 0.05, -look.x * 0.07, Math.sin(z * 0.035) * 0.05);
    headlight.position.set(camera.position.x, camera.position.y + 1, z - 3);

    const dark = smooth(-z, -7, 3) * (1 - smooth(-z, 128, 144));
    air.copy(studio).lerp(black, dark);
    fog.color.copy(air);
    fog.near = THREE.MathUtils.lerp(26, 12, dark);
    fog.far = THREE.MathUtils.lerp(44, 58, dark);

    // The same screen opens the flight and, finished, closes it.
    const finale = z < -110;
    const built = finale ? smooth(-z, 134, 153) : smooth(progress, 0, 0.07);
    const opened = finale ? 0 : smooth(-z, -9.5, -1);
    for (const { group, home, away, tilt } of pieces) {
      group.position.lerpVectors(away, home, built);
      group.position.x += Math.sign(home.x || 1) * opened * (4.5 + Math.abs(home.x) * 0.8);
      group.position.y += home.y * opened * 1.1;
      group.position.z += finale ? gates.exit - startZ : opened * 1.6;
      const loose = 1 - built + opened * 0.55;
      group.rotation.set(tilt.x * loose, tilt.y * loose, tilt.z * loose);
    }
    for (const { object, phase } of modules) {
      object.rotation.set(Math.sin(time * 0.5 + phase) * 0.16, Math.cos(time * 0.4 + phase * 2) * 0.26, 0);
    }
    ring.rotation.z = time * 0.2;
    for (const { body } of planets) body.rotation.y = time * 0.06;
    for (const { object } of planets) object.visible = dark > 0.02;
    starPaint.opacity = dark;
    const lap = Math.floor(-z / starDepth);
    skies.forEach((sky, i) => { sky.position.z = 2 - (lap + i) * starDepth; });
    for (const { object, rest } of stores) {
      const near = 1 - Math.min(1, Math.abs(object.position.z - z + 4) / 13);
      object.children.forEach((disc, i) => {
        disc.position.y = rest[i] * (1 + near * 0.95);
        disc.rotation.y = time * (i % 2 ? 0.5 : -0.35);
      });
    }

    stream.forEach((item, i) => {
      const length = 170;
      const along = 14 - ((item.offset + time * item.speed) % length);
      let radius = item.radius;
      radius *= 1 - 0.52 * Math.exp(-(((along - gates.services) / 5) ** 2));
      const angle = item.angle + along * 0.012;
      place.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.8, along);
      place.scale.set(dark + 0.001, dark + 0.001, dark * 1.3 + 0.001);
      place.updateMatrix();
      requests.setMatrixAt(i, place.matrix);
    });
    requests.instanceMatrix.needsUpdate = true;

    const stretch = (from: number, to: number) => THREE.MathUtils.clamp((from - z) / (from - to), 0, 1);
    onTravel([
      THREE.MathUtils.clamp(progress / (0.07 + (0.93 * (startZ - 6)) / (startZ - gates.exit)), 0, 1),
      stretch(-4, gates.services + 2), stretch(gates.services - 2, gates.tests + 2), stretch(gates.tests - 1, gates.data),
      stretch(gates.data - 8, gates.servers - 28), stretch(-135, gates.exit + 2),
    ], dark);
    renderer.render(scene, camera);
  };

  const resize = () => {
    const { clientWidth: width, clientHeight: height } = area;
    if (!width || !height) return;
    const portrait = width < height;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, portrait ? 1.4 : 1.5));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.fov = portrait ? 72 : 50;
    startZ = portrait ? 20 : 17;
    camera.updateProjectionMatrix();
    draw(performance.now() / 1000, 0.016);
  };
  await breathe();
  await prepare(renderer, scene, camera);
  const observer = new ResizeObserver(resize);
  observer.observe(area);

  let frame = 0;
  let last = 0;
  const loop = (now: number) => {
    frame = requestAnimationFrame(loop);
    draw(now / 1000, Math.min(0.05, (now - last) / 1000));
    last = now;
  };

  return {
    setProgress(value) {
      target = value;
    },
    start() {
      if (frame) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
    dispose() {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      disposeScene(scene);
      screen.dispose();
      starDot.dispose();
      planets.forEach(({ surface }) => surface.dispose());
      freeLight();
      // The canvas can be reused when the visitor comes back, so leave its context clean.
      renderer.resetState();
      renderer.dispose();
    },
  };
}
