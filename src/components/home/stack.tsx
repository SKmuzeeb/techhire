import Image from "next/image";

/**
 * The layered product model. Every layer is rendered with the same orthographic camera,
 * so moving one straight up or down on the page is geometrically correct.
 * `closed` and `open` are vertical offsets in percent of the image height.
 */
export const stackLayers = [
  { id: "infra", name: "Infrastructure", note: "Where it runs, and how it is released and watched.", closed: 0, open: 0 },
  { id: "data", name: "Data", note: "Records modelled around how your business works.", closed: 14.5, open: 31 },
  { id: "verify", name: "Verification", note: "Every change tested and reviewed.", closed: 32.5, open: 56 },
  { id: "services", name: "Services", note: "Your rules, logins and integrations.", closed: 35, open: 80 },
  { id: "interface", name: "Interface", note: "What your customers and your team actually use.", closed: 44.5, open: 107 },
] as const;

export type LayerId = (typeof stackLayers)[number]["id"];

/** Outline of a slab (12 x 8.5 units, rounded corners) projected with the render camera. */
export const slabOutline = (() => {
  const [w, d, r, az, el, scale] = [12, 8.5, 0.6, 0.62, 0.6, 1400 / 15.6];
  const corners: Array<[number, number, number]> = [
    [w / 2 - r, d / 2 - r, 0],
    [-w / 2 + r, d / 2 - r, 1],
    [-w / 2 + r, -d / 2 + r, 2],
    [w / 2 - r, -d / 2 + r, 3],
  ];
  const points = corners.flatMap(([cx, cz, quarter]) =>
    Array.from({ length: 9 }, (_, i) => {
      const angle = ((quarter + i / 8) * Math.PI) / 2;
      const x = cx + r * Math.cos(angle);
      const z = cz + r * Math.sin(angle);
      const px = 700 + (x * Math.cos(az) - z * Math.sin(az)) * scale;
      const py = 550 + (x * Math.sin(az) + z * Math.cos(az)) * Math.sin(el) * scale;
      return `${px.toFixed(1)} ${py.toFixed(1)}`;
    }),
  );
  return `M${points.join("L")}Z`;
})();

export function LayerImage({ id, sizes, eager }: { id: LayerId; sizes: string; eager?: boolean }) {
  return (
    <Image
      src={`/images/layers/${id}.webp`}
      alt=""
      width={1400}
      height={1100}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      fetchPriority={eager && id === "interface" ? "high" : "auto"}
    />
  );
}
