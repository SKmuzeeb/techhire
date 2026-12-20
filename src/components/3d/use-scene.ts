import { useEffect, type RefObject } from "react";
import type { SceneHandle } from "./stage";

export const canRender3d = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    // Without a real GPU the scenes freeze the page for seconds, so those devices get the still pictures.
    return Boolean(document.createElement("canvas").getContext("webgl2", { failIfMajorPerformanceCaveat: true }));
  } catch {
    return false;
  }
};

/** The last scene started on each area. A new one waits for it, because both would draw on the same canvas. */
const starting = new WeakMap<HTMLElement, Promise<unknown>>();

/** Creates a scene when its area comes near, runs it only while visible, and frees the GPU on leave. */
export function useScene<T extends SceneHandle>(
  area: RefObject<HTMLElement | null>,
  create: (area: HTMLElement) => Promise<T | undefined>,
  ready?: (scene: T) => void,
  { margin = "120% 0px", failed }: { margin?: string; failed?: () => void } = {},
) {
  useEffect(() => {
    const element = area.current;
    if (!element || !canRender3d()) return;
    let scene: T | undefined;
    let requested = false;
    let disposed = false;
    let visible = false;
    const sync = () => (visible && !document.hidden ? scene?.start() : scene?.stop());

    const near = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || requested) return;
      requested = true;
      near.disconnect();
      const before = starting.get(element) ?? Promise.resolve();
      const started = before.then(() => (disposed ? undefined : create(element))).then((created) => {
        if (!created) return;
        if (disposed) return created.dispose();
        scene = created;
        ready?.(created);
        sync();
      }).catch((error: unknown) => {
        console.warn("3D scene unavailable, showing the static version.", error);
        if (!disposed) failed?.();
      });
      starting.set(element, started);
    }, { rootMargin: margin });
    const onScreen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    near.observe(element);
    onScreen.observe(element);
    document.addEventListener("visibilitychange", sync);
    return () => {
      disposed = true;
      near.disconnect();
      onScreen.disconnect();
      document.removeEventListener("visibilitychange", sync);
      scene?.dispose();
    };
    // The callbacks are module-level or stable for the life of the component.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
