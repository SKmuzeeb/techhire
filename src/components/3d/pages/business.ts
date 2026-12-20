import * as THREE from "three";
import { lowestPrice, premiumPrice } from "@/lib/contact";
import { pricing } from "@/config/site";
import { canvasTexture, displayFont, label } from "../parts";
import { ball, block, ease, extrude, group, grow, link, loop, mesh, polygon, rod, solid, type Build } from "../stage";

const facing = (object: THREE.Object3D, x: number, y: number, z: number) => {
  object.position.set(x, y, z);
  return object;
};

/** Pricing: three piles of pages, as high as the number of pages you get. */
export const piles: Build = ({ root, m }) => {
  const table = group(block(8, 0.24, 3.4, m.white, 0, -0.12, 0, 0.1));
  const gap = 0.235;
  const heaps = [
    { count: pricing.types[0].pages ?? 5, x: -2.6, text: lowestPrice, colors: [m.white, m.pale] },
    { count: pricing.types[1].pages ?? 12, x: 0, text: premiumPrice, colors: [m.ink, m.ink, m.pale] },
    { count: 17, x: 2.6, text: "Custom", colors: [m.sky, m.white, m.ink, m.sky, m.pale] },
  ].map(({ count, x, text, colors }, heap) => {
    const sheets = Array.from({ length: count }, (_, i) => {
      const sheet = block(1.95, 0.17, 2.3, colors[i % colors.length], x, 0, 0, 0.05);
      sheet.rotation.y = Math.sin(i * 2.3 + heap) * 0.09;
      table.add(sheet);
      return sheet;
    });
    const tag = label(text, "#0a0a0a", 2.05);
    const plate = group(block(2.1, 0.66, 0.14, m.white, 0, 0, 0, 0.07), facing(tag, 0, 0, 0.09));
    plate.position.set(x, 0.35, 2.1);
    plate.rotation.x = -0.18;
    table.add(plate);
    return { sheets, plate };
  });
  table.position.set(-0.1, -2.1, 0);
  table.scale.setScalar(0.84);
  root.add(table);
  return (time, p) => {
    const at = loop(time, 11);
    heaps.forEach(({ sheets, plate }, heap) => {
      sheets.forEach((sheet, i) => {
        const start = 0.02 + i * 0.028 + heap * 0.015;
        const down = ease(at, start, start + 0.075);
        const leave = ease(at, 0.93, 0.995);
        sheet.position.y = 0.1 + i * gap + (1 - down) * 5 + leave * 0.4;
        grow(sheet, Math.min(down * 4, 1) * (1 - leave));
      });
      plate.position.y = 0.35 + Math.sin(time * 1.4 + heap) * 0.04;
    });
    table.rotation.set(0.42 - p.y * 0.02, -0.42 + Math.sin(time * 0.35) * 0.16 + p.x * 0.05, 0);
  };
};

/** Online shops: things people buy, jumping into a bag. */
export const bag: Build = ({ root, m }) => {
  const front = block(4, 4.2, 0.24, m.ink, 0, 0, 1, 0.1);
  const name = label("Order 1042", "#ffffff", 3);
  const sack = group(front, block(4, 4.2, 0.24, m.ink, 0, 0, -1, 0.1), block(0.24, 4.2, 2, m.ink, -1.9, 0, 0, 0.1), block(0.24, 4.2, 2, m.ink, 1.9, 0, 0, 0.1), block(3.9, 0.24, 2, m.ink, 0, -2, 0, 0.1), facing(name, 0, -0.1, 1.14));
  for (const z of [1.15, -1.15]) sack.add(mesh(new THREE.TorusGeometry(0.95, 0.08, 14, 60, Math.PI), m.steel, 0, 2.05, z));
  const tick = extrude(polygon([[-0.38, 0.02], [-0.13, -0.25], [0.4, 0.34], [0.27, 0.46], [-0.13, 0.02], [-0.26, 0.14]]), 0.1, m.white, 0.03);
  const coin = rod(0.78, 0.22, m.sky);
  coin.rotation.x = Math.PI / 2;
  const done = group(coin, facing(tick, 0, 0, 0.2));
  sack.add(done);
  sack.position.y = -1.3;
  const cup = group(rod(0.5, 0.95, m.white), mesh(new THREE.TorusGeometry(0.28, 0.09, 12, 36), m.white, 0.6, 0, 0), rod(0.42, 0.02, m.ink, 0, 0.48, 0));
  const clock = rod(0.72, 0.2, m.white);
  const face = group(clock, block(0.07, 0.42, 0.05, m.ink, 0, 0.16, 0.14, 0.02), block(0.3, 0.07, 0.05, m.ink, 0.12, 0, 0.14, 0.02));
  clock.rotation.x = Math.PI / 2;
  const vase = mesh(new THREE.LatheGeometry([[0, -0.75], [0.34, -0.75], [0.62, -0.2], [0.5, 0.25], [0.22, 0.5], [0.34, 0.75], [0, 0.72]].map(([x, y]) => new THREE.Vector2(x, y)), 48), m.sky);
  const goods = [cup, group(block(1.15, 1.15, 1.15, m.sky), block(0.24, 1.18, 1.18, m.white, 0, 0, 0, 0.04)), face, vase, group(block(1.35, 0.95, 0.5, m.pale), mesh(new THREE.TorusGeometry(0.32, 0.06, 10, 36, Math.PI), m.ink, 0, 0.46, 0))];
  root.add(sack, ...goods);
  return (time, p) => {
    goods.forEach((item, i) => {
      const at = loop(time + i * 1.5, goods.length * 1.5);
      const go = THREE.MathUtils.clamp(at / 0.3, 0, 1);
      const angle = -2.5 + i * 1.2;
      const wait = at > 0.3 ? ease(at, 0.45, 0.62) : 1 - go;
      const homeX = Math.sin(angle) * 3.2;
      const homeY = 2.1 + Math.cos(angle * 1.6) * 0.8 + Math.sin(time * 1.3 + i) * 0.12;
      item.position.set(homeX * wait, at > 0.3 ? homeY : homeY * (1 - go) - 0.9 * go + Math.sin(go * Math.PI) * 2.1, at > 0.3 ? 0.6 : 0.6 * (1 - go));
      item.rotation.set(0.25, time * 0.7 + i, go < 1 ? go * 2.4 : 0);
      grow(item, at > 0.3 ? ease(at, 0.45, 0.62) : 1 - ease(go, 0.86, 1) * 0.6);
    });
    const beat = loop(time, 1.5);
    const land = Math.max(0, 1 - Math.abs(beat - 0.98) / 0.14) + Math.max(0, 1 - beat / 0.16);
    sack.scale.set(1 + land * 0.035, 1 - land * 0.05, 1 + land * 0.035);
    sack.rotation.set(0.12, -0.38 + Math.sin(time * 0.5) * 0.1 + p.x * 0.05, 0);
    done.position.set(1.75, 1.75, 1.35);
    done.scale.setScalar(1 + land * 0.22);
    done.rotation.y = Math.sin(time * 0.9) * 0.3;
  };
};

/** Redesign: an old page turning over, tile by tile, into the new one. */
export const flip: Build = ({ root, m }) => {
  const columns = 6;
  const rows = 5;
  const w = 6.6;
  const h = 5.5;
  const draw = (paint: (c: CanvasRenderingContext2D, text: (value: string, x: number, y: number, size: number, color: string, family?: string) => void) => void) =>
    canvasTexture(1200, 1000, (c) => paint(c, (value, x, y, size, color, family = displayFont()) => {
      c.fillStyle = color;
      c.font = `600 ${size}px ${family}`;
      c.fillText(value, x, y);
    }));
  const serif = "Times New Roman, serif";
  const old = draw((c, text) => {
    c.fillStyle = "#d9d9d9"; c.fillRect(0, 0, 1200, 1000);
    c.fillStyle = "#8d8d8d"; c.fillRect(0, 0, 1200, 150); c.fillRect(0, 150, 250, 850);
    text("** Welcome To Our Website **", 190, 98, 62, "#ffffff", serif);
    ["Home", "About Us", "Products", "Gallery", "Feedback", "Links", "Sitemap"].forEach((item, i) => text(item, 30, 230 + i * 70, 40, "#ffffff", serif));
    for (let i = 0; i < 9; i++) { c.fillStyle = "#a6a6a6"; c.fillRect(290, 200 + i * 30, 840 - (i % 3) * 120, 14); }
    for (let i = 0; i < 3; i++) { c.fillStyle = "#bdbdbd"; c.fillRect(290 + i * 290, 520, 250, 210); c.strokeStyle = "#777"; c.lineWidth = 8; c.strokeRect(290 + i * 290, 520, 250, 210); }
    text("Visitors: 0014832", 290, 840, 44, "#777777", serif);
    for (let i = 0; i < 3; i++) { c.fillStyle = "#a6a6a6"; c.fillRect(290, 880 + i * 30, 760, 14); }
  });
  const fresh = draw((c, text) => {
    const round = (x: number, y: number, width: number, height: number, radius: number, color: string) => { c.fillStyle = color; c.beginPath(); c.roundRect(x, y, width, height, radius); c.fill(); };
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, 1200, 1000);
    text("Your Business", 60, 100, 40, "#0a0a0a");
    round(940, 52, 200, 72, 36, "#0a0a0a"); text("Call us", 978, 99, 32, "#ffffff");
    text("Clear.", 56, 358, 150, "#0a0a0a"); text("Quick.", 56, 545, 150, "#0a0a0a");
    round(60, 648, 330, 96, 48, "#0a0a0a"); text("See the prices", 104, 708, 34, "#ffffff");
    round(640, 215, 500, 530, 50, "#62bff2"); c.fillStyle = "#ffffff"; c.beginPath(); c.arc(890, 480, 140, 0, 7); c.fill(); c.fillStyle = "#0a0a0a"; c.beginPath(); c.arc(980, 570, 74, 0, 7); c.fill();
    round(60, 815, 340, 150, 34, "#0a0a0a"); round(430, 815, 340, 150, 34, "#d8d8d8"); round(800, 815, 340, 150, 34, "#0a0a0a");
  });
  const side = (texture: THREE.Texture, i: number, j: number) => {
    const plane = new THREE.PlaneGeometry(w / columns - 0.07, h / rows - 0.07);
    const uv = plane.attributes.uv;
    for (let k = 0; k < uv.count; k++) uv.setXY(k, (i + uv.getX(k)) / columns, 1 - (j + 1 - uv.getY(k)) / rows);
    return new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }));
  };
  const wall = group();
  const tiles = Array.from({ length: columns * rows }, (_, index) => {
    const i = index % columns;
    const j = Math.floor(index / columns);
    const front = side(old, i, j);
    const back = side(fresh, i, j);
    front.position.z = 0.135;
    back.position.z = -0.135;
    back.rotation.x = Math.PI;
    const tile = group(block(w / columns - 0.05, h / rows - 0.05, 0.26, j % 2 === i % 2 ? m.white : m.pale, 0, 0, 0, 0.05), front, back);
    tile.position.set((i + 0.5) * (w / columns) - w / 2, h / 2 - (j + 0.5) * (h / rows), 0);
    wall.add(tile);
    return { tile, delay: (i * 0.75 + j) * 0.034 };
  });
  root.add(wall);
  return (time, p) => {
    const at = loop(time, 9);
    for (const { tile, delay } of tiles) {
      const turned = ease(at, 0.1 + delay, 0.24 + delay) - ease(at, 0.72 + delay * 0.4, 0.82 + delay * 0.4);
      tile.rotation.x = turned * Math.PI;
      tile.position.z = Math.sin(turned * Math.PI) * 1.1;
    }
    wall.rotation.set(0.06 - p.y * 0.02, -0.44 + Math.sin(time * 0.4) * 0.12 + p.x * 0.05, 0.03);
    wall.position.y = Math.sin(time * 0.7) * 0.1;
  };
};

/** A wide round top, smooth at any size. */
const disc = (radius: number, height: number, material: THREE.Material, y: number) => mesh(new THREE.CylinderGeometry(radius, radius, height, 120), material, 0, y, 0);

const person = (material: THREE.Material, size: number) =>
  group(ball(size * 0.46, material, 0, size * 0.95, 0), mesh(new THREE.SphereGeometry(size * 0.72, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), material, 0, -0.1 * size, 0));

/** Function halls: a decorated stage, and tables filling with guests. */
export const hall: Build = ({ root, m }) => {
  const floor = group(disc(4.1, 0.26, m.white, -0.13));
  floor.add(block(4.6, 0.36, 1.7, m.ink, 0, 0.18, -2.2, 0.06), block(3.4, 0.18, 0.5, m.pale, 0, 0.09, -1.15, 0.04));
  floor.add(block(1.9, 0.36, 0.6, m.white, 0, 0.66, -2.3, 0.14), block(1.9, 0.8, 0.22, m.white, 0, 0.95, -2.62, 0.1));
  const flowers = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 14, 10), new THREE.MeshStandardMaterial({ roughness: 0.5 }), 190);
  const place = new THREE.Object3D();
  const tint = new THREE.Color();
  for (let i = 0; i < 190; i++) {
    const along = i / 189;
    const turn = i * 2.399;
    const spread = 0.17 + ((i * 7) % 5) * 0.025;
    const arch = THREE.MathUtils.clamp((along - 0.25) / 0.5, 0, 1) * Math.PI;
    const straight = along < 0.25 ? along / 0.25 : along > 0.75 ? (1 - along) / 0.25 : 1;
    place.position.set(-Math.cos(arch) * 1.95 + Math.cos(turn) * spread, 0.4 + straight * 2 + Math.sin(arch) * 1.5 + Math.sin(turn) * spread * 0.6, -2.75 + Math.sin(turn) * spread);
    place.scale.setScalar(0.75 + ((i * 3) % 5) * 0.11);
    place.updateMatrix();
    flowers.setMatrixAt(i, place.matrix);
    flowers.setColorAt(i, tint.set(["#ffffff", "#62bff2", "#f4f4f4", "#1a1a1a", "#bfe5fb"][(i * 3) % 5]));
  }
  flowers.frustumCulled = false;
  floor.add(flowers);
  const guests: Array<{ body: THREE.Object3D; y: number }> = [];
  [[-2.1, 0.5], [2.1, 0.5], [0, 2.1]].forEach(([x, z], t) => {
    floor.add(rod(0.72, 0.62, t === 2 ? m.ink : m.white, x, 0.31, z), rod(0.8, 0.08, t === 2 ? m.ink : m.white, x, 0.65, z), ball(0.17, m.sky, x, 0.86, z));
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2 + t;
      const body = person([m.ink, m.pale, m.white, m.sky][(i + t) % 4], 0.46);
      body.position.set(x + Math.cos(angle) * 1.16, 0.12, z + Math.sin(angle) * 1.16);
      floor.add(body);
      guests.push({ body, y: 0.12 });
    }
  });
  const lamps = [-1.3, 0, 1.3].map((x, i) => {
    const lamp = group(rod(0.012, 1.6, m.ink, 0, 0.95, 0), ball(0.24, m.glow));
    lamp.position.set(x * 1.5, 3.7 - (i % 2) * 0.35, 0.2);
    floor.add(lamp);
    return lamp;
  });
  floor.position.y = -1.65;
  floor.scale.setScalar(0.88);
  root.add(floor);
  return (time, p) => {
    const at = loop(time, 12);
    guests.forEach(({ body, y }, i) => {
      const start = 0.03 + ((i * 7) % 18) * 0.03;
      const here = ease(at, start, start + 0.06) * (1 - ease(at, 0.93, 0.98));
      body.position.y = y + (1 - here) * 1.6 + Math.sin(time * 3 + i) * 0.02;
      grow(body, here);
    });
    lamps.forEach((lamp, i) => { lamp.rotation.z = Math.sin(time * 1.1 + i) * 0.05; });
    floor.rotation.set(0.46 - p.y * 0.02, Math.sin(time * 0.32) * 0.5 + p.x * 0.06, 0);
  };
};

/** Restaurants: the cover lifts, and the QR code on the table opens the menu. */
export const dinner: Build = ({ root, m }) => {
  const orange = solid("#e0913a", 0.5);
  const crust = new THREE.MeshStandardMaterial({ roughness: 0.55, map: canvasTexture(512, 512, (c) => {
    c.fillStyle = "#e3a14c"; c.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 260; i++) {
      c.fillStyle = i % 3 ? "rgba(140, 70, 20, 0.2)" : "rgba(250, 214, 140, 0.3)";
      c.beginPath(); c.arc((i * 197) % 512, (i * 311 + i * i) % 512, 5 + (i * 7) % 19, 0, 7); c.fill();
    }
  }) });
  const table = group(disc(3.9, 0.3, m.ink, -0.15), disc(3.75, 0.02, m.blue, 0.01));
  const dish = mesh(new THREE.LatheGeometry([[0, 0.06], [1.5, 0.06], [1.85, 0.24], [1.95, 0.24], [1.6, 0], [0, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 64), new THREE.MeshStandardMaterial({ color: "#f4f4f4", roughness: 0.25, side: THREE.DoubleSide }), -0.5, 0.02, 0.7);
  const dosa = rod(0.36, 2.9, crust, -0.5, 0.46, 1);
  dosa.rotation.set(0, 0.25, Math.PI / 2);
  const bowls = [m.white, m.sky].map((material, i) => group(rod(0.36, 0.32, m.steel, -0.95 + i * 0.95, 0.28, 0.02), rod(0.3, 0.02, material, -0.95 + i * 0.95, 0.45, 0.02)));
  const cover = group(mesh(new THREE.SphereGeometry(1.75, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshStandardMaterial({ color: "#d7d7d7", roughness: 0.16, metalness: 0.85, side: THREE.DoubleSide })), ball(0.2, m.ink, 0, 1.88, 0));
  const code = canvasTexture(420, 420, (c) => {
    c.fillStyle = "#ffffff"; c.fillRect(0, 0, 420, 420);
    c.fillStyle = "#0a0a0a";
    const cell = 420 / 25;
    for (let y = 2; y < 23; y++) for (let x = 2; x < 23; x++) if ((x * 7 + y * 13 + x * y * 3) % 5 < 2) c.fillRect(x * cell, y * cell, cell + 0.5, cell + 0.5);
    for (const [x, y] of [[2, 2], [16, 2], [2, 16]]) {
      c.fillStyle = "#ffffff"; c.fillRect((x - 1) * cell, (y - 1) * cell, 9 * cell, 9 * cell);
      c.fillStyle = "#0a0a0a"; c.fillRect(x * cell, y * cell, 7 * cell, 7 * cell);
      c.fillStyle = "#ffffff"; c.fillRect((x + 1) * cell, (y + 1) * cell, 5 * cell, 5 * cell);
      c.fillStyle = "#0a0a0a"; c.fillRect((x + 2) * cell, (y + 2) * cell, 3 * cell, 3 * cell);
    }
  });
  const square = mesh(new THREE.PlaneGeometry(1.5, 1.5), new THREE.MeshBasicMaterial({ map: code, toneMapped: false }), 0, 1.25, 0.11);
  const stand = group(block(1.8, 2.3, 0.18, m.white, 0, 1.15, 0, 0.08), block(1.9, 0.16, 0.7, m.pale, 0, 0.08, 0, 0.05), square);
  stand.position.set(2.15, 0.02, -0.9);
  stand.rotation.y = -0.5;
  const phone = group(block(1.35, 2.5, 0.16, m.ink, 0, 0, 0, 0.14), block(1.17, 2.25, 0.04, m.white, 0, 0, 0.09, 0.02));
  const lines = [0.72, 0.1, -0.52].map((y, i) => {
    const line = group(block(0.36, 0.36, 0.08, i === 1 ? m.sky : orange, -0.34, 0, 0, 0.04), block(0.5, 0.09, 0.05, m.ink, 0.2, 0.08, 0, 0.02), block(0.3, 0.07, 0.05, m.pale, 0.1, -0.1, 0, 0.02));
    line.position.set(0, y, 0.16);
    phone.add(line);
    return line;
  });
  const cup = group(rod(0.42, 0.62, m.white), rod(0.36, 0.02, solid("#6b3d20"), 0, 0.31, 0), mesh(new THREE.TorusGeometry(0.2, 0.07, 12, 30), m.white, 0.48, 0, 0));
  cup.position.set(1.9, 0.34, 1.75);
  table.add(dish, dosa, ...bowls, cover, stand, cup);
  table.position.y = -1.75;
  table.scale.setScalar(0.9);
  root.add(table, phone);
  return (time, p) => {
    const at = loop(time, 8);
    const open = ease(at, 0.06, 0.24) * (1 - ease(at, 0.86, 0.98));
    cover.position.set(-0.5 - open * 1.5, 0.12 + open * 2.9, 0.7 - open * 1.1);
    cover.rotation.z = open * 0.55;
    const scan = ease(at, 0.2, 0.36) * (1 - ease(at, 0.82, 0.94));
    phone.position.set(2.5, 2.4 - scan * 0.45 + Math.sin(time * 1.2) * 0.08, 0.6 + scan * 0.5);
    phone.rotation.set(-0.12, -0.35, 0.1 - scan * 0.05);
    lines.forEach((line, i) => grow(line, ease(at, 0.36 + i * 0.06, 0.46 + i * 0.06) * (1 - ease(at, 0.82, 0.9))));
    table.rotation.set(0.52 - p.y * 0.02, Math.sin(time * 0.35) * 0.2 + p.x * 0.05, 0);
  };
};

/** Boutiques and salons: pieces on a rail, one stepping forward at a time. */
export const rail: Build = ({ root, m }) => {
  const dress = new THREE.Shape();
  dress.moveTo(-0.42, 1.35);
  dress.quadraticCurveTo(0, 1.02, 0.42, 1.35);
  dress.lineTo(1.02, 1.02); dress.lineTo(0.84, 0.48); dress.lineTo(0.55, 0.62);
  dress.quadraticCurveTo(0.46, 0, 1.05, -1.75);
  dress.quadraticCurveTo(0, -1.98, -1.05, -1.75);
  dress.quadraticCurveTo(-0.46, 0, -0.55, 0.62);
  dress.lineTo(-0.84, 0.48); dress.lineTo(-1.02, 1.02); dress.closePath();
  const purple = solid("#6f69ea", 0.5);
  const styles: Array<[THREE.Material, THREE.Material]> = [[m.ink, m.sky], [m.white, m.ink], [m.sky, m.white], [m.pale, m.ink], [purple, m.white]];
  const bar = rod(0.07, 7.6, m.steel, 0, 2.55, 0);
  bar.rotation.z = Math.PI / 2;
  const frame = group(bar);
  for (const x of [-3.6, 3.6]) frame.add(rod(0.07, 5.5, m.steel, x, -0.2, 0), block(0.3, 0.14, 1.9, m.ink, x, -2.95, 0, 0.06));
  const pieces = styles.map(([cloth, trim]) => {
    const hook = mesh(new THREE.TorusGeometry(0.16, 0.03, 10, 30, Math.PI * 1.35), m.steel, 0, 2.02, 0);
    const bow = block(1.35, 0.09, 0.1, m.steel, 0, 1.3, 0, 0.04);
    const border = extrude(polygon([[-0.96, -1.42], [0.96, -1.42], [1.04, -1.7], [-1.04, -1.7]]), 0.34, trim, 0.03);
    const belt = block(1.14, 0.17, 0.44, trim, 0, 0.3, 0, 0.05);
    const tag = group(block(0.36, 0.52, 0.04, trim, 0, 0, 0, 0.02), ball(0.035, m.steel, 0, 0.19, 0.03));
    tag.position.set(0.82, 0.3, 0.2);
    tag.rotation.z = 0.14;
    const piece = group(extrude(dress, 0.2, cloth, 0.06), border, belt, hook, rod(0.025, 0.6, m.steel, 0, 1.58, 0), bow, tag);
    frame.add(piece);
    return piece;
  });
  root.add(frame);
  return (time, p) => {
    const turn = time / 2.6;
    const now = Math.floor(turn) % pieces.length;
    const part = turn % 1;
    const out = ease(part, 0.05, 0.35) * (1 - ease(part, 0.72, 1));
    pieces.forEach((piece, i) => {
      const chosen = i === now ? out : 0;
      piece.position.set((i - 2) * 1.32 * (1 - chosen * 0.5), 0.42 - chosen * 0.35, chosen * 2.3);
      piece.rotation.set(0, 0.95 * (1 - chosen) + Math.sin(time * 1.1 + i) * 0.05 + chosen * Math.sin(time * 1.6) * 0.3, Math.sin(time * 1.5 + i * 0.8) * 0.03);
    });
    frame.rotation.set(0.06, -0.28 + Math.sin(time * 0.35) * 0.1 + p.x * 0.05, 0);
  };
};

const rock = (radius: number, stretch: number, material: THREE.Material, seed: number) => {
  const geometry = new THREE.IcosahedronGeometry(radius, 2);
  const at = geometry.attributes.position;
  for (let i = 0; i < at.count; i++) {
    const x = at.getX(i), y = at.getY(i), z = at.getZ(i);
    const dent = 1 + 0.17 * Math.sin(x * 2.1 + seed) * Math.cos(y * 1.7 + seed * 2) + 0.1 * Math.sin(z * 3.1 + seed);
    const narrow = 1 - 0.3 * Math.max(0, (Math.abs(y) / radius) ** 2);
    at.setXYZ(i, x * dent * narrow, y * dent * stretch, z * dent * narrow);
  }
  geometry.computeVertexNormals();
  return mesh(geometry, material);
};

/** Guide to website prices: the price you see, and everything below the water line. */
export const iceberg: Build = ({ root, m }) => {
  const ice = new THREE.MeshStandardMaterial({ color: "#f4f4f4", roughness: 0.32, flatShading: true });
  const deep = new THREE.MeshStandardMaterial({ color: "#141414", roughness: 0.4, flatShading: true });
  const top = rock(1.35, 1.25, ice, 1);
  top.position.y = 1.55;
  const below = rock(2.7, 0.95, deep, 4);
  below.position.y = -1.75;
  const berg = group(top, below);
  const water = mesh(new THREE.CylinderGeometry(3.9, 3.9, 0.12, 72), new THREE.MeshStandardMaterial({ color: "#62bff2", transparent: true, opacity: 0.5, roughness: 0.1 }), 0, 0.5, 0);
  const signs = [["Price", 2.35, "#0a0a0a", m.white, 2.2], ["Renewal", -0.75, "#0a0a0a", m.sky, -2.4], ["Email", -1.85, "#0a0a0a", m.white, 2.55], ["Changes", -2.95, "#0a0a0a", m.pale, -2]].map(([text, y, color, material, x]) => {
    const name = label(text as string, color as string, 1.5);
    const sign = group(block(1.75, 0.62, 0.2, material as THREE.Material, 0, 0, 0, 0.1), facing(name, 0, 0, 0.12));
    sign.position.set(x as number, y as number, 2.1);
    root.add(sign);
    return { sign, y: y as number };
  });
  root.add(berg, water);
  return (time, p) => {
    berg.rotation.y = time * 0.22;
    berg.position.y = Math.sin(time * 0.8) * 0.1;
    water.rotation.x = Math.sin(time * 0.8) * 0.02;
    signs.forEach(({ sign, y }, i) => {
      sign.position.y = y + Math.sin(time * 0.9 + i * 1.3) * 0.09;
      sign.rotation.set(0.08, Math.sin(time * 0.6 + i) * 0.14 + p.x * 0.03, 0);
    });
    root.rotation.x = 0.2;
  };
};

/** Guide: a photo post, a map pin and a website, each sending people to the next. */
export const three: Build = ({ root, m }) => {
  const heart = new THREE.Shape();
  heart.moveTo(0, -0.62);
  heart.bezierCurveTo(-1.25, 0.2, -0.72, 0.95, 0, 0.42);
  heart.bezierCurveTo(0.72, 0.95, 1.25, 0.2, 0, -0.62);
  const love = extrude(heart, 0.2, m.white, 0.06);
  const post = group(block(2.3, 2.3, 0.5, m.ink, 0, 0, 0, 0.24), facing(love, 0, 0.02, 0.36));
  const drop = new THREE.LatheGeometry(Array.from({ length: 25 }, (_, i) => {
    const t = i / 24;
    return new THREE.Vector2(t < 0.6 ? (t / 0.6) ** 0.85 * 0.98 : Math.cos(((t - 0.6) / 0.4) * (Math.PI / 2)) * 0.98, t < 0.6 ? -1.6 + (t / 0.6) * 1.55 : -0.05 + Math.sin(((t - 0.6) / 0.4) * (Math.PI / 2)) * 0.98);
  }), 48);
  const eye = rod(0.36, 2.1, m.white, 0, 0.02, 0);
  eye.rotation.x = Math.PI / 2;
  const pin = group(mesh(drop, m.sky), eye);
  const site = group(block(3.5, 2.5, 0.3, m.white, 0, 0, 0, 0.12), block(3.5, 0.42, 0.34, m.ink, 0, 1.05, 0.02, 0.1), block(1.5, 0.28, 0.12, m.ink, -0.75, 0.42, 0.2), block(1.1, 0.28, 0.12, m.ink, -0.95, 0.04, 0.2), block(0.85, 0.32, 0.16, m.sky, -1.07, -0.5, 0.2, 0.1), block(1.15, 1.35, 0.14, m.pale, 0.85, -0.15, 0.2, 0.1));
  const spots = [new THREE.Vector3(-2.3, 1.75, 0), new THREE.Vector3(2.4, 1.9, 0), new THREE.Vector3(0, -2.05, 0.3)];
  post.position.copy(spots[0]);
  pin.position.copy(spots[1]);
  site.position.copy(spots[2]);
  const scene = group(post, pin, site);
  const pairs = [[0, 2], [1, 2], [0, 1]] as const;
  for (const [a, b] of pairs) scene.add(link(spots[a].clone().setZ(-0.7), spots[b].clone().setZ(-0.7), 0.035, m.pale));
  const walkers = Array.from({ length: 12 }, (_, i) => {
    const walker = person([m.ink, m.sky, m.white][i % 3], 0.3);
    scene.add(walker);
    return walker;
  });
  root.add(scene);
  return (time, p) => {
    walkers.forEach((walker, i) => {
      const [a, b] = pairs[i % 3];
      const at = loop(time + i * 0.62, 4.6);
      walker.position.lerpVectors(spots[a], spots[b], i % 2 && i % 3 === 2 ? 1 - at : at).setZ(-0.4);
      walker.position.y += 0.1 + Math.abs(Math.sin(at * 24)) * 0.09;
      grow(walker, ease(at, 0.08, 0.24) * (1 - ease(at, 0.76, 0.92)));
    });
    post.rotation.set(0.08, Math.sin(time * 0.7) * 0.35, 0.05);
    pin.rotation.y = Math.sin(time * 0.8 + 1) * 0.5;
    pin.position.y = spots[1].y + Math.abs(Math.sin(time * 1.5)) * 0.22;
    site.rotation.set(-0.06, Math.sin(time * 0.5) * 0.16, 0);
    scene.rotation.set(0.05 - p.y * 0.02, Math.sin(time * 0.3) * 0.14 + p.x * 0.05, 0);
  };
};

/** Guide: a list of results. One page lies flat until the search light finds it. */
export const hidden: Build = ({ root, m }) => {
  const list = group();
  const rows = Array.from({ length: 6 }, (_, i) => {
    const lost = i === 3;
    const row = group(
      block(5.6, 0.86, 0.28, lost ? m.sky : m.white, 0, 0, 0, 0.12),
      block(0.46, 0.46, 0.12, m.ink, -2.35, 0, 0.18, 0.08),
      block(lost ? 2.7 : 2 + (i % 3) * 0.5, 0.15, 0.08, m.ink, -1.75 + (lost ? 1.35 : 1 + (i % 3) * 0.25), 0.15, 0.17, 0.03),
      block(3.1 - (i % 2) * 0.6, 0.1, 0.06, lost ? m.white : m.pale, -1.75 + (3.1 - (i % 2) * 0.6) / 2, -0.15, 0.17, 0.02),
    );
    const hinge = group(row);
    hinge.position.y = 2.75 - i * 1.1;
    list.add(hinge);
    return { hinge, row, lost };
  });
  const ring = mesh(new THREE.TorusGeometry(0.92, 0.16, 20, 64), m.ink);
  const handle = block(0.3, 1.7, 0.3, m.ink, 1.12, -1.12, 0, 0.12);
  handle.rotation.z = Math.PI / 4;
  const glass = mesh(new THREE.CircleGeometry(0.86, 48), new THREE.MeshBasicMaterial({ color: "#bfe5fb", transparent: true, opacity: 0.3 }));
  const finder = group(ring, handle, glass);
  root.add(list, finder);
  return (time, p) => {
    const at = loop(time, 9);
    const down = ease(at, 0.04, 0.44);
    const found = ease(at, 0.4, 0.52) * (1 - ease(at, 0.93, 0.99));
    rows.forEach(({ hinge, row, lost }, i) => {
      if (lost) {
        hinge.rotation.x = (1 - found) * -1.45;
        hinge.position.z = -0.9 * (1 - found) + Math.sin(found * Math.PI) * 0.9 + found * 0.3;
        grow(row, 0.8 + found * 0.24);
      } else hinge.position.z = Math.sin(time * 0.9 + i) * 0.05;
    });
    finder.position.set(1.9 + Math.sin(time * 1.4) * 0.22 + ease(at, 0.56, 0.7) * 1.1, 2.9 - down * 3.4 + Math.sin(time * 1.1) * 0.06, 1.5 + ease(at, 0.56, 0.7) * 0.6);
    finder.rotation.set(0.05, -0.25, Math.sin(time * 0.9) * 0.08);
    root.rotation.set(0.05 - p.y * 0.02, -0.36 + Math.sin(time * 0.35) * 0.1 + p.x * 0.05, 0.02);
  };
};
