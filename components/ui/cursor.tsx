"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const query = "(pointer: fine) and (prefers-reduced-motion: no-preference)";
function subscribe(cb: () => void) {
  const m = window.matchMedia(query);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
}

/**
 * A soft follower ring for mouse users. It grows over links and buttons,
 * and shows a label over project previews and the playable 3D shapes.
 * Purely decorative: the native cursor stays visible. Off for touch and reduced motion.
 */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);
  const enabled = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );

  useEffect(() => {
    if (!enabled) return;
    const el = ring.current;
    const text = label.current;
    if (!el || !text) return;

    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let mode = "";
    let raf = 0;

    function setMode(next: string, caption = "") {
      if (next === mode && text!.textContent === caption) return;
      mode = next;
      el!.dataset.mode = next;
      text!.textContent = caption;
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      el!.style.opacity = "1";

      const t = e.target as Element | null;
      const labelled = t?.closest<HTMLElement>("[data-cursor-label]");
      if (document.documentElement.dataset.cursor === "play") setMode("label", "Click");
      else if (labelled) setMode("label", labelled.dataset.cursorLabel ?? "");
      else if (t?.closest("a, button, [role='button'], input, textarea")) setMode("link");
      else setMode("");
    }

    function onLeave() {
      el!.style.opacity = "0";
    }

    function tick() {
      pos.x += (target.x - pos.x) * 0.2;
      pos.y += (target.y - pos.y) * 0.2;
      el!.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      raf = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={ring}
      aria-hidden
      data-mode=""
      className="group/cursor pointer-events-none fixed left-0 top-0 z-[70] opacity-0 transition-opacity duration-300"
    >
      <div className="grid size-8 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-fg/40 transition-[width,height,background-color,border-color] duration-300 ease-out group-data-[mode=link]/cursor:size-14 group-data-[mode=link]/cursor:border-purple/60 group-data-[mode=link]/cursor:bg-purple/10 group-data-[mode=label]/cursor:size-20 group-data-[mode=label]/cursor:border-transparent group-data-[mode=label]/cursor:bg-[linear-gradient(135deg,#7c3aed,#06b6d4)]">
        <span
          ref={label}
          className="text-[11px] font-medium tracking-wide text-white opacity-0 transition-opacity duration-200 group-data-[mode=label]/cursor:opacity-100"
        />
      </div>
    </div>
  );
}
