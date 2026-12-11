"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useTheme } from "@/components/providers/theme";
import { SceneFallback } from "./scene-fallback";

// three.js is large: load the scene in its own chunk, in the browser only.
const HeroScene = dynamic(() => import("./hero-scene"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

let webglSupport: boolean | undefined;
function hasWebGL() {
  if (webglSupport === undefined) {
    try {
      const canvas = document.createElement("canvas");
      webglSupport = Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
    } catch {
      webglSupport = false;
    }
  }
  return webglSupport;
}

const reducedQuery = "(prefers-reduced-motion: reduce)";
function subscribeReduced(cb: () => void) {
  const m = window.matchMedia(reducedQuery);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

export function HeroCanvas() {
  const theme = useTheme();
  const reducedMotion = useSyncExternalStore(
    subscribeReduced,
    () => window.matchMedia(reducedQuery).matches,
    () => false,
  );
  const webgl = useSyncExternalStore(
    () => () => {},
    hasWebGL,
    () => null,
  );
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  // Stop rendering once the hero scrolls out of view.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      {webgl === false || theme === null ? (
        <SceneFallback />
      ) : webgl ? (
        <HeroScene dark={theme === "dark"} reducedMotion={reducedMotion} active={inView} />
      ) : null}
    </div>
  );
}
