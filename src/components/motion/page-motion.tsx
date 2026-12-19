"use client";

import { useEffect } from "react";

const clamp = (value: number) => Math.min(1, Math.max(0, value));

/**
 * Drives every scroll and cursor effect on the page from one loop.
 * [data-reveal]   gets .wait while below the screen and .in once it arrives
 * [data-progress] gets --p, 0 to 1: "enter" = until its top nears the header, "through" = while it crosses the screen
 * [data-speed]    gets --v, the smoothed scroll speed from -1 to 1
 * [data-tilt]     gets --rx and --ry from the cursor
 * Nothing is hidden unless this has run, so the page reads normally without JavaScript.
 */
export function PageMotion() {
  useEffect(() => {
    const all = <T extends HTMLElement>(selector: string) => Array.from(document.querySelectorAll<T>(selector));
    const reveals = all("[data-reveal]");
    const live = all("[data-live]");
    const playing = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) (target as HTMLElement).classList.toggle("play", isIntersecting);
    });

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    live.forEach((element) => playing.observe(element));
    const arriving = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.classList.add("in");
        arriving.unobserve(target);
      }
    }, { rootMargin: "0px 0px -12% 0px" });
    for (const element of reveals) {
      if (element.getBoundingClientRect().top < window.innerHeight * 0.9) continue;
      element.classList.add("wait");
      arriving.observe(element);
    }

    const tracked = all("[data-progress]");
    const fast = all("[data-speed]");
    let frame = 0;
    let last = window.scrollY;
    let speed = 0;
    const update = () => {
      const height = window.innerHeight;
      for (const element of tracked) {
        const rect = element.getBoundingClientRect();
        if (rect.bottom < -height || rect.top > height * 2) continue;
        const value = element.dataset.progress === "through"
          ? (height * 0.85 - rect.top) / (rect.height + height * 0.25)
          : (height - rect.top) / (height * 0.86);
        element.style.setProperty("--p", clamp(value).toFixed(4));
      }
      const moved = window.scrollY - last;
      last = window.scrollY;
      speed += (Math.max(-1, Math.min(1, moved / 70)) - speed) * 0.14;
      if (Math.abs(speed) < 0.002) speed = 0;
      for (const element of fast) element.style.setProperty("--v", speed.toFixed(3));
      frame = moved || speed ? requestAnimationFrame(update) : 0;
    };
    const wake = () => {
      frame ||= requestAnimationFrame(update);
    };
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const card = (event.target as Element).closest?.<HTMLElement>("[data-tilt]");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--ry", `${(((event.clientX - rect.left) / rect.width) * 2 - 1) * 5}deg`);
      card.style.setProperty("--rx", `${(1 - ((event.clientY - rect.top) / rect.height) * 2) * 4}deg`);
    };
    const onOut = (event: PointerEvent) => {
      const card = (event.target as Element).closest?.<HTMLElement>("[data-tilt]");
      if (!card || card.contains(event.relatedTarget as Node)) return;
      card.style.removeProperty("--rx");
      card.style.removeProperty("--ry");
    };
    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerout", onOut);

    return () => {
      arriving.disconnect();
      playing.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
    };
  }, []);
  return null;
}
