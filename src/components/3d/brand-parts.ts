import * as THREE from "three";
import { box, canvasTexture, displayFont, type Materials } from "./parts";

/** Recognisable objects for the opening scene: the tools we build with and the products we built. */

const nodeSymbol =
  "M11.998,24c-0.321,0-0.641-0.084-0.922-0.247l-2.936-1.737c-0.438-0.245-0.224-0.332-0.08-0.383 c0.585-0.203,0.703-0.25,1.328-0.604c0.065-0.037,0.151-0.023,0.218,0.017l2.256,1.339c0.082,0.045,0.197,0.045,0.272,0l8.795-5.076 c0.082-0.047,0.134-0.141,0.134-0.238V6.921c0-0.099-0.053-0.192-0.137-0.242l-8.791-5.072c-0.081-0.047-0.189-0.047-0.271,0 L3.075,6.68C2.99,6.729,2.936,6.825,2.936,6.921v10.15c0,0.097,0.054,0.189,0.139,0.235l2.409,1.392 c1.307,0.654,2.108-0.116,2.108-0.89V7.787c0-0.142,0.114-0.253,0.256-0.253h1.115c0.139,0,0.255,0.112,0.255,0.253v10.021 c0,1.745-0.95,2.745-2.604,2.745c-0.508,0-0.909,0-2.026-0.551L2.28,18.675c-0.57-0.329-0.922-0.945-0.922-1.604V6.921 c0-0.659,0.353-1.275,0.922-1.603l8.795-5.082c0.557-0.315,1.296-0.315,1.848,0l8.794,5.082c0.57,0.329,0.924,0.944,0.924,1.603 v10.15c0,0.659-0.354,1.273-0.924,1.604l-8.794,5.078C12.643,23.916,12.324,24,11.998,24z M19.099,13.993 c0-1.9-1.284-2.406-3.987-2.763c-2.731-0.361-3.009-0.548-3.009-1.187c0-0.528,0.235-1.233,2.258-1.233 c1.807,0,2.473,0.389,2.747,1.607c0.024,0.115,0.129,0.199,0.247,0.199h1.141c0.071,0,0.138-0.031,0.186-0.081 c0.048-0.054,0.074-0.123,0.067-0.196c-0.177-2.098-1.571-3.076-4.388-3.076c-2.508,0-4.004,1.058-4.004,2.833 c0,1.925,1.488,2.457,3.895,2.695c2.88,0.282,3.103,0.703,3.103,1.269c0,0.983-0.789,1.402-2.642,1.402 c-2.327,0-2.839-0.584-3.011-1.742c-0.02-0.124-0.126-0.215-0.253-0.215h-1.137c-0.141,0-0.254,0.112-0.254,0.253 c0,1.482,0.806,3.248,4.655,3.248C17.501,17.007,19.099,15.91,19.099,13.993z";

const solid = (color: string, roughness = 0.35) => new THREE.MeshStandardMaterial({ color, roughness });

const decal = (texture: THREE.Texture) => new THREE.MeshBasicMaterial({ map: texture, transparent: true, toneMapped: false, depthWrite: false });

export function reactAtom(size = 1.35) {
  const group = new THREE.Group();
  const material = solid("#41c4ee", 0.3);
  const orbit = new THREE.CatmullRomCurve3(
    Array.from({ length: 48 }, (_, i) => {
      const angle = (i / 48) * Math.PI * 2;
      return new THREE.Vector3(Math.cos(angle) * size, Math.sin(angle) * size * 0.385, 0);
    }),
    true,
  );
  const tube = new THREE.TubeGeometry(orbit, 96, size * 0.066, 12, true);
  for (let i = 0; i < 3; i++) {
    const ring = new THREE.Mesh(tube, material);
    ring.rotation.z = (i * Math.PI) / 3;
    group.add(ring);
  }
  group.add(new THREE.Mesh(new THREE.SphereGeometry(size * 0.19, 32, 24), material));
  return group;
}

export function nodeBlock(m: Materials, size = 1.15) {
  const group = new THREE.Group();
  const shape = new THREE.Shape(Array.from({ length: 6 }, (_, i) => new THREE.Vector2(Math.sin((i * Math.PI) / 3) * size, Math.cos((i * Math.PI) / 3) * size)));
  const block = new THREE.ExtrudeGeometry(shape, { depth: 0.5, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 4 });
  block.translate(0, 0, -0.25);
  group.add(new THREE.Mesh(block, m.white));
  const texture = canvasTexture(512, 512, (c) => {
    c.scale(512 / 24, 512 / 24);
    c.fillStyle = "#3f8f37";
    c.fill(new Path2D(nodeSymbol));
  });
  for (const side of [1, -1]) {
    const face = new THREE.Mesh(new THREE.PlaneGeometry(size * 1.5, size * 1.5), decal(texture));
    face.position.z = side * 0.336;
    if (side < 0) face.rotation.y = Math.PI;
    group.add(face);
  }
  return group;
}

/** HireTarget mark, drawn on its original 512 x 512 sheet. */
export function hireTargetMark(height = 2.3) {
  const group = new THREE.Group();
  const purple = solid("#7b76ee");
  const stem = new THREE.Shape();
  stem.moveTo(88, 58).lineTo(173, 58).lineTo(173, 420).lineTo(73, 420).lineTo(73, 73).quadraticCurveTo(73, 58, 88, 58);
  const bridge = new THREE.Shape();
  bridge.moveTo(173, 229).bezierCurveTo(241, 256, 324, 271, 402, 213).bezierCurveTo(414, 204, 424, 211, 424, 226).lineTo(424, 292).bezierCurveTo(350, 333, 258, 354, 173, 317);
  const leg = new THREE.Shape();
  leg.moveTo(325, 263).bezierCurveTo(362, 250, 397, 230, 424, 210).lineTo(424, 420).lineTo(325, 420);
  [stem, bridge, leg].forEach((shape, i) => {
    const depth = 92 - i * 5;
    const geometry = new THREE.ExtrudeGeometry(shape, { depth, bevelSize: 4, bevelThickness: 4, bevelSegments: 3, curveSegments: 20 });
    geometry.translate(-248, -239, -depth / 2);
    group.add(new THREE.Mesh(geometry, purple));
  });
  const head = new THREE.Mesh(new THREE.SphereGeometry(72.5, 40, 28), solid("#f37046"));
  head.position.set(113.5, -113.5, 0);
  group.add(head);
  // The sheet's y axis points down.
  group.rotation.x = Math.PI;
  group.scale.setScalar(height / 367);
  const holder = new THREE.Group();
  holder.add(group);
  return holder;
}

/** Hirenzo mark: a voice waveform on a dark tile. */
export function hirenzoTile(m: Materials, size = 2) {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(box(size, size, 0.5, 0.22), solid("#1c1c1c", 0.32)));
  const heights = [1.6, 1.6, 5, 8, 6, 11, 15, 19, 13, 24, 30, 21, 26, 17, 22, 13, 9, 11, 5, 1.6, 1.6];
  const bars = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 0.07), m.glow, heights.length * 2);
  const place = new THREE.Object3D();
  heights.forEach((height, i) => {
    for (const side of [0, 1]) {
      place.position.set(((i - 10) * 2.1 * size) / 56, 0, side ? -0.27 : 0.27);
      place.scale.set((1.3 * size) / 56, (height * size) / 56, 1);
      place.updateMatrix();
      bars.setMatrixAt(i * 2 + side, place.matrix);
    }
  });
  group.add(bars);
  return group;
}

/** Hita: the smiling ball. */
export function hitaBall(radius = 1.15) {
  const group = new THREE.Group();
  group.add(new THREE.Mesh(new THREE.SphereGeometry(radius, 56, 40), new THREE.MeshPhysicalMaterial({ color: "#b5a3e6", roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.15 })));
  const face = canvasTexture(640, 560, (c) => {
    const oval = (x: number, y: number, w: number, h: number, color: string) => {
      c.fillStyle = color;
      c.beginPath();
      c.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
      c.fill();
    };
    for (const x of [212, 428]) {
      oval(x, 190, 82, 104, "#ffffff");
      oval(x + 4, 200, 47, 58, "#1c1840");
      oval(x - 12, 178, 16, 18, "#ffffff");
    }
    c.save();
    c.beginPath();
    c.moveTo(190, 356);
    c.bezierCurveTo(260, 374, 380, 374, 450, 356);
    c.bezierCurveTo(430, 500, 210, 500, 190, 356);
    c.clip();
    c.fillStyle = "#1c1840";
    c.fillRect(0, 0, 640, 560);
    oval(320, 482, 70, 44, "#f08aa8");
    c.restore();
  });
  group.add(new THREE.Mesh(new THREE.SphereGeometry(radius * 1.006, 32, 28, Math.PI / 2 - 0.68, 1.36, Math.PI / 2 - 0.58, 1.19), decal(face)));
  return group;
}

/** A small finished website in a browser window. */
export function websiteWindow(m: Materials, width = 3.9) {
  const height = (width * 820) / 1200;
  const texture = canvasTexture(1800, 1230, (c) => {
    const text = (value: string, x: number, y: number, size: number, color: string, weight = 600) => {
      c.fillStyle = color;
      c.font = `${weight} ${size}px ${displayFont()}`;
      c.fillText(value, x, y);
    };
    const pill = (x: number, y: number, w: number, h: number, r: number, color: string) => {
      c.fillStyle = color;
      c.beginPath();
      c.roundRect(x, y, w, h, r);
      c.fill();
    };
    c.scale(1.5, 1.5);
    c.fillStyle = "#ffffff";
    c.fillRect(0, 0, 1200, 820);
    c.fillStyle = "#0a0a0a";
    c.fillRect(0, 0, 1200, 84);
    ["#ffffff", "#9c9c9c", "#5f5f5f"].forEach((color, i) => pill(32 + i * 36, 32, 20, 20, 10, color));
    pill(340, 20, 520, 44, 22, "#2c2c2c");
    c.textAlign = "center";
    text("yourcompany.com", 600, 50, 23, "#ffffff", 500);
    c.textAlign = "left";
    ["We build", "websites", "like this."].forEach((line, i) => text(line, 60, 258 + i * 112, 116, "#0a0a0a"));
    pill(60, 560, 270, 78, 14, "#0a0a0a");
    text("Start a project", 96, 609, 28, "#ffffff");
    const sky = c.createLinearGradient(660, 130, 1140, 660);
    sky.addColorStop(0, "#a8dcfb");
    sky.addColorStop(1, "#3fa9ee");
    c.fillStyle = sky;
    c.beginPath();
    c.roundRect(650, 130, 490, 510, 26);
    c.fill();
    c.save();
    c.clip();
    pill(735, 330, 490, 420, 22, "#ffffff");
    pill(775, 375, 190, 24, 12, "#0a0a0a");
    pill(775, 420, 310, 16, 8, "#cfcfcf");
    [90, 140, 112, 180].forEach((h, i) => pill(775 + i * 82, 640 - h, 56, h, 8, i === 3 ? "#3fa9ee" : "#dcdcdc"));
    c.restore();
    [60, 430, 800].forEach((x) => {
      pill(x, 700, 340, 4, 2, "#0a0a0a");
      pill(x, 730, 200, 20, 10, "#3a3a3a");
      pill(x, 766, 280, 14, 7, "#d2d2d2");
    });
  });
  const group = new THREE.Group();
  group.add(new THREE.Mesh(box(width + 0.14, height + 0.14, 0.22, 0.09), m.ink));
  const face = new THREE.Mesh(new THREE.PlaneGeometry(width, height), new THREE.MeshBasicMaterial({ map: texture, toneMapped: false }));
  face.position.z = 0.116;
  group.add(face);
  return group;
}
