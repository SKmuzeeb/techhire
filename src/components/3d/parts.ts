import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

/** Shared software parts: every object in both scenes is built from these. */

export const palette = { studio: "#eaeaea", black: "#050505", ink: "#0a0a0a" };

export function createRenderer(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.toneMapping = THREE.NeutralToneMapping;
  // Asking for shader errors makes the page wait for the graphics driver.
  renderer.debug.checkShaderErrors = process.env.NODE_ENV !== "production";
  return renderer;
}

/** Prepares every material in the background. Gives up waiting after a moment, because a late frame is better than an empty one. */
export const prepare = (renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera) =>
  Promise.race([renderer.compileAsync(scene, camera), new Promise((resolve) => setTimeout(resolve, 2500))]);

/** Lets the page scroll and react between two heavy steps. */
export const breathe = () => new Promise<void>((resolve) => setTimeout(resolve, 0));

export function studioLight(renderer: THREE.WebGLRenderer, scene: THREE.Scene, intensity: number) {
  const generator = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const target = generator.fromScene(room, 0.04);
  scene.environment = target.texture;
  scene.environmentIntensity = intensity;
  room.dispose();
  generator.dispose();
  return () => target.dispose();
}

export function createMaterials() {
  const solid = (color: string, roughness = 0.38) => new THREE.MeshStandardMaterial({ color, roughness });
  return {
    white: solid("#f4f4f4"),
    ink: solid("#0b0b0b", 0.42),
    blue: solid("#303030", 0.26),
    pale: solid("#9c9c9c"),
    steel: new THREE.MeshStandardMaterial({ color: "#cbcbcb", roughness: 0.28, metalness: 0.7 }),
    glow: new THREE.MeshBasicMaterial({ color: "#ffffff", toneMapped: false }),
  };
}
export type Materials = ReturnType<typeof createMaterials>;

export const box = (w: number, h: number, d: number, radius: number) => new RoundedBoxGeometry(w, h, d, 4, radius);

export function canvasTexture(width: number, height: number, draw: (context: CanvasRenderingContext2D) => void) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const context = canvas.getContext("2d");
  if (context) draw(context);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** next/font gives the family a generated name, so read it from the page. */
export function displayFont() {
  return getComputedStyle(document.documentElement).getPropertyValue("--font-manrope") || "sans-serif";
}

export function label(text: string, color: string, width: number) {
  const texture = canvasTexture(512, 160, (c) => {
    c.fillStyle = color;
    c.font = `600 92px ${displayFont()}`;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillText(text, 256, 84, 490);
  });
  return new THREE.Mesh(
    new THREE.PlaneGeometry(width, (width * 160) / 512),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false, depthWrite: false }),
  );
}

export function apiModule(text: string, m: Materials, material: THREE.Material, dark: boolean, w = 1.7, h = 1.7, d = 0.7) {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(box(w, h, d, 0.16), material));
  for (const side of [1, -1]) {
    const face = label(text, dark ? "#ffffff" : palette.ink, w * 0.86);
    face.position.z = side * (d / 2 + 0.006);
    if (side < 0) face.rotation.y = Math.PI;
    group.add(face);
  }
  for (let i = -1; i <= 1; i++) {
    for (const side of [1, -1]) {
      const pin = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.14, 0.2), m.steel);
      pin.position.set(i * w * 0.27, side * (h / 2 + 0.05), 0);
      group.add(pin);
    }
  }
  return group;
}

export function database(m: Materials, material: THREE.Material, radius = 0.95, discs = 3) {
  const group = new THREE.Group();
  const height = 0.46;
  const bevel = 0.06;
  const profile = [[0, 0], [radius - bevel, 0], [radius, bevel], [radius, height - bevel], [radius - bevel, height], [0, height]];
  const disc = new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), 48);
  const seam = new THREE.CylinderGeometry(radius - 0.12, radius - 0.12, 0.1, 40);
  for (let i = 0; i < discs; i++) {
    const layer = new THREE.Group();
    layer.position.y = (i - discs / 2) * (height + 0.08);
    layer.add(new THREE.Mesh(disc, material));
    if (i) {
      const ring = new THREE.Mesh(seam, m.glow);
      ring.position.y = -0.04;
      layer.add(ring);
    }
    group.add(layer);
  }
  return group;
}

export function serverBlade(m: Materials, w = 2.7, h = 0.5, d = 1.6) {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(box(w, h, d, 0.1), m.ink));
  const slot = new THREE.BoxGeometry(0.07, h * 0.5, 0.03);
  for (let i = 0; i < 9; i++) {
    const vent = new THREE.Mesh(slot, m.steel);
    vent.position.set(-w * 0.4 + i * 0.16, 0, d / 2);
    group.add(vent);
  }
  for (let i = 0; i < 3; i++) {
    const light = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.09, 0.04), m.glow);
    light.position.set(w * 0.2 + i * 0.22, 0, d / 2);
    group.add(light);
  }
  return group;
}

/** The sample interface, cut into real components so the screen can assemble and open. Pixels on a 1200 x 820 sheet. */
export const uiPieces = [
  { x: 0, y: 0, w: 230, h: 820 },
  { x: 250, y: 20, w: 930, h: 110 },
  { x: 250, y: 150, w: 350, h: 190 },
  { x: 620, y: 150, w: 270, h: 190 },
  { x: 910, y: 150, w: 270, h: 190 },
  { x: 250, y: 360, w: 930, h: 100 },
  { x: 250, y: 474, w: 930, h: 100 },
  { x: 250, y: 588, w: 930, h: 100 },
  { x: 250, y: 702, w: 930, h: 100 },
];

export function interfaceTexture() {
  return canvasTexture(2400, 1640, (c) => {
    const family = displayFont();
    const text = (value: string, x: number, y: number, size: number, color: string, align: CanvasTextAlign = "left") => {
      c.fillStyle = color;
      c.font = `600 ${size}px ${family}`;
      c.textAlign = align;
      c.fillText(value, x, y);
    };
    const pill = (x: number, y: number, w: number, h: number, radius: number, color: string) => {
      c.fillStyle = color;
      c.beginPath();
      c.roundRect(x, y, w, h, radius);
      c.fill();
    };
    c.scale(2, 2);
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, 1200, 820);
    c.fillStyle = "#0a0a0a";
    c.fillRect(0, 0, 230, 820);
    text("Your Shop", 28, 66, 28, "#ffffff");
    pill(16, 104, 198, 54, 10, "#ffffff");
    ["Enquiries", "Bookings", "Customers", "Photos", "Prices", "Pages"].forEach((item, i) => text(item, 34, 139 + i * 62, 21, i ? "#b7b7b7" : palette.ink));
    text("Enquiries", 280, 92, 48, palette.ink);
    pill(940, 46, 212, 58, 29, palette.ink);
    text("Add new", 1046, 83, 22, "#ffffff", "center");
    pill(250, 150, 350, 190, 0, "#dcdcdc");
    [["18", "New today", 280], ["42", "Answered", 650], ["7", "Bookings", 940]].forEach(([n, t, x]) => {
      text(String(n), Number(x), 246, 74, palette.ink);
      text(String(t), Number(x), 300, 22, "#5e5e5e");
    });
    [["10:42", "Is the 14th free for a wedding?", "New"], ["10:15", "Price of the red silk saree", "Answered"], ["09:50", "Table for six on Saturday", "Booked"], ["09:20", "Do you deliver to Guntur?", "Answered"]].forEach(([id, title, status], i) => {
      const y = 420 + i * 114;
      text(id, 280, y, 22, "#5e5e5e");
      text(title, 400, y, 25, palette.ink);
      if (!i) pill(960, y - 36, 192, 54, 27, palette.ink);
      text(status, 1056, y, 21, i ? "#5e5e5e" : "#ffffff", "center");
    });
  });
}

export function uiPiece(texture: THREE.Texture, piece: (typeof uiPieces)[number], m: Materials, scale: number) {
  const group = new THREE.Group();
  const w = piece.w * scale;
  const h = piece.h * scale;
  const plane = new THREE.PlaneGeometry(w - 0.06, h - 0.06);
  const uv = plane.attributes.uv;
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (piece.x + uv.getX(i) * piece.w) / 1200, 1 - (piece.y + (1 - uv.getY(i)) * piece.h) / 820);
  }
  const face = new THREE.Mesh(plane, new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }));
  face.position.z = 0.076;
  group.add(new THREE.Mesh(box(w, h, 0.15, 0.06), piece.x ? m.white : m.ink), face);
  group.position.set((piece.x + piece.w / 2 - 600) * scale, (410 - piece.y - piece.h / 2) * scale, 0);
  return group;
}

export function disposeScene(scene: THREE.Scene) {
  scene.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    object.geometry.dispose();
    for (const material of Array.isArray(object.material) ? object.material : [object.material]) {
      if ("map" in material) (material.map as THREE.Texture | null)?.dispose();
      material.dispose();
    }
  });
}
