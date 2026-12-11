"use client";

import { useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

export type HoverListItem = {
  slug: string;
  title: string;
  tagline: string;
  meta?: string;
  accent: [string, string];
  details: ReactNode;
  picture: ReactNode;
};

/**
 * A big numbered project list. Hovering (or tapping / focusing) a row darkens
 * it, opens it taller with its details and swings its picture in from a
 * steep angle to settle at a slight lean.
 */
export function ProjectHoverList({ items }: { items: HoverListItem[] }) {
  const [active, setActive] = useState(0);
  const intent = useRef<number | undefined>(undefined);
  const headers = useRef<(HTMLButtonElement | null)[]>([]);
  const anchorFrame = useRef<number | undefined>(undefined);

  /**
   * Open row i while keeping its header fixed on screen: rows above it fold
   * away as it opens, so the page is scrolled by the same amount each frame.
   * Without this the list would slide under a still cursor and open the next row.
   */
  function open(i: number) {
    if (i === active) return;
    const el = headers.current[i];
    if (!el) return setActive(i);
    const startTop = el.getBoundingClientRect().top;
    let frames = 0; // ~0.9s at 60fps, long enough for the fold animation
    if (anchorFrame.current) cancelAnimationFrame(anchorFrame.current);
    const hold = () => {
      const drift = el.getBoundingClientRect().top - startTop;
      if (Math.abs(drift) > 0.5) window.scrollBy(0, drift);
      if (++frames < 55) anchorFrame.current = requestAnimationFrame(hold);
    };
    setActive(i);
    anchorFrame.current = requestAnimationFrame(hold);
  }

  // Pointer *movement* (not layout shifting under a still cursor) opens a row,
  // after a short intent delay so sweeping across rows doesn't flicker them.
  function hover(i: number) {
    if (i === active) return;
    window.clearTimeout(intent.current);
    intent.current = window.setTimeout(() => open(i), 140);
  }
  function cancel() {
    window.clearTimeout(intent.current);
  }

  return (
    <ol className="border-b border-line">
      {items.map((item, i) => {
        const isOpen = i === active;
        const number = String(i + 1).padStart(2, "0");
        const [a, b] = item.accent;
        const panelId = `project-panel-${item.slug}`;
        return (
          <motion.li
            key={item.slug}
            className="relative border-t border-line"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ type: "spring", stiffness: 110, damping: 20, delay: i * 0.1 }}
          >
            {/* Darkened row */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute -inset-x-3 inset-y-0 rounded-[2rem] sm:-inset-x-6"
              style={{
                background: `radial-gradient(70% 90% at 85% 40%, ${a}26, transparent 70%), radial-gradient(60% 80% at 10% 100%, ${b}1a, transparent 70%), var(--bg-elevated)`,
                boxShadow: "var(--shadow)",
              }}
              initial={false}
              animate={{ opacity: isOpen ? 1 : 0, scale: isOpen ? 1 : 0.98 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />

            <h3 className="relative m-0">
              <button
                ref={(el) => {
                  headers.current[i] = el;
                }}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => open(i)}
                onFocus={() => open(i)}
                onPointerMove={(e) => e.pointerType === "mouse" && hover(i)}
                onMouseLeave={cancel}
                className="group flex w-full items-baseline gap-4 py-7 text-left outline-none sm:gap-8 md:py-9"
              >
                <span
                  aria-hidden
                  className={`accent-serif w-10 shrink-0 text-2xl transition-opacity duration-500 sm:w-14 sm:text-3xl ${
                    isOpen ? "opacity-100" : "opacity-50"
                  }`}
                >
                  {number}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-[clamp(2rem,6vw,4.75rem)] font-semibold leading-[0.95] tracking-[-0.045em] transition-[color,transform] duration-500 ${
                      isOpen ? "text-fg" : "text-fg-subtle group-hover:translate-x-2 group-hover:text-fg-muted"
                    } group-focus-visible:underline`}
                  >
                    {item.title}
                  </span>
                  <span className="mt-2 block text-sm text-fg-muted md:text-base">{item.tagline}</span>
                </span>
                <span className="hidden shrink-0 items-center gap-3 self-center sm:flex">
                  {item.meta && <span className="font-mono text-xs text-fg-subtle">{item.meta}</span>}
                  <span
                    aria-hidden
                    className={`grid size-11 place-items-center rounded-full border border-line-strong transition-all duration-500 ${
                      isOpen ? "rotate-90 bg-fg text-bg" : "group-hover:rotate-45"
                    }`}
                  >
                    <ArrowUpRight className="size-5" />
                  </span>
                </span>
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={panelId}
                  key="panel"
                  className="relative overflow-hidden"
                  initial={{ height: 0 }}
                  animate={{ height: "auto" }}
                  exit={{ height: 0 }}
                  transition={{ type: "spring", stiffness: 140, damping: 24 }}
                >
                  <div className="grid gap-10 pb-10 sm:pl-[5.5rem] lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:pb-12">
                    <motion.div
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 12 }}
                      transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
                    >
                      {item.details}
                    </motion.div>
                    <motion.div
                      className="h-[20rem] origin-bottom-right sm:h-[24rem] lg:h-[26rem]"
                      initial={{ opacity: 0, rotate: -24, x: 120, y: 60 }}
                      animate={{ opacity: 1, rotate: -2.5, x: 0, y: 0 }}
                      exit={{ opacity: 0, rotate: 8, x: 60, y: 30 }}
                      transition={{ type: "spring", stiffness: 90, damping: 15, delay: 0.05 }}
                    >
                      {item.picture}
                    </motion.div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.li>
        );
      })}
    </ol>
  );
}
