"use client";

import Image from "next/image";
import { useRef } from "react";
import { groupScenes, isGroup, pageScenes, type PageScene } from "@/components/3d/pages";
import { useScene } from "@/components/3d/use-scene";

type HeroPartsProps = {
  children?: React.ReactNode;
  className?: string;
  scene?: PageScene;
  as?: "section" | "div";
  onSet?: (index: number) => void;
};

/**
 * A 3D scene behind its content. `scene` picks the idea; every page opening has its own.
 * A still picture of the same scene covers loading and devices without 3D.
 */
export function HeroParts({ children, className = "", scene = "home", as: Tag = "section", onSet }: HeroPartsProps) {
  const area = useRef<HTMLElement>(null);
  const region = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  useScene(area, async (element) => {
    let create: (surface: HTMLCanvasElement, frame: HTMLElement) => ReturnType<typeof import("@/components/3d/stage").createStage>;
    if (isGroup(scene)) {
      const [{ createPartsScene }, cast] = await Promise.all([import("@/components/3d/parts-scene"), groupScenes[scene]()]);
      create = (surface, frame) => createPartsScene(surface, element, frame, cast, onSet);
    } else {
      const [{ createStage }, build] = await Promise.all([import("@/components/3d/stage"), pageScenes[scene]()]);
      create = (surface, frame) => createStage(surface, element, frame, build);
    }
    await document.fonts.ready;
    // The visitor may have left the page while this was loading.
    return canvas.current && region.current ? create(canvas.current, region.current) : undefined;
  }, () => {
    if (area.current) area.current.dataset.ready = "true";
  });
  return (
    <Tag className={`parts-stage ${className}`} ref={area as React.RefObject<HTMLDivElement | null>}>
      <div className="parts-region" ref={region} aria-hidden="true">
        <Image src={`/images/openings/${scene}.webp`} alt="" fill sizes="(max-width: 900px) 100vw, 50vw" loading={Tag === "section" ? "eager" : "lazy"} />
      </div>
      <canvas ref={canvas} aria-hidden="true" />
      {children}
    </Tag>
  );
}
