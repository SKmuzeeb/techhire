import * as THREE from "three";
import { interfaceTexture, label, serverBlade, uiPiece, uiPieces } from "../parts";
import { ball, block, ease, extrude, group, grow, link, loop, mesh, polygon, rod, type Build } from "../stage";

/** Services overview: a puzzle cube that keeps turning into place. */
export const cube: Build = ({ root, m }) => {
  const holder = group();
  root.add(holder);
  const gap = 1.48;
  const cells = Array.from({ length: 27 }, (_, i) => {
    const from = new THREE.Vector3((i % 3) - 1, (Math.floor(i / 3) % 3) - 1, Math.floor(i / 9) - 1);
    const object = block(1.4, 1.4, 1.4, i % 13 === 8 ? m.sky : [m.white, m.ink, m.white, m.pale, m.ink][i % 5], 0, 0, 0, 0.2);
    object.position.copy(from).multiplyScalar(gap);
    holder.add(object);
    return { object, from, turn: new THREE.Quaternion() };
  });
  const axes = [new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1)];
  const turn = new THREE.Quaternion();
  const at = new THREE.Vector3();
  let move = -1;
  let moving: typeof cells = [];
  let axis = axes[0];
  const settle = (amount: number, done: boolean) => {
    turn.setFromAxisAngle(axis, (amount * Math.PI) / 2);
    for (const cell of moving) {
      at.copy(cell.from).applyQuaternion(turn);
      cell.object.position.copy(at).multiplyScalar(gap);
      cell.object.quaternion.copy(turn).multiply(cell.turn);
      if (!done) continue;
      cell.from.copy(at).round();
      cell.turn.copy(cell.object.quaternion);
    }
  };
  return (time, p) => {
    const now = Math.floor(time / 1.5);
    if (now !== move) {
      settle(1, true);
      move = now;
      const which = (now * 2) % 3;
      const layer = ((now * 5 + Math.floor(now / 3)) % 3) - 1;
      axis = axes[which];
      moving = cells.filter((cell) => cell.from.getComponent(which) === layer);
    }
    settle(ease(time / 1.5 - now, 0.08, 0.72), false);
    holder.rotation.set(0.5 - p.y * 0.05, time * 0.18 - 0.6 + p.x * 0.05, 0);
  };
};

/** Website development: a page builds itself inside a browser. */
export const browser: Build = ({ root, m }) => {
  const page = group(block(6.6, 5, 0.3, m.white, 0, 0, 0, 0.14), block(6.6, 0.6, 0.36, m.ink, 0, 2.2, 0.03, 0.12));
  [m.white, m.pale, m.pale].forEach((material, i) => page.add(ball(0.09, material, -2.95 + i * 0.3, 2.2, 0.24)));
  const pieces = [
    block(2.7, 0.42, 0.22, m.ink, -1.6, 1.25, 0.3),
    block(2.1, 0.42, 0.22, m.ink, -1.9, 0.65, 0.3),
    block(2.4, 0.14, 0.14, m.pale, -1.75, 0.15, 0.26),
    block(1.9, 0.14, 0.14, m.pale, -2, -0.1, 0.26),
    block(1.35, 0.46, 0.3, m.sky, -2.27, -0.62, 0.34, 0.2),
    block(2.5, 2.35, 0.36, m.sky, 1.65, 0.45, 0.34, 0.2),
    block(1.2, 1.2, 0.3, m.white, 2.1, 0.1, 0.75, 0.16),
    block(1.8, 0.85, 0.24, m.ink, -2.02, -1.72, 0.3),
    block(1.8, 0.85, 0.24, m.pale, 0, -1.72, 0.3),
    block(1.8, 0.85, 0.24, m.ink, 2.02, -1.72, 0.3),
  ];
  const home = pieces.map((piece) => piece.position.clone());
  page.add(...pieces);
  root.add(page);
  return (time) => {
    const at = loop(time + 1.5, 9);
    pieces.forEach((piece, i) => {
      const shown = ease(at, 0.02 + i * 0.045, 0.13 + i * 0.045) * (1 - ease(at, 0.9 + i * 0.004, 0.96 + i * 0.004));
      const loose = 1 - shown;
      piece.position.set(home[i].x * (1 + loose * 0.35), home[i].y * (1 + loose * 0.35), home[i].z + loose * 4 + Math.sin(time * 1.2 + i) * 0.04);
      piece.rotation.set(loose * 1.4, loose * -1.1, 0);
      grow(piece, shown);
    });
    page.rotation.set(0.08, -0.4 + Math.sin(time * 0.4) * 0.14, 0.05);
    page.position.y = Math.sin(time * 0.7) * 0.12;
  };
};

/** Corporate websites: a head office rising above its district. */
export const city: Build = ({ root, m }) => {
  const town = group(block(5.9, 0.3, 5.9, m.white, 0, -0.15, 0, 0.14));
  town.position.y = -1.9;
  const lit = new THREE.InstancedMesh(new THREE.BoxGeometry(0.13, 0.2, 0.03), m.glow, 1600);
  const place = new THREE.Object3D();
  const towers = group();
  let count = 0;
  for (let i = 0; i < 25; i++) {
    const x = ((i % 5) - 2) * 1.1;
    const z = (Math.floor(i / 5) - 2) * 1.1;
    const centre = i === 12;
    const tall = centre ? 5.4 : 0.8 + ((i * 7) % 11) * 0.21 + (Math.abs(x) + Math.abs(z) < 1.3 ? 0.9 : 0);
    const dark = i % 4 === 0 || i % 4 === 3;
    towers.add(block(0.86, tall, 0.86, centre ? m.sky : dark ? m.ink : i % 4 === 1 ? m.white : m.pale, x, tall / 2, z, 0.07));
    if (!centre && !dark) continue;
    for (let floor = 0; floor < Math.floor(tall / 0.4) - 1; floor++) {
      for (let k = 0; k < 3; k++) {
        if (!centre && (floor * 5 + k * 3 + i) % 4 === 0) continue;
        const across = (k - 1) * 0.24;
        for (const side of [true, false]) {
          place.position.set(side ? x - 0.44 : x + across, 0.4 + floor * 0.4, side ? z + across : z + 0.44);
          place.rotation.y = side ? Math.PI / 2 : 0;
          place.updateMatrix();
          lit.setMatrixAt(count++, place.matrix);
        }
      }
    }
  }
  lit.count = count;
  lit.frustumCulled = false;
  towers.add(lit);
  town.add(towers);
  root.add(town);
  return (time, p) => {
    towers.scale.y = 0.88 + 0.12 * Math.sin(time * 0.7);
    town.rotation.set(0.5, 0.75 + Math.sin(time * 0.25) * 0.5 + p.x * 0.06, 0);
  };
};

/** Landing pages: one page, one button, one click. */
export const click: Build = ({ root, m }) => {
  const button = block(3.3, 1.05, 0.6, m.sky, 0, -0.75, 0.5, 0.28);
  const page = group(
    block(4.4, 6, 0.3, m.white),
    block(2.9, 0.42, 0.2, m.ink, -0.2, 2, 0.22),
    block(2.1, 0.42, 0.2, m.ink, -0.6, 1.4, 0.22),
    block(3, 0.13, 0.12, m.pale, -0.15, 0.82, 0.2),
    block(2.5, 0.13, 0.12, m.pale, -0.4, 0.54, 0.2),
    block(3.3, 0.8, 0.14, m.pale, 0, -2.2, 0.2),
    button,
  );
  const waves = [0, 1, 2].map(() => {
    const wave = mesh(new THREE.TorusGeometry(1, 0.035, 10, 80), new THREE.MeshBasicMaterial({ color: "#62bff2", transparent: true }), 0, -0.75, 0.85);
    page.add(wave);
    return wave;
  });
  const cursor = extrude(polygon([[0, 0], [0, -1.75], [0.42, -1.36], [0.72, -2.02], [1.02, -1.88], [0.73, -1.24], [1.28, -1.2]]), 0.28, m.ink, 0.07);
  page.add(cursor);
  root.add(page);
  return (time) => {
    const at = loop(time, 3.6);
    const reach = ease(at, 0, 0.34) * (1 - ease(at, 0.75, 1));
    const press = ease(at, 0.36, 0.42) * (1 - ease(at, 0.46, 0.56));
    cursor.position.set(3.1 - reach * 2.6, -2.6 + reach * 1.95, 2.3 - reach * 0.7 - press * 0.55);
    cursor.rotation.set(0, -0.15, (1 - reach) * -0.5);
    button.position.z = 0.5 - press * 0.36;
    waves.forEach((wave, i) => {
      const out = THREE.MathUtils.clamp((at - 0.42 - i * 0.07) / 0.42, 0, 1);
      wave.scale.set(1 + out * 2.6, 0.5 + out * 2.6, 1);
      wave.material.opacity = out > 0 ? 1 - out : 0;
    });
    page.rotation.set(0.05, -0.4 + Math.sin(time * 0.4) * 0.12, 0.04);
  };
};

/** Custom web applications: an interface opening into the parts behind it. */
export const layers: Build = ({ root, m }) => {
  const stack = group();
  const screen = interfaceTexture();
  const pieces = uiPieces.map((piece) => {
    const object = uiPiece(screen, piece, m, 0.0044);
    stack.add(object);
    return { object, x: object.position.x, y: object.position.y };
  });
  const base = block(5.5, 3.8, 0.3, m.ink);
  const rules = group(block(5.5, 3.8, 0.24, m.pale));
  ["Login", "Rules", "Files", "Email", "Reports", "API"].forEach((text, i) => {
    const material = i % 3 === 1 ? m.sky : i % 2 ? m.white : m.ink;
    const name = label(text, material === m.ink ? "#ffffff" : "#0a0a0a", 1.3);
    name.position.z = 0.26;
    const part = group(block(1.5, 1.3, 0.5, material), name);
    part.position.set(((i % 3) - 1) * 1.75, i < 3 ? 0.85 : -0.85, 0.35);
    rules.add(part);
  });
  stack.add(base, rules);
  stack.position.y = -0.25;
  stack.scale.setScalar(0.9);
  root.add(stack);
  return (time, p) => {
    const open = 0.5 - 0.5 * Math.cos(time * 0.6);
    base.position.z = -1.1 - open * 0.9;
    rules.position.z = -0.6;
    pieces.forEach(({ object, x, y }, i) => object.position.set(x, y, 0.3 + open * (1.5 + (i % 3) * 0.28) + Math.sin(time * 1.4 + i) * 0.03));
    stack.rotation.set(-0.95, 0, 0.62 + Math.sin(time * 0.3) * 0.12 + p.x * 0.04);
  };
};

/** Domain management: addresses in orbit around the world. */
export const globe: Build = ({ root, m }) => {
  const dots = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 8, 6), m.glow, 900);
  const place = new THREE.Object3D();
  let count = 0;
  for (let i = 0; i < 1800 && count < 900; i++) {
    const y = 1 - (i / 1799) * 2;
    const angle = i * 2.39996;
    const r = Math.sqrt(1 - y * y);
    const x = Math.cos(angle) * r;
    const z = Math.sin(angle) * r;
    // Uneven patches read as land.
    if (Math.sin(x * 5.2 + y * 2 + 1) + Math.sin(y * 6.1 + z * 3) + Math.cos(z * 5.4 - x * 3) < -0.1) continue;
    place.position.set(x, y, z).multiplyScalar(2.18);
    place.updateMatrix();
    dots.setMatrixAt(count++, place.matrix);
  }
  dots.count = count;
  const world = group(ball(2.15, m.ink), dots);
  const tilt = group();
  tilt.rotation.set(0.62, 0, 0.3);
  for (const r of [3, 3.55]) {
    const path = mesh(new THREE.TorusGeometry(r, 0.018, 8, 120), m.pale);
    path.rotation.x = Math.PI / 2;
    tilt.add(path);
  }
  const names = [".com", ".in", ".org", ".net", ".io", ".co"].map((text, i) => {
    const material = i % 3 === 0 ? m.sky : i % 2 ? m.white : m.ink;
    const name = label(text, material === m.ink ? "#ffffff" : "#0a0a0a", 1.3);
    name.position.z = 0.14;
    const tag = group(block(1.36, 0.7, 0.26, material, 0, 0, 0, 0.13), name);
    root.add(tag);
    return tag;
  });
  root.add(world, tilt);
  return (time, p) => {
    world.rotation.y = time * 0.28 + p.x * 0.1;
    names.forEach((tag, i) => {
      const angle = time * 0.3 + (i / 6) * Math.PI * 2;
      const r = i % 2 ? 3 : 3.55;
      tag.position.set(Math.cos(angle) * r, 0, Math.sin(angle) * r).applyEuler(tilt.rotation);
      tag.position.z += 0.25;
      tag.rotation.y = Math.sin(time + i) * 0.15;
    });
  };
};

/** Hosting and deployment: a release lifting off from the servers. */
export const rocket: Build = ({ root, m }) => {
  const side = [[0.5, -1.45], [0.66, -1.25], [0.84, -0.5], [0.84, 0.6], [0.66, 1.45], [0.34, 2.1], [0, 2.55]];
  const curve = new THREE.CatmullRomCurve3(side.map(([x, y]) => new THREE.Vector3(x, y, 0)));
  const profile = curve.getPoints(60).map(({ x, y }) => new THREE.Vector2(Math.max(0, x), y));
  const ship = group(
    mesh(new THREE.LatheGeometry([new THREE.Vector2(0, -1.45), ...profile], 48), m.white),
    mesh(new THREE.LatheGeometry(profile.filter(({ y }) => y > 1.4).map(({ x, y }) => new THREE.Vector2(x ? x + 0.012 : 0, y + 0.012)), 48), m.sky),
    mesh(new THREE.TorusGeometry(0.36, 0.08, 14, 40), m.ink, 0, 0.55, 0.82),
    ball(0.33, m.sky, 0, 0.55, 0.64),
    mesh(new THREE.CylinderGeometry(0.42, 0.56, 0.3, 32), m.ink, 0, -1.55, 0),
  );
  for (let i = 0; i < 4; i++) {
    const wing = extrude(polygon([[0.6, -0.2], [0.55, -1.35], [1.5, -1.9], [1.5, -1.1]]), 0.12, m.ink, 0.04);
    wing.rotation.y = (i * Math.PI) / 2 + 0.5;
    ship.add(wing);
  }
  const flames = [m.sky, m.glow].map((material, i) => {
    const flame = mesh(new THREE.ConeGeometry(0.42 - i * 0.18, 1.9 - i * 0.7, 28), material, 0, -2.6 + i * 0.35, 0);
    flame.rotation.x = Math.PI;
    ship.add(flame);
    return flame;
  });
  const pad = group();
  for (let i = 0; i < 3; i++) {
    const blade = serverBlade(m, 4.4, 0.46, 2.1);
    blade.position.y = -i * 0.54;
    pad.add(blade);
  }
  pad.position.y = -2.75;
  pad.rotation.set(0.16, -0.35, 0);
  const puffs = Array.from({ length: 22 }, (_, i) => {
    const puff = ball(0.42, m.white);
    root.add(puff);
    return { puff, angle: i * 2.4, offset: i / 22 };
  });
  root.add(ship, pad);
  root.scale.setScalar(0.93);
  root.position.y = 0.2;
  return (time, p) => {
    const lift = 0.5 - 0.5 * Math.cos(time * 0.55);
    ship.position.set(Math.sin(time * 0.9) * 0.08, 0.6 + lift * 0.95, 0);
    ship.rotation.set(0, time * 0.4, -p.x * 0.025 + Math.sin(time * 0.8) * 0.05);
    flames.forEach((flame, i) => flame.scale.set(1, 0.75 + lift * 0.4 + Math.sin(time * (31 + i * 13)) * 0.09, 1));
    for (const { puff, angle, offset } of puffs) {
      const age = (time * 0.42 + offset) % 1;
      puff.position.set(Math.cos(angle) * (0.35 + age * 3), -2.15 + age * 0.75 + Math.sin(angle * 3) * 0.14, Math.sin(angle) * (0.3 + age * 1.7) + 0.3);
      grow(puff, Math.sin(age * Math.PI) * (0.7 + (angle % 1) * 0.5));
    }
  };
};

/** Website maintenance: everything meshing, all the time. */
export const gears: Build = ({ root, m }) => {
  const pitch = 0.155;
  const make = (teeth: number, material: THREE.Material, hub: THREE.Material) => {
    const r = teeth * pitch;
    const outline: number[][] = [];
    for (let i = 0; i < teeth; i++) {
      for (const [turn, out] of [[-0.29, -0.17], [-0.14, 0.15], [0.14, 0.15], [0.29, -0.17]]) {
        const angle = ((i + turn) / teeth) * Math.PI * 2;
        outline.push([Math.cos(angle) * (r + out), Math.sin(angle) * (r + out)]);
      }
    }
    const shape = polygon(outline);
    for (let i = 0; teeth > 11 && i < 5; i++) {
      const angle = (i / 5) * Math.PI * 2;
      const hole = new THREE.Path();
      hole.absarc(Math.cos(angle) * r * 0.58, Math.sin(angle) * r * 0.58, r * 0.2, 0, Math.PI * 2, true);
      shape.holes.push(hole);
    }
    const centre = rod(r * 0.27, 1, hub);
    centre.rotation.x = Math.PI / 2;
    return group(extrude(shape, 0.5, material), centre);
  };
  const teeth = 15;
  const first = make(teeth, m.ink, m.white);
  first.position.set(-0.95, 0.75, 0);
  const others = [
    { count: 10, object: make(10, m.sky, m.ink), angle: -0.5 },
    { count: 8, object: make(8, m.white, m.ink), angle: -2.05 },
    { count: 7, object: make(7, m.pale, m.ink), angle: 0.82 },
  ].map(({ count, object, angle }) => {
    const away = (teeth + count) * pitch + 0.02;
    object.position.set(first.position.x + Math.cos(angle) * away, first.position.y + Math.sin(angle) * away, 0);
    const ratio = teeth / count;
    // Starts each gear with a gap where the first one has a tooth.
    return { object, ratio, phase: angle + Math.PI + Math.PI / count + angle * ratio };
  });
  const all = group(first, ...others.map(({ object }) => object));
  root.add(all);
  return (time, p) => {
    const turn = time * 0.35;
    first.rotation.z = turn;
    for (const { object, ratio, phase } of others) object.rotation.z = phase - turn * ratio;
    all.rotation.set(-0.32, 0.45 + Math.sin(time * 0.35) * 0.16 + p.x * 0.03, 0);
  };
};

/** SEO: a lens moving over search results. It follows the cursor. */
export const lens: Build = ({ root, m }) => {
  const list = group();
  const rows = Array.from({ length: 5 }, (_, i) => {
    const y = 2.75 - i * 1.38;
    const w = 2.6 - (i % 3) * 0.4;
    const x = -0.95 - (i % 3) * 0.2;
    const title = block(w, 0.24, 0.12, m.ink, x, 0.22, 0.2);
    const found = block(w, 0.26, 0.14, m.sky, x, 0.22, 0.21);
    const row = group(block(5.6, 1.16, 0.28, m.white), title, found, block(3.9, 0.1, 0.08, m.pale, -0.3, -0.12, 0.17), block(3.2, 0.1, 0.08, m.pale, -0.65, -0.34, 0.17), ball(0.2, i % 2 ? m.pale : m.ink, 2.2, 0.05, 0.12));
    row.position.y = y;
    list.add(row);
    return { row, y, title, found };
  });
  list.rotation.y = -0.3;
  const handle = rod(0.2, 2.3, m.ink, 1.75, -1.75, 0);
  handle.rotation.z = Math.PI / 4;
  const glass = mesh(new THREE.CircleGeometry(1.28, 64), new THREE.MeshPhysicalMaterial({ color: "#d9f0ff", transparent: true, opacity: 0.28, roughness: 0.05, clearcoat: 1 }));
  const tool = group(mesh(new THREE.TorusGeometry(1.35, 0.17, 20, 80), m.ink), handle, glass);
  root.add(list, tool);
  return (time, p) => {
    const x = THREE.MathUtils.lerp(Math.sin(time * 0.7) * 1.1, THREE.MathUtils.clamp(p.x, -2.6, 2.2), p.on);
    const y = THREE.MathUtils.lerp(Math.sin(time * 0.45) * 2.6, THREE.MathUtils.clamp(p.y, -2.6, 2.8), p.on);
    tool.position.set(x, y, 2.1);
    tool.rotation.set(0.1, -0.2 + x * 0.04, Math.sin(time * 0.7) * 0.06);
    for (const { row, y: home, title, found } of rows) {
      const near = Math.max(0, 1 - Math.abs(home - y) / 1.15);
      row.position.z = near * 0.75;
      title.visible = near < 0.25;
      found.visible = !title.visible;
    }
  };
};

/** AI automation: signals passing through a network. */
export const network: Build = ({ root, m }) => {
  const net = group();
  const columns = [3, 5, 5, 2].map((count, c) =>
    Array.from({ length: count }, (_, i) => new THREE.Vector3((c - 1.5) * 2.25, (i - (count - 1) / 2) * 1.45, Math.sin(i * 2 + c * 1.7) * 0.8)),
  );
  const nodes = columns.flatMap((column, c) =>
    column.map(({ x, y, z }, i) => {
      const node = ball(c === 3 ? 0.56 : 0.4, c === 3 ? m.sky : (i + c) % 2 ? m.white : m.ink, x, y, z);
      net.add(node);
      return node;
    }),
  );
  const wires = columns.slice(1).flatMap((column, c) => column.flatMap((to) => columns[c].map((from) => [from, to])));
  wires.forEach(([from, to]) => net.add(link(from, to, 0.018, m.pale)));
  const signals = Array.from({ length: 26 }, (_, i) => {
    const object = ball(0.1, i % 3 ? m.sky : m.ink);
    net.add(object);
    return { object, offset: i * 0.37, first: (i * 7) % wires.length };
  });
  root.add(net);
  return (time, p) => {
    for (const { object, offset, first } of signals) {
      const at = time * 0.75 + offset;
      const [from, to] = wires[(first + Math.floor(at) * 11) % wires.length];
      object.position.lerpVectors(from, to, ease(at % 1, 0, 1));
    }
    nodes.forEach((node, i) => grow(node, 1 + Math.sin(time * 2.2 - node.position.x * 1.4 + i * 0.3) * 0.1));
    net.rotation.set(0.1, Math.sin(time * 0.3) * 0.42 + p.x * 0.04, 0);
  };
};

/** Portfolio websites: framed pictures that pass from front to back. */
export const gallery: Build = ({ root, m }) => {
  const art = [
    () => group(ball(0.8, m.sky, -0.6, 0.2, 0.3), ball(0.45, m.ink, 0.9, -0.5, 0.35)),
    () => group(extrude(polygon([[-1.7, -1], [-0.5, 0.8], [0.5, -1]]), 0.2, m.sky), extrude(polygon([[-0.3, -1], [0.8, 0.2], [1.7, -1]]), 0.3, m.white), ball(0.3, m.orange, 1.1, 0.75, 0.2)),
    () => group(...[0.6, 1.3, 1.9, 1.1].map((h, i) => block(0.5, h, 0.4, i === 2 ? m.sky : m.ink, -1.05 + i * 0.7, h / 2 - 1, 0.2, 0.1))),
    () => group(mesh(new THREE.TorusGeometry(0.75, 0.24, 24, 64), m.purple, -0.4, 0, 0.3), block(0.9, 0.9, 0.5, m.white, 1, -0.3, 0.2, 0.2)),
    () => group(...[0, 1, 2].map((i) => rod(0.42, 1.5 - i * 0.35, [m.ink, m.orange, m.white][i], -1 + i, -0.2 - i * 0.17, 0.35))),
  ];
  const frames = art.map((make, i) => {
    const picture = make();
    picture.position.z = 0.25;
    const frame = group(block(4.9, 3.5, 0.26, i % 2 ? m.white : m.ink, 0, 0, 0, 0.16), block(4.3, 2.9, 0.1, i % 2 ? m.ink : m.pale, 0, 0, 0.14, 0.08), picture);
    root.add(frame);
    return frame;
  });
  root.rotation.set(0.1, -0.36, 0);
  return (time, p) => {
    const turn = Math.floor(time / 2.4) + ease((time / 2.4) % 1, 0.45, 0.95);
    frames.forEach((frame, i) => {
      // 0 is the front picture. Above 4 it is leaving: it steps aside and returns at the back.
      const depth = (((i - turn) % 5) + 5) % 5;
      const leaving = Math.max(0, depth - 4);
      const out = leaving ? 1 - leaving : 0;
      const at = leaving ? 0 : depth;
      frame.position.set(at * 0.72 - 0.85 - out * 2.2, at * 0.8 - 1.45 - out * 0.8, 1.8 - at * 1.3 + out * 0.6);
      frame.rotation.set(0, p.x * 0.03, out * 0.5);
      grow(frame, leaving ? leaving : Math.min(1, (4 - depth) * 1.6));
    });
  };
};

/** Website repair: a screwdriver goes round a page and tightens every corner. */
export const repair: Build = ({ root, m }) => {
  const page = group(
    block(6.2, 4.6, 0.5, m.white, 0, 0, 0, 0.22),
    block(3.6, 0.36, 0.2, m.ink, 0, 1, 0.32),
    block(2.8, 0.2, 0.16, m.pale, 0, 0.45, 0.3),
    block(1.9, 0.6, 0.26, m.sky, 0, -0.75, 0.34, 0.22),
  );
  const corners = [[-2.5, 1.7], [2.5, 1.7], [2.5, -1.7], [-2.5, -1.7]].map(([x, y]) => new THREE.Vector3(x, y, 0));
  const screws = corners.map((corner) => {
    const upright = group(rod(0.36, 0.2, m.ink), block(0.5, 0.06, 0.1, m.white, 0, 0.1, 0, 0.02), rod(0.14, 0.9, m.pale, 0, -0.5, 0));
    upright.rotation.x = Math.PI / 2;
    const screw = group(upright);
    screw.position.copy(corner);
    page.add(screw);
    return screw;
  });
  const grips = Array.from({ length: 6 }, (_, i) => block(0.14, 1.3, 0.14, m.ink, Math.cos((i * Math.PI) / 3) * 0.4, 2.7, Math.sin((i * Math.PI) / 3) * 0.4, 0.05));
  const tool = group(rod(0.13, 1.8, m.pale, 0, 0.9, 0), rod(0.2, 0.3, m.ink, 0, 1.8, 0), rod(0.42, 1.7, m.orange, 0, 2.7, 0), ball(0.42, m.orange, 0, 3.55, 0), ...grips);
  tool.rotation.x = Math.PI / 2;
  const holder = group(tool);
  page.add(holder);
  page.position.set(-0.2, -0.3, -0.8);
  root.add(page);
  return (time, p) => {
    page.rotation.set(0.42 - p.y * 0.04, -0.6 + Math.sin(time * 0.35) * 0.08 + p.x * 0.04, 0.06);
    const turn = time / 2.1;
    const now = Math.floor(turn) % 4;
    const part = turn % 1;
    const drive = ease(part, 0.42, 0.95);
    /** Driven in on its turn, then slowly works loose again before the tool returns. */
    const height = (index: number) => {
      const since = (((turn - index) % 4) + 4) % 4;
      return since < 1 ? 0.95 - ease(since, 0.42, 0.95) * 0.6 : 0.35 + ease(since, 2.6, 3.6) * 0.6;
    };
    screws.forEach((screw, i) => {
      screw.position.z = height(i);
      screw.rotation.z = i === now ? -drive * 14 : 0.6 * i;
    });
    holder.position.lerpVectors(corners[(now + 3) % 4], corners[now], ease(part, 0.02, 0.36));
    holder.position.z = height(now) + 0.1 + Math.sin(Math.min(1, part / 0.4) * Math.PI) * 1.1;
    tool.rotation.y = -drive * 14;
  };
};
