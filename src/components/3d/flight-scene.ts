import * as THREE from "three";
import {
  apiModule, box, createMaterials, createRenderer, database, disposeScene, interfaceTexture, palette, studioLight, testPlate, uiPiece, uiPieces,
} from "./parts";
import type { SceneHandle } from "./stage";

/** Distances along the flight. The camera travels down the negative z axis through one product. */
const gates = { interface: 0, services: -26, tests: -50, data: -74, servers: -100, exit: -156 };
const smooth = (value: number, from: number, to: number) => THREE.MathUtils.smoothstep(value, from, to);

export type FlightHandle = SceneHandle & { setProgress(value: number): void };

/** `onTravel` receives, for each of the six captions, how far the camera is through its stretch (0 to 1). */
export function createFlightScene(canvas: HTMLCanvasElement, area: HTMLElement, onTravel: (stretches: number[], dark: number) => void): FlightHandle {
  const renderer = createRenderer(canvas);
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

  // 2. Services: modules wired to a ring the camera flies through.
  const ring = new THREE.Mesh(new THREE.TorusGeometry(3, 0.05, 12, 100), m.glow);
  ring.position.z = gates.services;
  scene.add(ring);
  const modules = (["API", "Identity", "Rules", "Queue", "Files", "Events", "Payments", "Email"] as const).map((text, i, all) => {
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

  // 3. Tests: a perforated wall with one way through.
  const wall = testPlate(m.blue, 26, 18, 0.5, 0.36, 1.15, 2.7);
  wall.position.z = gates.tests;
  const passRing = new THREE.Mesh(new THREE.TorusGeometry(2.78, 0.07, 12, 90), new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }));
  passRing.position.z = gates.tests + 0.35;
  scene.add(wall, passRing);

  // 4. Data: databases that slide open as you pass.
  const stores = Array.from({ length: 9 }, (_, i) => {
    const object = database(m, [m.white, m.blue, m.pale, m.steel][i % 4], 1.7, 4);
    const angle = i * 2.25;
    object.position.set(Math.cos(angle) * 7.4, Math.sin(angle) * 5.6, gates.data + 9 - i * 2.5);
    object.rotation.set(Math.sin(i) * 0.5, 0, Math.cos(i * 1.7) * 0.5);
    object.scale.setScalar(1.25);
    scene.add(object);
    return { object, rest: object.children.map((child) => child.position.y) };
  });

  // 5. Servers: a corridor of racks, drawn with two instanced meshes.
  const columns = 15;
  const levels = 9;
  const blades = new THREE.InstancedMesh(box(1.8, 0.86, 3.2, 0.08), m.ink, columns * levels * 2);
  const lights = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.1, 0.34), new THREE.MeshBasicMaterial({ toneMapped: false }), columns * levels * 6);
  const place = new THREE.Object3D();
  const tint = new THREE.Color();
  let light = 0;
  for (let c = 0; c < columns; c++) {
    for (let l = 0; l < levels; l++) {
      for (const side of [-1, 1]) {
        const z = gates.servers + 8 - c * 3.5;
        const y = (l - (levels - 1) / 2) * 1.02;
        place.position.set(side * 5, y, z);
        place.updateMatrix();
        blades.setMatrixAt((c * levels + l) * 2 + (side > 0 ? 1 : 0), place.matrix);
        for (let k = 0; k < 3; k++) {
          place.position.set(side * 4.09, y + 0.18, z - 1 + k * 0.55);
          place.updateMatrix();
          lights.setMatrixAt(light, place.matrix);
          lights.setColorAt(light, tint.set(k === 0 ? "#ffffff" : "#898989").multiplyScalar((c * 7 + l * 3 + k) % 4 ? 1 : 0.2));
          light++;
        }
      }
    }
  }
  blades.frustumCulled = lights.frustumCulled = false;
  scene.add(blades, lights);

  // Requests: they stream with the camera. A few fail at the test wall and are turned away.
  const total = 170;
  const requests = new THREE.InstancedMesh(new THREE.BoxGeometry(0.06, 0.06, 1), new THREE.MeshBasicMaterial({ toneMapped: false }), total);
  requests.frustumCulled = false;
  const stream = Array.from({ length: total }, (_, i) => ({
    angle: i * 2.399, radius: 1.5 + ((i * 37) % 100) / 34, speed: 7 + ((i * 53) % 60) / 8, offset: (i * 61) % 170, fails: i % 9 === 0,
  }));
  stream.forEach((item, i) => requests.setColorAt(i, tint.set(item.fails ? "#7d7d7d" : i % 3 ? "#999999" : "#ffffff")));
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
    for (const { object, rest } of stores) {
      const near = 1 - Math.min(1, Math.abs(object.position.z - z + 4) / 13);
      object.children.forEach((disc, i) => {
        disc.position.y = rest[i] * (1 + near * 0.95);
        disc.rotation.y = time * (i % 2 ? 0.5 : -0.35);
      });
    }

    stream.forEach((item, i) => {
      const length = 170;
      let along = 14 - ((item.offset + time * item.speed) % length);
      let radius = item.radius;
      for (const gate of [gates.services, gates.tests]) radius *= 1 - 0.52 * Math.exp(-(((along - gate) / 5) ** 2));
      let angle = item.angle + along * 0.012;
      if (item.fails && along < gates.tests + 1) {
        const bounce = gates.tests + 1 - along;
        along = gates.tests + 1 + bounce * 0.35;
        radius += bounce * 0.5;
        angle += bounce * 0.03;
      }
      place.position.set(Math.cos(angle) * radius, Math.sin(angle) * radius * 0.8, along);
      place.scale.set(dark + 0.001, dark + 0.001, dark * (item.fails ? 0.5 : 1.3) + 0.001);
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
      freeLight();
      // The canvas can be reused when the visitor comes back, so leave its context clean.
      renderer.resetState();
      renderer.dispose();
    },
  };
}
