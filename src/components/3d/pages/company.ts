import * as THREE from "three";
import { hireTargetMark, hitaBall, nodeBlock, reactAtom } from "../brand-parts";
import { markPieces } from "@/components/ui/logo-mark";
import { database, label } from "../parts";
import { ball, block, ease, extrude, group, grow, mesh, polygon, ringPart, rod, solid, type Build, type Kit } from "../stage";

const bubble = (material: THREE.Material, text: string, color: string, side: number) => {
  const tail = mesh(new THREE.ConeGeometry(0.2, 0.5, 4), material, side * 0.75, -0.52, 0);
  tail.rotation.z = Math.PI + side * 0.5;
  const name = label(text, color, 1.95);
  name.position.z = 0.18;
  return group(block(2.25, 0.86, 0.34, material, 0, 0, 0, 0.15), tail, name);
};

/** The company mark as four solid pieces. */
const logoMark = (m: Kit["m"], height: number) => {
  const scale = height / 32;
  const pieces = markPieces.map(({ x, y, w, h, link }) =>
    block(w * scale, h * scale, 7.2 * scale, link ? m.sky : m.ink, (x + w / 2 - 16) * scale, (16 - y - h / 2) * scale, 0, 1.5 * scale));
  return group(...pieces);
};

/** Homepage, "One table": four disciplines closing around the company mark. Each opens as the cursor comes near. */
export const disciplines: Build = ({ root, m }) => {
  const table = group();
  const steps = group(...[m.ink, m.sky, m.white].map((material, i) => block(1.35, 0.22, 1.1, material, 0, i * 0.34 - 0.34, 0, 0.08)));
  steps.rotation.set(0.5, 0.6, 0);
  const code = group(block(1.75, 1.2, 0.18, m.ink), ...[[0.7, -0.35, 0.3], [0.95, -0.02, 0.05], [0.5, -0.45, -0.2]].map(([w, x, y], i) => block(w, 0.11, 0.06, i === 1 ? m.sky : m.white, x, y, 0.11)), ball(0.05, m.white, -0.7, 0.47, 0.09), ball(0.05, m.pale, -0.54, 0.47, 0.09));
  const coin = rod(0.72, 0.2, m.sky);
  coin.rotation.x = Math.PI / 2;
  const tick = extrude(polygon([[-0.38, 0.02], [-0.13, -0.25], [0.4, 0.34], [0.27, 0.46], [-0.13, 0.02], [-0.26, 0.14]]), 0.08, m.white, 0.02);
  tick.position.z = 0.15;
  const check = group(coin, tick);
  const reply = bubble(m.white, "We're here", "#0a0a0a", -1);
  reply.scale.setScalar(0.85);

  const parts = [["Architecture", m.ink, steps], ["Engineering", m.white, code], ["Testing", m.pale, check], ["Support", m.sky, reply]] as const;
  const quarters = parts.map(([text, material, sign], i) => {
    const middle = Math.PI / 4 + (i * Math.PI) / 2;
    const name = label(text, material === m.ink ? "#ffffff" : "#0a0a0a", 1.95);
    name.position.set(Math.cos(middle) * 2.28, Math.sin(middle) * 2.28, 0.5);
    name.rotation.z = i % 2 ? Math.PI / 4 : -Math.PI / 4;
    const quarter = group(extrude(ringPart(1.45, 3.1, middle - 0.75, middle + 0.75), 0.8, material, 0.08), name);
    table.add(quarter);
    root.add(sign);
    return { quarter, sign, x: Math.cos(middle), y: Math.sin(middle), near: 0 };
  });
  const mark = logoMark(m, 1.5);
  table.add(mark);
  table.scale.setScalar(0.92);
  root.add(table);
  return (time, p) => {
    quarters.forEach((part, i) => {
      const { quarter, sign, x, y } = part;
      const wanted = p.on * Math.max(0, 1 - Math.hypot(p.x - x * 2.2, p.y - y * 2.2) / 2.2);
      part.near += (wanted - part.near) * 0.12;
      const apart = 0.05 + 0.5 * Math.max(0, Math.cos(time * 0.7)) ** 3 + part.near * 0.55;
      quarter.position.set(x * apart, y * apart, Math.sin(time * 0.7 + i * 1.57) * 0.16 + part.near * 0.6);
      const out = 3.95 + apart * 0.25;
      sign.position.set(x * out, y * out + Math.sin(time * 1.1 + i * 1.7) * 0.13, 1.1 + part.near * 0.5);
      if (sign !== steps) sign.rotation.set(0.05, Math.sin(time * 0.6 + i) * 0.4, Math.sin(time * 0.5 + i) * 0.05);
      else sign.rotation.y = time * 0.5;
    });
    mark.rotation.y = Math.sin(time * 0.8) * 0.55 + p.x * 0.05;
    mark.position.z = 0.25;
    table.rotation.set(-0.36 - p.y * 0.03, 0.24 * Math.sin(time * 0.4) + p.x * 0.04, 0.08 * Math.sin(time * 0.3));
  };
};

/** HireTarget: people on both sides moving around one mark. */
export const people: Build = ({ root, m }) => {
  const mark = hireTargetMark(3.5);
  const paths = [0.45, -0.45].map((tilt) => {
    const path = mesh(new THREE.TorusGeometry(3.35, 0.02, 8, 140), m.pale);
    path.rotation.set(Math.PI / 2 - 0.35, tilt, 0);
    root.add(path);
    return path;
  });
  const crowd = Array.from({ length: 12 }, (_, i) => {
    const material = i % 2 ? m.white : m.ink;
    const body = mesh(new THREE.SphereGeometry(0.46, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2), material, 0, -0.5, 0);
    const person = group(ball(0.27, i % 4 === 0 ? m.orange : material, 0, 0.28, 0), body);
    root.add(person);
    return person;
  });
  root.add(mark);
  return (time, p) => {
    mark.rotation.y = Math.sin(time * 0.5) * 0.6 + p.x * 0.06;
    mark.position.y = Math.sin(time * 0.9) * 0.1;
    crowd.forEach((person, i) => {
      const angle = time * (i % 2 ? 0.3 : -0.3) + (i / 12) * Math.PI * 2;
      person.position.set(Math.cos(angle) * 3.35, Math.sin(angle) * 3.35, 0).applyEuler(paths[i % 2].rotation);
      person.position.y += 0.25 + Math.abs(Math.sin(time * 3 + i)) * 0.08;
    });
  };
};

/** Hita: the coach itself. It looks at the cursor. */
export const coach: Build = ({ root, m }: Kit) => {
  const hita = hitaBall(2.15);
  const notes = [bubble(m.ink, "Ready?", "#ffffff", -1), bubble(m.white, "Try again", "#0a0a0a", 1), bubble(m.sky, "Well said", "#0a0a0a", -1)];
  const home = [[2.35, 2.85, 1.2], [-2.6, 2.45, 0.6], [2.5, -2.5, 1.6]];
  root.add(hita, ...notes);
  return (time, p) => {
    const hop = Math.abs(Math.sin(time * 1.5));
    const squash = 1 - 0.07 * (1 - hop) ** 4;
    hita.position.y = -0.75 + hop * 0.6;
    hita.scale.set(2 - squash, squash, 2 - squash);
    hita.rotation.set(
      THREE.MathUtils.lerp(Math.sin(time * 0.6) * 0.12, -p.y * 0.12, p.on),
      THREE.MathUtils.lerp(Math.sin(time * 0.45) * 0.45, p.x * 0.13, p.on),
      Math.sin(time * 1.5) * 0.04,
    );
    notes.forEach((note, i) => {
      const at = (time * 0.22 + i / 3) % 1;
      note.position.set(home[i][0], home[i][1] + Math.sin(time + i * 2) * 0.12, home[i][2]);
      grow(note, ease(at, 0, 0.08) * (1 - ease(at, 0.82, 0.9)));
    });
  };
};

/** Hirenzo: a microphone and the voice around it. */
export const voice: Build = ({ root, m }) => {
  const yoke = mesh(new THREE.TorusGeometry(1.18, 0.085, 14, 60, Math.PI), m.steel, 0, 0.35, 0);
  yoke.rotation.z = Math.PI;
  const mic = group(mesh(new THREE.CapsuleGeometry(0.85, 1.15, 16, 40), m.ink, 0, 0.8, 0), rod(0.89, 0.16, m.steel, 0, 0.42, 0), rod(0.1, 1.5, m.steel, 0, -1.65, 0), rod(1.05, 0.2, m.ink, 0, -2.4, 0), yoke);
  [0.86, 0.86, 0.86, 0.85, 0.76, 0.5].forEach((r, i) => mic.add(mesh(new THREE.TorusGeometry(r, 0.022, 8, 60).rotateX(Math.PI / 2), m.steel, 0, 0.75 + i * 0.25, 0)));
  const bars = Array.from({ length: 44 }, (_, i) => {
    const angle = (i / 44) * Math.PI * 2;
    const bar = block(0.22, 1, 0.22, i % 11 === 0 ? m.sky : i % 2 ? m.white : m.ink, Math.cos(angle) * 3.3, -0.6, Math.sin(angle) * 3.3, 0.09);
    bar.rotation.y = -angle;
    return bar;
  });
  const circle = group(...bars);
  const all = group(mic, circle);
  all.rotation.x = 0.34;
  root.add(all);
  return (time, p) => {
    const loud = 0.55 + 0.45 * Math.sin(time * 0.9) * Math.sin(time * 0.37 + 1);
    bars.forEach((bar, i) => {
      bar.scale.y = 0.25 + loud * (Math.abs(Math.sin(i * 0.9 + time * 3.1)) * 1.2 + Math.abs(Math.sin(i * 0.37 - time * 2.2)) * 1.1);
    });
    circle.rotation.y = time * 0.16;
    mic.rotation.set(0, p.x * 0.08, Math.sin(time * 0.7) * 0.03);
  };
};

/** Process: seven steps, one ball climbing them. */
export const stairs: Build = ({ root, m }) => {
  const flight = group();
  const top = (i: number) => new THREE.Vector3((i - 3) * 1.02, -2.2 + i * 0.68, 0);
  const tops = Array.from({ length: 7 }, (_, i) => top(i));
  tops.forEach(({ x, y }, i) => {
    const height = y + 3.2;
    const dark = i !== 6 && i % 2 === 0;
    const number = label(String(i + 1), dark ? "#ffffff" : "#0a0a0a", 1.5);
    number.position.set(x, y - 0.42, 1.06);
    flight.add(block(0.98, height, 2.1, i === 6 ? m.sky : dark ? m.ink : m.white, x, y - height / 2, 0, 0.08), number);
  });
  const climber = ball(0.4, m.orange);
  flight.add(climber);
  root.add(flight);
  return (time, p) => {
    const at = (time / 0.62) % 9;
    const step = Math.min(6, Math.floor(at));
    const part = at < 6 ? at - step : 0;
    climber.position.lerpVectors(tops[step], tops[Math.min(6, step + 1)], ease(part, 0.15, 0.9));
    climber.position.y += 0.4 + Math.sin(Math.PI * THREE.MathUtils.clamp((part - 0.1) / 0.85, 0, 1)) * 0.85 + (at >= 6 ? Math.abs(Math.sin((at - 6) * Math.PI)) * 0.7 : 0);
    grow(climber, ease(at, 0, 0.3) * (1 - ease(at, 8.7, 9)));
    flight.rotation.set(0.22, -0.42 + Math.sin(time * 0.35) * 0.14 + p.x * 0.04, 0);
  };
};

/** Technology: tools in orbit around React. */
export const orbit: Build = ({ root, m }) => {
  const sun = reactAtom(1.75);
  const tile = (text: string, color: string, ink: string) => {
    const name = label(text, ink, 1.5);
    name.position.z = 0.26;
    return group(block(1.35, 1.35, 0.5, solid(color), 0, 0, 0, 0.16), name);
  };
  const tools = [nodeBlock(m, 0.92), tile("TS", "#2f74c0", "#ffffff"), database(m, m.white, 0.7), tile("NEXT", "#0a0a0a", "#ffffff"), tile("SQL", "#f4f4f4", "#0a0a0a")];
  const paths = [[2.75, 1.2, 0.25], [3.55, 1.3, -0.22]].map(([r, tilt, lean]) => {
    const path = mesh(new THREE.TorusGeometry(r, 0.022, 8, 140), m.pale);
    path.rotation.set(tilt, lean, 0);
    root.add(path);
    return { path, r };
  });
  root.add(sun, ...tools);
  return (time, p) => {
    sun.rotation.set(Math.sin(time * 0.5) * 0.25, Math.sin(time * 0.6) * 0.7, time * 0.15);
    tools.forEach((tool, i) => {
      const inner = i < 2;
      const { path, r } = paths[inner ? 0 : 1];
      const angle = time * (inner ? 0.5 : 0.32) + (inner ? i * Math.PI : (i * Math.PI * 2) / 3);
      tool.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0).applyEuler(path.rotation);
      tool.rotation.set(0.12, Math.sin(time * 0.6 + i) * 0.35 + p.x * 0.03, 0);
    });
  };
};

/** Contact: an envelope opens and a paper plane leaves. */
export const mail: Build = ({ root, m }) => {
  const flap = group(extrude(polygon([[-2.2, 0], [0, -1.65], [2.2, 0]]), 0.06, m.pale, 0.03));
  const letter = group(block(3.7, 2.4, 0.08, m.white), block(2.4, 0.16, 0.06, m.ink, -0.4, 0.75, 0.06), block(2.9, 0.1, 0.05, m.pale, -0.15, 0.4, 0.06), block(2.5, 0.1, 0.05, m.pale, -0.35, 0.15, 0.06));
  const front = extrude(polygon([[-2.2, 1.35], [-2.2, -1.45], [2.2, -1.45], [2.2, 1.35], [0, -0.2]]), 0.08, m.ink, 0.03);
  front.position.z = 0.2;
  const envelope = group(block(4.46, 2.86, 0.1, m.ink, 0, -0.05, -0.08, 0.04), front, flap, letter);
  envelope.position.set(0, -1.1, 0);

  const paper = solid("#62bff2");
  const under = solid("#2f93cf");
  paper.side = under.side = THREE.DoubleSide;
  const wing = (points: number[][], material: THREE.Material) => {
    const geometry = new THREE.BufferGeometry().setFromPoints(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
    geometry.computeVertexNormals();
    return mesh(geometry, material);
  };
  const plane = group(
    wing([[1.3, 0, 0], [-0.9, 0.25, 0.85], [-0.7, 0.1, 0.1]], paper),
    wing([[1.3, 0, 0], [-0.7, 0.1, -0.1], [-0.9, 0.25, -0.85]], paper),
    wing([[1.3, 0, 0], [-0.7, 0.1, 0.1], [-0.75, -0.4, 0]], under),
    wing([[1.3, 0, 0], [-0.75, -0.4, 0], [-0.7, 0.1, -0.1]], under),
  );
  const route = (t: number, out: THREE.Vector3) => out.set(Math.cos(t) * 3.1, 1.15 + Math.sin(t * 2) * 1.5, Math.sin(t) * 2.1);
  const trail = Array.from({ length: 16 }, (_, i) => ball(0.065 - i * 0.003, m.ink));
  const ahead = new THREE.Vector3();
  const axis = new THREE.Vector3(1, 0, 0);
  root.add(envelope, plane, ...trail);
  return (time) => {
    const open = ease(Math.sin(time * 0.7), -0.35, 0.5);
    flap.rotation.x = -open * 2.7;
    flap.position.set(0, 1.35, 0.28 - open * 0.34);
    letter.position.set(0, -0.1 + open * 1.35, 0.06);
    envelope.rotation.set(0.05, Math.sin(time * 0.4) * 0.25 - 0.2, 0.04);
    const t = time * 0.75;
    route(t, plane.position);
    route(t + 0.06, ahead);
    plane.quaternion.setFromUnitVectors(axis, ahead.sub(plane.position).normalize());
    trail.forEach((dot, i) => route(t - 0.28 - i * 0.09, dot.position));
  };
};
