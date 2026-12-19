import * as THREE from "three";
import { ballSets } from "@/data/home";
import { hireTargetMark, hirenzoTile, hitaBall, nodeBlock, reactAtom, websiteWindow } from "./brand-parts";
import { canvasTexture, database, displayFont, interfaceTexture, uiPiece, uiPieces, type Materials } from "./parts";

/** Spheres that stand in for an object when parts touch: x, y, z, radius. */
export type Shape = Array<[number, number, number, number]>;
export type Part = {
  object: THREE.Object3D;
  shape: Shape;
  mass: number;
  size: number;
  /** The place it returns to. */
  at: [number, number, number];
  lean?: number;
  /** Stays turned towards the visitor, for text. */
  facing?: boolean;
  /** Shows set number `index` of its words and colours. */
  change?: (index: number) => void;
  update?: (dt: number) => void;
};
/** What floats in a group scene. `sets` is how many versions a tap steps through. */
/** `walled` keeps every part inside the region, however hard it is pushed. */
export type Cast = (m: Materials) => { parts: Part[]; sets: number; walled?: boolean; release: () => void };

const round = (radius: number): Shape => [[0, 0, 0, radius]];
const square = (s: number, radius: number): Shape => [[s, s, 0, radius], [-s, s, 0, radius], [s, -s, 0, radius], [-s, -s, 0, radius], [0, 0, 0, radius]];
const wide: Shape = [...square(0.85, 0.42), [1.5, 0.8, 0, 0.42], [-1.5, 0.8, 0, 0.42], [1.5, -0.8, 0, 0.42], [-1.5, -0.8, 0, 0.42]];
const disc = (radius: number): Shape => [0, 1, 2, 3, 4, 5].map((i) => [Math.cos((i * Math.PI) / 3) * radius * 0.7, Math.sin((i * Math.PI) / 3) * radius * 0.7, 0, radius * 0.32]);

const dashboard = (m: Materials, screen: THREE.Texture) => {
  const panel = new THREE.Group();
  uiPieces.forEach((piece) => panel.add(uiPiece(screen, piece, m, 0.0032)));
  const back = new THREE.Mesh(new THREE.BoxGeometry(3.84, 2.62, 0.1), m.ink);
  back.position.z = -0.08;
  panel.add(back);
  return panel;
};

/** About: the tools we use and the products we built. */
export const productCast: Cast = (m) => {
  const screen = interfaceTexture();
  return {
    sets: 1,
    release: () => screen.dispose(),
    parts: [
      { object: dashboard(m, screen), shape: wide, mass: 1.6, size: 1, at: [0.75, -0.1, 1.1] },
      { object: websiteWindow(m), shape: wide, mass: 1.6, size: 0.95, at: [-1.3, 2.5, -0.5] },
      { object: hireTargetMark(), shape: square(0.62, 0.5), mass: 1.2, size: 0.92, at: [2.35, 2.5, 0.6] },
      { object: hitaBall(), shape: round(1.15), mass: 1.2, size: 0.92, at: [-2.6, 0.1, 1] },
      { object: reactAtom(), shape: disc(1.35), mass: 0.8, size: 0.92, at: [-1.75, -2.3, 0.9] },
      { object: hirenzoTile(m), shape: square(0.6, 0.42), mass: 1.2, size: 0.92, at: [0.75, -2.7, 0.4] },
      { object: nodeBlock(m), shape: round(1), mass: 1, size: 0.92, at: [2.75, -2.25, 0.2] },
      { object: database(m, m.ink, 0.92), shape: [[0, 0.3, 0, 0.9], [0, -0.3, 0, 0.9]], mass: 1.4, size: 0.92, at: [3.15, 0.4, -1.2], lean: 0.5 },
    ],
  };
};

/** Our work: the three product logos, large, among beads in their own colours. */
export const logoCast: Cast = (m) => {
  const beads: Array<[number, string, Part["at"]]> = [
    [0.5, "#f4f4f4", [-0.2, 3.2, 0.6]],
    [0.34, "#62bff2", [3.3, 0.35, 1.2]],
    [0.42, "#0a0a0a", [-3.2, -0.55, 0.8]],
    [0.3, "#f37046", [-0.65, -1.75, 1.4]],
    [0.46, "#62bff2", [-1.5, -2.6, 0.8]],
    [0.28, "#7b76ee", [3, -3.3, 0.6]],
    [0.32, "#b5a3e6", [-3.1, 3.2, 0.2]],
  ];
  return {
    sets: 1,
    walled: true,
    release: () => {},
    parts: [
      { object: hireTargetMark(3.5), shape: square(0.95, 0.75), mass: 2, size: 1, at: [-1.75, 0.75, 0.3] },
      { object: hitaBall(1.6), shape: round(1.6), mass: 2, size: 1, at: [1.95, 1.75, 0.2] },
      { object: hirenzoTile(m, 3), shape: square(0.85, 0.65), mass: 2, size: 1, at: [1.35, -2, 0.4] },
      ...beads.map(([radius, color, at]): Part => ({
        object: new THREE.Mesh(new THREE.SphereGeometry(radius, 32, 24), new THREE.MeshStandardMaterial({ color, roughness: 0.3 })),
        shape: round(radius), mass: 0.35, size: 1, at,
      })),
    ],
  };
};

/** A glossy ball with a word on it. Both its colour and its word can change. */
const wordBall = (radius: number, index: number) => {
  const material = new THREE.MeshPhysicalMaterial({ color: ballSets[0].colors[index], roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.2 });
  const color = new THREE.Color(ballSets[0].colors[index]);
  const texture = canvasTexture(900, 520, () => {});
  const face = new THREE.Mesh(
    new THREE.SphereGeometry(radius * 1.006, 40, 24, Math.PI / 2 - 0.95, 1.9, Math.PI / 2 - 0.55, 1.1),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false, depthWrite: false }),
  );
  const object = new THREE.Group();
  object.add(new THREE.Mesh(new THREE.SphereGeometry(radius, 56, 40), material), face);

  const change = (set: number) => {
    const { colors, words } = ballSets[set];
    color.set(colors[index]);
    const c = (texture.image as HTMLCanvasElement).getContext("2d");
    if (!c) return;
    const lines = words[index].split(" ");
    const font = (size: number) => `700 ${size}px ${displayFont()}`;
    c.clearRect(0, 0, 900, 520);
    c.font = font(100);
    const size = Math.min(lines.length > 1 ? 165 : 200, (100 * 800) / Math.max(...lines.map((line) => c.measureText(line).width)));
    c.font = font(size);
    c.textAlign = "center";
    c.textBaseline = "middle";
    // Dark words on light balls, white words on dark ones.
    c.fillStyle = 0.2126 * color.r + 0.7152 * color.g + 0.0722 * color.b > 0.22 ? "#0a0a0a" : "#ffffff";
    lines.forEach((line, i) => c.fillText(line, 450, 268 + (i - (lines.length - 1) / 2) * size * 1.02));
    texture.needsUpdate = true;
  };
  change(0);
  return { object, change, update: (dt: number) => void material.color.lerp(color, 1 - Math.exp(-9 * dt)) };
};

/** Homepage: dashboards in a cluster of word balls. A tap makes everything jump and shows the next set. */
export const ballCast: Cast = (m) => {
  const screen = interfaceTexture();
  const balls: Array<[number, Part["at"]]> = [
    [1.12, [2.55, 2.05, 0.5]],
    [1.16, [-2.75, 0.35, 0.8]],
    [1.1, [-1.9, -1.95, 0.9]],
    [1.06, [2.85, -0.2, 0.5]],
    [0.94, [0.2, -2.3, 1.1]],
    [0.96, [2.15, -2.35, 0.5]],
    [0.74, [0.65, 3.05, 0.5]],
    [0.74, [-0.7, -3.25, 0]],
  ];
  return {
    sets: ballSets.length,
    walled: true,
    release: () => screen.dispose(),
    parts: [
      { object: dashboard(m, screen), shape: wide, mass: 1.8, size: 0.9, at: [0.1, 0.1, 0.4] },
      { object: websiteWindow(m), shape: wide, mass: 1.6, size: 0.8, at: [-1.6, 2.45, -0.6] },
      ...balls.map(([radius, at], i): Part => ({ ...wordBall(radius, i), shape: round(radius), mass: radius * radius, size: 1, at, facing: true })),
    ],
  };
};
