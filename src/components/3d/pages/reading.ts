import * as THREE from "three";
import { canvasTexture } from "../parts";
import { ball, block, ease, extrude, group, grow, link, loop, mesh, polygon, ringPart, rod, solid, type Build, type Kit } from "../stage";

/** Insights: a book turning its own pages. */
export const book: Build = ({ root, m }) => {
  const printed = (w: number, h: number, d: number, material: THREE.Material, z = 0) => block(w, h, d, material, w / 2, 0, z, 0.03);
  /** Lines of text for the page on the right, or (side -1) for the back of a turning page. */
  const words = (side: number) =>
    group(...Array.from({ length: 7 }, (_, i) => {
      const w = i === 0 ? 1.3 : 2.1 - (i % 3) * 0.25;
      return block(w, i === 0 ? 0.22 : 0.09, 0.03, i === 0 ? m.ink : m.pale, side > 0 ? 0.4 + w / 2 : 2.6 - w / 2, 1.35 - i * 0.42, side * 0.03, 0.01);
    }));
  const left = group(printed(3.2, 4.7, 0.14, m.ink), printed(3, 4.4, 0.4, m.white, 0.26));
  for (const part of left.children) part.position.x *= -1;
  const leftWords = words(1);
  leftWords.position.set(-3, 0, 0.46);
  left.add(leftWords);
  const rightWords = words(1);
  rightWords.position.z = 0.46;
  const right = group(printed(3.2, 4.7, 0.14, m.ink), printed(3, 4.4, 0.4, m.white, 0.26), rightWords);
  left.rotation.y = 0.1;
  right.rotation.y = -0.1;
  const open = group(left, right);
  const leaves = Array.from({ length: 5 }, (_, i) => {
    const leaf = group(printed(2.95, 4.3, 0.035, i === 2 ? m.sky : m.white), words(1), words(-1));
    leaf.position.z = 0.54;
    open.add(leaf);
    return leaf;
  });
  root.add(open);
  return (time, p) => {
    leaves.forEach((leaf, i) => {
      const at = (time * 0.2 + i / 5) % 1;
      leaf.rotation.y = -0.1 - ease(at, 0.1, 0.75) * (Math.PI - 0.2);
      leaf.visible = at > 0.02 && at < 0.9;
    });
    open.rotation.set(-0.72 + p.y * 0.03, 0, 0.12 + Math.sin(time * 0.4) * 0.07);
    open.position.y = -0.5;
  };
};

/** Article, architecture: an arch that stands because every stone has a place. */
export const arch: Build = ({ root, m }) => {
  const all = group(block(7.6, 0.28, 3, m.white, 0, -2.95, 0, 0.1));
  const stones = Array.from({ length: 9 }, (_, i) => {
    const from = (i / 9) * Math.PI + 0.018;
    const stone = extrude(ringPart(1.75, 3.1, from, ((i + 1) / 9) * Math.PI - 0.018), 1.5, i === 4 ? m.sky : i % 2 ? m.ink : m.white);
    all.add(stone);
    const middle = from + Math.PI / 18;
    return { stone, x: Math.cos(middle), y: Math.sin(middle), order: i === 4 ? 5 : i < 4 ? i : 8 - i };
  });
  for (const side of [-1, 1]) for (let i = 0; i < 3; i++) all.add(block(1.5, 0.86, 1.64, i % 2 ? m.ink : m.pale, side * 2.43, -0.5 - i * 0.92, 0, 0.07));
  root.add(all);
  return (time, p) => {
    const at = loop(time + 2, 8);
    stones.forEach(({ stone, x, y, order }) => {
      const away = 1 - ease(at, 0.02 + order * 0.07, 0.13 + order * 0.07) * (1 - ease(at, 0.9, 1));
      stone.position.set(x * away * 1.2, y * away * 1.2 + away * 0.3, away * (order % 2 ? 1 : -0.6));
      stone.rotation.z = away * 0.35 * Math.sign(x);
    });
    all.rotation.set(0.16, 0.5 * Math.sin(time * 0.3) + p.x * 0.05, 0);
    all.position.y = -0.1;
  };
};

/** Article, supervision: work from the machine waits for a person's stamp. */
export const approval: Build = ({ root, m }) => {
  const line = group(block(8, 0.34, 1.9, m.ink, 0, -1.6, 0, 0.16));
  const wheels = [-3, -1.5, 0, 1.5, 3].map((x) => {
    const wheel = group(rod(0.4, 2.1, m.steel), block(0.5, 2.14, 0.1, m.ink));
    const axle = group(wheel);
    axle.rotation.x = Math.PI / 2;
    axle.position.set(x, -2.1, 0);
    line.add(axle);
    return wheel;
  });
  const tick = polygon([[-0.36, 0.02], [-0.12, -0.24], [0.38, 0.34], [0.26, 0.45], [-0.12, 0.02], [-0.25, 0.14]]);
  const items = Array.from({ length: 5 }, () => {
    const mark = extrude(tick, 0.06, m.glow, 0.01);
    mark.position.z = 0.6;
    const before = block(1.15, 1.15, 1.15, m.white);
    const after = group(block(1.15, 1.15, 1.15, m.sky), mark);
    const item = group(before, after);
    line.add(item);
    return { item, before, after };
  });
  const stamp = group(block(1.5, 0.3, 1.4, m.ink), rod(0.26, 1.3, m.steel, 0, 0.75, 0), ball(0.52, m.orange, 0, 1.6, 0));
  line.add(stamp);
  root.add(line);
  return (time, p) => {
    const beat = time / 1.7;
    const step = Math.floor(beat);
    const part = beat - step;
    const moved = step + ease(part, 0.45, 1);
    items.forEach(({ item, before, after }, i) => {
      const at = (i + moved) % 5;
      item.position.set((at - 2) * 1.75, -0.84, 0);
      grow(item, ease(at, 0, 0.3) * (1 - ease(at, 4.2, 4.7)));
      after.visible = at > 2.01 || (at > 1.99 && part > 0.2);
      before.visible = !after.visible;
    });
    const press = ease(part, 0.06, 0.2) * (1 - ease(part, 0.26, 0.45));
    stamp.position.y = 1.5 - press * 1.56;
    for (const wheel of wheels) wheel.rotation.y = -moved * 2.4;
    line.rotation.set(0.3, -0.42 + Math.sin(time * 0.35) * 0.12 + p.x * 0.03, 0);
  };
};

/** Article, technical SEO: a crawler visiting every linked page. */
export const crawler: Build = ({ root, m }) => {
  const tree = group();
  const visits: Array<{ card: THREE.Group; at: THREE.Vector3 }> = [];
  const page = (material: THREE.Material, w: number, at: THREE.Vector3, parent?: THREE.Vector3) => {
    const bar = (width: number, height: number, x: number, y: number) => block(w * width, w * height, 0.05, m.pale, w * x, w * y, 0.12);
    const card = group(block(w, w * 1.15, 0.2, material), bar(0.6, 0.12, -0.08, 0.3), bar(0.7, 0.06, 0, 0.05), bar(0.7, 0.06, 0, -0.12));
    card.position.copy(at);
    tree.add(card);
    if (parent) tree.add(link(parent, at, 0.022, m.ink));
    visits.push({ card, at });
  };
  const top = new THREE.Vector3(0, 2.7, 0);
  page(m.ink, 1.5, top);
  for (let i = 0; i < 3; i++) {
    const child = new THREE.Vector3((i - 1) * 2.6, 0.1, (i % 2) * 0.8);
    page(m.white, 1.15, child, top);
    for (let k = 0; k < 3; k++) page((i + k) % 2 ? m.white : m.ink, 0.7, new THREE.Vector3(child.x + (k - 1) * 0.86, -2.5, child.z + (k % 2) * 0.5), child);
  }
  const halo = mesh(new THREE.TorusGeometry(0.45, 0.04, 10, 50), m.sky);
  const bot = group(ball(0.28, m.sky), halo);
  tree.add(bot);
  root.add(tree);
  return (time, p) => {
    const at = (time / 0.75) % visits.length;
    const now = Math.floor(at);
    bot.position.lerpVectors(visits[now].at, visits[(now + 1) % visits.length].at, ease(at - now, 0.35, 1));
    bot.position.z += 0.65;
    halo.rotation.set(time * 2, time * 1.4, 0);
    visits.forEach(({ card }, i) => grow(card, 1 + 0.22 * Math.max(0, 1 - Math.abs(at - i - 0.1) * 1.6)));
    tree.rotation.set(0.04, Math.sin(time * 0.35) * 0.35 + p.x * 0.04, 0);
  };
};

/** Privacy: a padlock and its key. */
export const padlock: Build = ({ root, m }) => {
  const hoop = new THREE.CurvePath<THREE.Vector3>();
  hoop.add(new THREE.LineCurve3(new THREE.Vector3(-1.05, -0.6, 0), new THREE.Vector3(-1.05, 0.9, 0)));
  hoop.add(new THREE.CatmullRomCurve3(Array.from({ length: 17 }, (_, i) => new THREE.Vector3(-Math.cos((i / 16) * Math.PI) * 1.05, 0.9 + Math.sin((i / 16) * Math.PI) * 1.05, 0))));
  hoop.add(new THREE.LineCurve3(new THREE.Vector3(1.05, 0.9, 0), new THREE.Vector3(1.05, 0.1, 0)));
  const shackle = mesh(new THREE.TubeGeometry(hoop, 120, 0.27, 20), m.steel);
  const eye = rod(0.34, 0.1, m.white);
  eye.rotation.x = Math.PI / 2;
  const keyhole = group(eye, block(0.24, 0.8, 0.1, m.white, 0, -0.45, 0, 0.04));
  keyhole.position.set(0, -1.35, 0.73);
  const shaft = rod(0.12, 1.7, m.sky, 0, 0, 0.75);
  shaft.rotation.x = Math.PI / 2;
  const key = group(mesh(new THREE.TorusGeometry(0.55, 0.15, 16, 50).rotateY(Math.PI / 2), m.sky, 0, 0, 2.1), shaft, block(0.12, 0.42, 0.2, m.sky, 0, -0.25, 0.15, 0.03), block(0.12, 0.34, 0.2, m.sky, 0, -0.22, 0.5, 0.03));
  const lock = group(block(3.9, 3.2, 1.45, m.ink, 0, -1.55, 0, 0.35), shackle, keyhole, key);
  root.add(lock);
  return (time, p) => {
    const at = loop(time, 6);
    const inside = ease(at, 0.05, 0.22) * (1 - ease(at, 0.84, 0.98));
    const turned = ease(at, 0.24, 0.34) * (1 - ease(at, 0.72, 0.8));
    const open = ease(at, 0.34, 0.44) * (1 - ease(at, 0.6, 0.7));
    key.position.set(0, -1.35, 2.1 - inside * 1.55);
    key.rotation.z = turned * Math.PI * 0.5;
    shackle.position.y = 0.05 + open * 0.75;
    shackle.rotation.y = open * 0.5;
    lock.rotation.set(0.05, -0.5 + Math.sin(time * 0.5) * 0.16 + p.x * 0.04, 0);
    lock.position.y = 0.3 + Math.sin(time * 0.8) * 0.1;
  };
};

/** Cookies: exactly that. */
export const cookie: Build = ({ root }) => {
  const dough = solid("#cf9a5f", 0.85);
  const chocolate = solid("#33201a", 0.5);
  const bites = [[0.18, 1.02], [0.62, 0.95], [1.08, 1.02]];
  const outline = Array.from({ length: 220 }, (_, i) => {
    const angle = (i / 220) * Math.PI * 2;
    let r = 2.9 + Math.sin(angle * 9) * 0.04 + Math.sin(angle * 5 + 1) * 0.05;
    for (const [centre, size] of bites) {
      // Distance along this ray to the near side of a round bite whose centre sits on the rim.
      const off = Math.sin(angle - centre) * 2.95;
      const deep = size * 0.75;
      if (Math.abs(off) < deep && Math.cos(angle - centre) > 0) r = Math.min(r, Math.cos(angle - centre) * 2.95 - Math.sqrt(deep * deep - off * off));
    }
    return [Math.cos(angle) * r, Math.sin(angle) * r];
  });
  const treat = group(extrude(polygon(outline), 0.5, dough, 0.14));
  for (let i = 0; i < 26; i++) {
    const r = Math.sqrt((i + 0.5) / 26) * 2.55;
    const angle = i * 2.4;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (x + y > 2 && y > -0.2) continue;
    const chip = ball(0.2 + (i % 3) * 0.05, chocolate, x, y, i % 4 ? 0.38 : -0.38);
    chip.scale.z = 0.7;
    treat.add(chip);
  }
  const crumbs = Array.from({ length: 12 }, (_, i) => mesh(new THREE.DodecahedronGeometry(0.1 + (i % 4) * 0.045), i % 4 ? dough : chocolate));
  root.add(treat, ...crumbs);
  return (time, p) => {
    treat.rotation.set(-0.15, Math.sin(time * 0.5) * 0.55 + p.x * 0.08, Math.sin(time * 0.3) * 0.12);
    treat.position.set(-0.3, -0.3 + Math.sin(time * 0.8) * 0.1, 0);
    crumbs.forEach((crumb, i) => {
      const at = (time * 0.11 + i / 12) % 1;
      const angle = 0.7 + Math.sin(i * 4) * 0.5;
      crumb.position.set(Math.cos(angle) * (2.1 + at * 2.2), Math.sin(angle) * (2.1 + at * 2) - at * at * 0.8, Math.sin(i * 3) * 0.8);
      crumb.rotation.set(time + i, time * 0.7 + i, 0);
      grow(crumb, Math.sin(at * Math.PI));
    });
  };
};

const contract = (m: Kit["m"]) =>
  group(block(1.15, 1.45, 0.1, m.white), block(0.7, 0.12, 0.05, m.ink, -0.1, 0.45, 0.07), block(0.8, 0.06, 0.04, m.pale, 0, 0.18, 0.07), block(0.8, 0.06, 0.04, m.pale, 0, 0, 0.07), block(0.45, 0.14, 0.04, m.sky, 0.2, -0.42, 0.07));

/** Terms: both sides in balance. */
export const scales: Build = ({ root, m }) => {
  const beam = group(block(5.8, 0.2, 0.24, m.ink), ball(0.3, m.sky));
  beam.position.y = 2.15;
  const post = group(rod(0.13, 5.2, m.ink, 0, -0.4, 0), rod(1.5, 0.26, m.ink, 0, -3.1, 0), rod(1.05, 0.22, m.ink, 0, -2.88, 0));
  const metal = solid("#cbcbcb", 0.3);
  metal.side = THREE.DoubleSide;
  const pans = [-1, 1].map((side) => {
    const pan = group(mesh(new THREE.SphereGeometry(1.3, 48, 16, 0, Math.PI * 2, Math.PI * 0.66, Math.PI * 0.34), metal, 0, -1.75, 0));
    for (let i = 0; i < 3; i++) {
      const angle = (i / 3) * Math.PI * 2 + 0.5;
      pan.add(link(new THREE.Vector3(), new THREE.Vector3(Math.cos(angle) * 1.12, -2.38, Math.sin(angle) * 1.12), 0.018, m.ink));
    }
    if (side < 0) {
      const paper = contract(m);
      paper.position.y = -1.75;
      paper.rotation.set(-0.15, 0.25, 0.06);
      pan.add(paper);
    } else {
      pan.add(block(0.75, 0.75, 0.75, m.sky, -0.3, -2.3, 0.1), block(0.6, 0.6, 0.6, m.ink, 0.42, -2.35, 0.2), block(0.5, 0.5, 0.5, m.white, -0.1, -1.68, 0.1));
    }
    return { pan, side };
  });
  root.add(beam, post, ...pans.map(({ pan }) => pan));
  return (time, p) => {
    const tilt = Math.sin(time * 0.9) * 0.13 - p.x * 0.02;
    beam.rotation.z = tilt;
    for (const { pan, side } of pans) {
      pan.position.set(Math.cos(tilt) * 2.75 * side, 2.15 + Math.sin(tilt) * 2.75 * side, 0);
      pan.rotation.set(0.1, Math.sin(time * 0.5) * 0.25, Math.sin(time * 0.9 + 1) * 0.05);
    }
    root.rotation.set(0.1, Math.sin(time * 0.3) * 0.22, 0);
  };
};

/** Sitemap: a folded map with pins. */
export const map: Build = ({ root, m }) => {
  const width = 1.75;
  const texture = canvasTexture(1400, 1080, (c) => {
    c.fillStyle = "#f7f7f7";
    c.fillRect(0, 0, 1400, 1080);
    c.fillStyle = "#dedede";
    [[90, 90, 240, 190], [430, 120, 200, 260], [820, 80, 380, 180], [120, 640, 300, 260], [900, 620, 360, 300], [560, 760, 220, 200]].forEach(([x, y, w, h]) => c.fillRect(x, y, w, h));
    const road = (color: string, size: number, path: string) => {
      c.strokeStyle = color;
      c.lineWidth = size;
      c.stroke(new Path2D(path));
    };
    road("#62bff2", 74, "M-20 480Q300 340 620 520T1420 430");
    road("#0a0a0a", 12, "M380 -20Q340 500 480 1100M740 -20Q900 500 820 1100");
    road("#9c9c9c", 9, "M-20 330Q600 260 1420 300M-20 960Q700 900 1420 1000");
  });
  const paper = new THREE.MeshStandardMaterial({ map: texture, roughness: 0.8, side: THREE.DoubleSide });
  const board = group();
  const panels = Array.from({ length: 4 }, (_, i) => {
    const geometry = new THREE.PlaneGeometry(width, 5.2);
    geometry.translate(width / 2, 0, 0);
    const uv = geometry.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setX(k, (i + uv.getX(k)) / 4);
    const panel = mesh(geometry, paper);
    board.add(panel);
    return panel;
  });
  const pins = ([[0.5, 0.9, m.ink], [1.35, -1.1, m.sky], [2.45, 1.3, m.orange], [3.4, -0.5, m.ink]] as const).map(([x, y, material]) => {
    const pin = group(mesh(new THREE.ConeGeometry(0.3, 0.85, 28).rotateX(-Math.PI / 2), material, 0, 0, 0.45), ball(0.36, material, 0, 0, 0.95), ball(0.15, m.white, 0, 0, 1.24));
    board.add(pin);
    return { pin, x, y };
  });
  root.add(board);
  return (time, p) => {
    const fold = 0.3 + 0.2 * Math.sin(time * 0.6);
    const reach = Math.cos(fold) * width;
    const deep = Math.sin(fold) * width;
    panels.forEach((panel, i) => {
      panel.position.set((i - 2) * reach, 0, i % 2 ? deep : 0);
      panel.rotation.y = i % 2 ? fold : -fold;
    });
    pins.forEach(({ pin, x, y }, i) => {
      const part = x % 1;
      pin.position.set((x - 2) * reach, y, (Math.floor(x) % 2 ? 1 - part : part) * deep + Math.abs(Math.sin(time * 1.6 + i * 0.9)) * 0.45);
    });
    board.rotation.set(-0.55, 0.1, 0.1 + Math.sin(time * 0.35) * 0.06 + p.x * 0.01);
  };
};

/** Page not found: 404 hanging from its strings. */
export const missing: Build = ({ root, m }) => {
  const four = () => {
    const shape = polygon([[0.25, -1.5], [0.95, -1.5], [0.95, -0.85], [1.3, -0.85], [1.3, -0.25], [0.95, -0.25], [0.95, 1.5], [0.15, 1.5], [-1.25, -0.3], [-1.25, -0.85], [0.25, -0.85]]);
    shape.holes.push(new THREE.Path([[0.25, -0.25], [-0.5, -0.25], [0.25, 0.72]].map(([x, y]) => new THREE.Vector2(x, y))));
    return extrude(shape, 0.7, m.ink, 0.07);
  };
  const zero = mesh(new THREE.TorusGeometry(1, 0.42, 28, 70), m.sky);
  zero.scale.set(0.95, 1.14, 1);
  const digits = [four(), zero, four()].map((digit, i) => {
    digit.position.y = -5.2;
    const holder = group(digit, rod(0.022, 3.7, m.pale, i === 1 ? 0 : 0.5, -1.85, 0));
    holder.position.set((i - 1) * 2.72, 5, 0);
    root.add(holder);
    return holder;
  });
  const lost = ball(0.34, m.orange);
  root.add(lost);
  root.scale.setScalar(0.84);
  return (time, p) => {
    digits.forEach((holder, i) => {
      holder.rotation.set(Math.sin(time * 1.1 + i) * 0.05, Math.sin(time * 0.7 + i * 1.4) * 0.35, Math.sin(time * 1.25 + i * 0.8) * 0.07 + p.x * 0.012);
    });
    lost.position.set(Math.sin(time * 0.8) * 3.3, -2.75 + Math.abs(Math.sin(time * 3)) * 0.75, 1.1);
  };
};
