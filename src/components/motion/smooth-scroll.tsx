"use client";

import Lenis from "lenis";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useRef } from "react";

const calm = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

let glide: Lenis | undefined;
/** Ends any scroll movement still in progress. */
const halt = () => {
  glide?.stop();
  glide?.start();
};

/** Weighted wheel scrolling on top of the native scroll position, so keyboard, touch and find-in-page still work. */
export function SmoothScroll() {
  useEffect(() => {
    if (calm()) return;
    const lenis = new Lenis({ autoRaf: true, lerp: 0.095, anchors: true });
    glide = lenis;
    window.addEventListener("popstate", halt);
    // The page grows when another page opens or the 3D loads. Without this the scroller keeps the old, shorter end.
    const measure = new ResizeObserver(() => lenis.resize());
    measure.observe(document.body);
    return () => {
      measure.disconnect();
      window.removeEventListener("popstate", halt);
      glide = undefined;
      lenis.destroy();
    };
  }, []);
  return null;
}

/** Three layers sweep across while the next page loads, then leave. Never blocks: it gives up after two seconds. */
function Wipe() {
  const pathname = usePathname();
  const router = useRouter();
  const ref = useRef<HTMLDivElement>(null);
  const failsafe = useRef<number | undefined>(undefined);

  useEffect(() => {
    const element = ref.current;
    if (element?.dataset.phase !== "cover") return;
    window.clearTimeout(failsafe.current);
    halt();
    window.scrollTo({ top: 0, behavior: "instant" });
    const timer = window.setTimeout(() => {
      element.dataset.phase = "leave";
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    let pending: number | undefined;
    const onClick = (event: MouseEvent) => {
      const element = ref.current;
      if (!element || event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || calm()) return;
      const link = (event.target as Element).closest?.("a");
      if (!link || link.target || link.hasAttribute("download") || link.origin !== location.origin) return;
      if (link.pathname === location.pathname || link.hash) return;
      event.preventDefault();
      // The logo only plays on a full load, so later pages need not wait for it.
      document.documentElement.style.setProperty("--intro", "0s");
      const href = link.pathname + link.search;
      router.prefetch(href);
      element.dataset.phase = "cover";
      halt();
      pending = window.setTimeout(() => router.push(href), 330);
      failsafe.current = window.setTimeout(() => {
        element.dataset.phase = "leave";
      }, 2300);
    };
    // Capture phase: runs before the framework's own link handler.
    document.addEventListener("click", onClick, true);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.clearTimeout(pending);
    };
  }, [router]);

  return <div className="wipe" ref={ref} aria-hidden="true"><i /><i /><i /></div>;
}

export function RouteWipe() {
  return <Suspense fallback={null}><Wipe /></Suspense>;
}
