import { useEffect, type RefObject } from "react";
import type { SceneHandle } from "./stage";

export const canRender3d = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return Boolean(document.createElement("canvas").getContext("webgl2"));
  } catch {
    return false;
  }
};

/** Creates a scene when its area comes near, runs it only while visible, and frees the GPU on leave. */
export function useScene<T extends SceneHandle>(
  area: RefObject<HTMLElement | null>,
  create: (area: HTMLElement) => Promise<T | undefined>,
  ready?: (scene: T) => void,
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
      create(element).then((created) => {
        if (!created) return;
        if (disposed) return created.dispose();
        scene = created;
        ready?.(created);
        sync();
      }).catch((error: unknown) => console.warn("3D scene unavailable, showing the static version.", error));
    }, { rootMargin: "120% 0px" });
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
