import Image from "next/image";

export type LayerId = "infra" | "data" | "verify" | "services" | "interface";

/** One layer of the drawn product, used when the 3D flight cannot run. */
export function LayerImage({ id, sizes }: { id: LayerId; sizes: string }) {
  return <Image src={`/images/layers/${id}.webp`} alt="" width={1400} height={1100} sizes={sizes} />;
}
