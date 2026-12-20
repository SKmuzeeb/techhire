import * as THREE from "three";
import type { Cast, Part } from "./casts";
import { breathe, createMaterials, createRenderer, disposeScene, prepare } from "./parts";
import { castShadows, frameRegion, runner, studioScene, type SceneHandle } from "./stage";

type Body = {
  part: Part;
  object: THREE.Object3D;
  /** Resting place in the composition, and the slight turn it rests at. */
  home: THREE.Vector3;
  rest: THREE.Euler;
  velocity: THREE.Vector3;
  spin: THREE.Vector3;
  /** Collision shape: a few spheres in local space. */
  spheres: Array<{ local: THREE.Vector3; world: THREE.Vector3; radius: number }>;
  reach: number;
  inverseMass: number;
};

/**
 * A loose group of parts that moves away from the cursor and jumps when tapped.
 * `region` is the part of `area` the group should fill. `onSet` hears which set of words is showing.
 */
export async function createPartsScene(canvas: HTMLCanvasElement, area: HTMLElement, region: HTMLElement, cast: Cast, onSet?: (index: number) => void): Promise<SceneHandle> {
  const renderer = createRenderer(canvas);
  await breathe();
  const { scene, freeLight } = studioScene(renderer);
  const m = createMaterials();
  await breathe();

  const camera = new THREE.PerspectiveCamera(32, 2, 0.1, 120);
  const bodies: Body[] = [];
  const { parts, sets, walled, release } = cast(m);
  parts.forEach((part, i) => {
    const { object, shape, mass, size, at, lean, facing } = part;
    object.scale.multiplyScalar(size);
    const home = new THREE.Vector3(...at);
    object.position.copy(home).multiplyScalar(1.5).setZ(home.z * 2 + 1.5);
    object.rotation.set(Math.sin(i * 2.3) * 0.9, Math.cos(i * 1.7) * 1.1, Math.sin(i) * 0.7);
    castShadows(object);
    scene.add(object);
    bodies.push({
      part,
      object,
      home,
      rest: facing ? new THREE.Euler(0, 0, 0.1 * Math.sin(i * 1.9)) : new THREE.Euler(lean ?? 0.1 * Math.sin(i * 2), -0.3 + 0.14 * Math.sin(i * 3), 0.13 * Math.sin(i * 1.9 + 1)),
      velocity: new THREE.Vector3(),
      spin: new THREE.Vector3(),
      spheres: shape.map(([x, y, z, radius]) => ({ local: new THREE.Vector3(x, y, z).multiplyScalar(size), world: new THREE.Vector3(), radius: radius * size })),
      reach: Math.max(...shape.map(([x, y, z, radius]) => Math.hypot(x, y, z) + radius)) * size,
      inverseMass: 1 / mass,
    });
  });

  const pointer = new THREE.Vector3(0, 0, 60);
  const pointerTarget = new THREE.Vector3(0, 0, 60);
  const pointerVelocity = new THREE.Vector3();
  const ndc = new THREE.Vector3();
  /** Where a screen position meets the group. */
  const locate = (x: number, y: number, out: THREE.Vector3) => {
    const rect = canvas.getBoundingClientRect();
    ndc.set(((x - rect.left) / rect.width) * 2 - 1, 1 - ((y - rect.top) / rect.height) * 2, 0.5).unproject(camera);
    ndc.sub(camera.position).normalize();
    return out.copy(camera.position).addScaledVector(ndc, -camera.position.z / ndc.z);
  };
  const onMove = (event: PointerEvent) => {
    locate(event.clientX, event.clientY, pointerTarget);
    if (pointer.z > 30) pointer.copy(pointerTarget);
  };
  const onLeave = () => {
    pointerTarget.set(0, 0, 60);
    pointer.copy(pointerTarget);
  };
  area.addEventListener("pointermove", onMove, { passive: true });
  area.addEventListener("pointerleave", onLeave);

  // A tap spreads outwards: near parts jump first, and each one changes as it jumps.
  let shown = 0;
  let time = 0;
  let jumps: Array<{ body: Body; at: number; away: THREE.Vector3; depth: number }> = [];
  const onTap = (event: MouseEvent) => {
    const target = event.target as Element;
    const next = target.closest("[data-next-set]");
    if (!next && target.closest("a, button")) return;
    const rect = region.getBoundingClientRect();
    const from = next ? locate(rect.left + rect.width / 2, rect.top + rect.height / 2, new THREE.Vector3()) : locate(event.clientX, event.clientY, new THREE.Vector3());
    shown = (shown + 1) % sets;
    const set = shown;
    // Finish a tap that is still spreading, so a part never ends up with an older word.
    for (const { body } of jumps) body.part.change?.(set);
    jumps = bodies.map((body, i) => {
      const away = body.object.position.clone().sub(from).setZ(0);
      const distance = away.length();
      // Every other part dives, so they slip behind one another.
      return { body, depth: i % 2 ? -6 : 4, at: time + Math.min(0.45, distance * 0.055), away: away.normalize().multiplyScalar(2.5 + 6 / (1 + distance * 0.6)) };
    });
    onSet?.(set);
  };
  area.addEventListener("click", onTap);

  const normal = new THREE.Vector3();
  const arm = new THREE.Vector3();
  const relative = new THREE.Vector3();
  const impulse = new THREE.Vector3();
  const turn = new THREE.Quaternion();
  const wanted = new THREE.Quaternion();
  const sway = new THREE.Euler();

  const push = (body: Body, at: THREE.Vector3, direction: THREE.Vector3, amount: number) => {
    body.velocity.addScaledVector(direction, amount * body.inverseMass);
    arm.copy(at).sub(body.object.position);
    body.spin.addScaledVector(impulse.crossVectors(arm, direction), amount * body.inverseMass * 0.55);
  };

  /** Half the region, in scene units at depth 0. */
  const half = new THREE.Vector2(4.2, 4.2);
  /** Holds a part inside the outline as the visitor sees it: parts nearer the camera get less room. */
  const contain = (body: Body) => {
    const p = body.object.position;
    if (p.z < -2.2 || p.z > 2.6) {
      p.z = THREE.MathUtils.clamp(p.z, -2.2, 2.6);
      body.velocity.z *= -0.4;
    }
    for (const axis of ["x", "y"] as const) {
      let low = 0;
      let high = 0;
      for (const { local, radius } of body.spheres) {
        const at = relative.copy(local).applyQuaternion(body.object.quaternion).add(p);
        const room = half[axis] * (1 - at.z / camera.position.z) - radius - 0.1;
        high = Math.max(high, at[axis] - room);
        low = Math.max(low, -room - at[axis]);
      }
      if (!low && !high) continue;
      p[axis] += low - high;
      if (body.velocity[axis] * (high - low) > 0) body.velocity[axis] *= -0.55;
    }
  };

  const step = (dt: number) => {
    time += dt;
    const previous = relative.copy(pointer);
    pointer.lerp(pointerTarget, 0.35);
    pointerVelocity.copy(pointer).sub(previous).divideScalar(dt).clampLength(0, 26);

    jumps = jumps.filter(({ body, at, away, depth }) => {
      if (at > time) return true;
      body.velocity.add(away);
      body.velocity.y += 3;
      body.velocity.z += depth;
      body.spin.y += body.part.facing ? 9 : 3;
      body.part.change?.(shown);
      return false;
    });

    bodies.forEach((body, i) => {
      const p = body.object.position;
      body.part.update?.(dt);
      body.velocity.x += (body.home.x + Math.sin(time * 0.5 + i * 2) * 0.16 - p.x) * 7 * dt;
      body.velocity.y += (body.home.y + Math.sin(time * 0.7 + i * 1.3) * 0.22 - p.y) * 7 * dt;
      body.velocity.z += (body.home.z - p.z) * 7 * dt;
      body.velocity.multiplyScalar(Math.exp(-2.2 * dt));
      // Turn back towards the visitor, so every logo and screen stays readable.
      const { rest } = body;
      const loose = body.part.facing ? 0.4 : 1;
      // Words look straight at the camera, also from the edge of the group.
      const depth = camera.position.z - p.z;
      const yaw = body.part.facing ? Math.atan2(-p.x, depth) : 0;
      const pitch = body.part.facing ? Math.atan2(p.y, depth) : 0;
      wanted.setFromEuler(sway.set(rest.x + pitch + Math.sin(time * 0.45 + i) * 0.1 * loose, rest.y + yaw + Math.sin(time * 0.38 + i * 2.1) * 0.24 * loose, rest.z));
      turn.copy(body.object.quaternion).invert().premultiply(wanted);
      const sign = turn.w < 0 ? -1 : 1;
      body.spin.addScaledVector(impulse.set(turn.x, turn.y, turn.z), sign * 16 * dt);
      body.spin.multiplyScalar(Math.exp(-2.6 * dt)).clampLength(0, 9);
      // Keep the parts clear of the headline.
      const edge = body.reach * 0.75 - 4.1;
      if (!walled && p.x < edge) body.velocity.x += (edge - p.x) * 60 * dt;
      p.addScaledVector(body.velocity, dt);
      const angle = body.spin.length();
      if (angle > 1e-4) body.object.quaternion.premultiply(turn.setFromAxisAngle(normal.copy(body.spin).divideScalar(angle), angle * dt)).normalize();
      for (const sphere of body.spheres) sphere.world.copy(sphere.local).applyQuaternion(body.object.quaternion).add(p);
    });

    for (let i = 0; i < bodies.length; i++) {
      const a = bodies[i];
      for (const sphere of a.spheres) {
        normal.copy(sphere.world).sub(pointer);
        const gap = normal.length() - sphere.radius - 1.15;
        if (gap < 0) {
          normal.normalize();
          push(a, sphere.world, normal, Math.min(1.6, -gap * 2.4 + Math.max(0, pointerVelocity.dot(normal)) * 0.05));
        }
      }
      for (let j = i + 1; j < bodies.length; j++) {
        const b = bodies[j];
        const reach = a.reach + b.reach;
        if (a.object.position.distanceToSquared(b.object.position) > reach * reach) continue;
        for (const s of a.spheres) {
          for (const t of b.spheres) {
            const limit = s.radius + t.radius;
            const distanceSq = s.world.distanceToSquared(t.world);
            if (distanceSq > limit * limit || distanceSq < 1e-6) continue;
            const distance = Math.sqrt(distanceSq);
            normal.copy(s.world).sub(t.world).divideScalar(distance);
            const closing = relative.copy(a.velocity).sub(b.velocity).dot(normal);
            const amount = (limit - distance) * 2.6 + Math.max(0, -closing) * 0.32;
            push(a, s.world, normal, amount * 0.5);
            push(b, t.world, normal, -amount * 0.5);
            const fix = (limit - distance) * 0.12;
            a.object.position.addScaledVector(normal, fix * a.inverseMass);
            b.object.position.addScaledVector(normal, -fix * b.inverseMass);
          }
        }
      }
    }
    if (walled) bodies.forEach(contain);
  };

  const draw = () => renderer.render(scene, camera);
  const fit = () => {
    if (!frameRegion(renderer, camera, area, region)) return;
    const { width, height } = region.getBoundingClientRect();
    half.set(width, height).multiplyScalar(4.2 / Math.min(width, height));
    draw();
  };
  frameRegion(renderer, camera, area, region);
  await breathe();
  await prepare(renderer, scene, camera);
  const observer = new ResizeObserver(fit);
  observer.observe(area);
  // Let the parts come together before the first frame is shown.
  fit();
  for (let i = 0; i < 150; i++) {
    if (i % 50 === 0) await breathe();
    step(1 / 60);
  }
  draw();

  return runner(renderer, (dt) => {
    if (dt > 0) {
      step(dt / 2);
      step(dt / 2);
    }
    draw();
  }, () => {
    observer.disconnect();
    area.removeEventListener("pointermove", onMove);
    area.removeEventListener("pointerleave", onLeave);
    area.removeEventListener("click", onTap);
    disposeScene(scene);
    release();
    freeLight();
  });
}
