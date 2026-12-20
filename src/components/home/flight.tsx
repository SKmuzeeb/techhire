"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { FlightHandle } from "@/components/3d/flight-scene";
import { canRender3d, useScene } from "@/components/3d/use-scene";
import { flight } from "@/data/home";
import { LayerImage } from "./stack";

/** A scroll-driven camera flight through one product. Falls back to an illustrated list. */
export function Flight() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const captions = useRef<HTMLOListElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const frame = requestAnimationFrame(() => setLive(canRender3d()));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Hide the header while the flight fills the screen, and bring it back on the way out or on leaving the page.
  useEffect(() => {
    if (!live) return;
    const page = document.documentElement;
    const read = () => {
      const rect = section.current?.getBoundingClientRect();
      const filling = rect && rect.height > 0 && rect.top < window.innerHeight * 0.25 && rect.bottom > window.innerHeight * 0.8;
      if (filling) page.dataset.immersive = "true";
      else delete page.dataset.immersive;
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    window.addEventListener("resize", read);
    return () => {
      window.removeEventListener("scroll", read);
      window.removeEventListener("resize", read);
      delete page.dataset.immersive;
    };
  }, [live]);

  useEffect(() => {
    const picture = stage.current;
    return () => {
      delete picture?.dataset.ready;
    };
  }, []);

  useScene<FlightHandle>(section, async () => {
    const { createFlightScene } = await import("@/components/3d/flight-scene");
    await document.fonts.ready;
    if (!canvas.current || !stage.current) return undefined;
    return createFlightScene(canvas.current, stage.current, (stretches, dark) => {
      stage.current?.style.setProperty("--dark", dark.toFixed(3));
      Array.from(captions.current?.children ?? []).forEach((item, i) => {
        (item as HTMLElement).style.setProperty("--t", stretches[i].toFixed(4));
      });
    });
  }, (scene) => {
    const read = () => {
      const element = section.current;
      if (!element?.isConnected) return window.removeEventListener("scroll", read);
      const rect = element.getBoundingClientRect();
      scene.setProgress(Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight))));
    };
    read();
    window.addEventListener("scroll", read, { passive: true });
    if (stage.current) stage.current.dataset.ready = "true";
  }, { margin: "500% 0px", failed: () => setLive(false) });

  return (
    <section className="flight" data-live3d={live} ref={section} aria-labelledby="flight-title">
      <h2 id="flight-title" className={live ? "sr" : "container"}>Inside a website we build.</h2>
      <div className="flight-stage" ref={stage}>
        <canvas ref={canvas} aria-hidden="true" />
        {live && <Image className="flight-still" src="/images/openings/flight.webp" alt="" fill sizes="100vw" loading="eager" />}
        <ol ref={captions} className={live ? "" : "container"}>
          {flight.map((item) => (
            <li key={item.title}>
              {!live && <LayerImage id={item.layer} sizes="220px" />}
              <h3>{item.title.split(" ").map((word, i) => <span key={i} style={{ "--w": i } as React.CSSProperties}>{word} </span>)}</h3>
              <p>{item.copy}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
