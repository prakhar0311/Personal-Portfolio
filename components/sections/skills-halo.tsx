"use client";

import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  type PanInfo,
} from "motion/react";
import {
  ChevronLeft,
  ChevronRight,
  Code2,
  Database,
  LayoutTemplate,
  Server,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import type { SkillGroupIcon, skillGroups as SkillGroups } from "@/data/skills";

const icons: Record<SkillGroupIcon, LucideIcon> = {
  code: Code2,
  layout: LayoutTemplate,
  server: Server,
  smartphone: Smartphone,
  database: Database,
  wrench: Wrench,
};

const accents: [string, string][] = [
  ["#7c3aed", "#22d3ee"],
  ["#6366f1", "#a78bfa"],
  ["#0891b2", "#6366f1"],
  ["#7c3aed", "#f472b6"],
  ["#0e7490", "#22d3ee"],
  ["#4f46e5", "#22d3ee"],
];

/** Each group appears this many times around the wheel so the rim is always full. */
const REPEAT = 3;
/** Idle drift, in degrees per second. */
const DRIFT = -2.4;
const APEX = 28;

type Groups = typeof SkillGroups;

/**
 * Skill cards riding the rim of a huge wheel whose hub sits below the frame,
 * a shallow arch over the focused group's name. It drifts on its own, turns
 * under your finger when dragged, and a click brings a card to the top.
 */
export function SkillsHalo({ groups }: { groups: Groups }) {
  const count = groups.length * REPEAT;
  const step = 360 / count;

  const stageRef = useRef<HTMLDivElement>(null);
  const inView = useInView(stageRef, { margin: "0px 0px -10% 0px" });
  const entered = useInView(stageRef, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();

  const [width, setWidth] = useState(1100);
  const R = Math.round(Math.min(680, Math.max(400, width * 0.58)));
  const card = Math.round(Math.min(172, Math.max(118, R * 0.25)));

  const rot = useMotionValue(0);
  const velocity = useRef(0); // deg/s carried over from a flick
  const dragging = useRef(false);
  const hovering = useRef(false);
  const settling = useRef(false);
  const [focus, setFocus] = useState(0);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setWidth(e.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Which card is nearest the apex decides the group named in the middle.
  useMotionValueEvent(rot, "change", (v) => {
    const idx = (((Math.round(-v / step) % count) + count) % count) % groups.length;
    setFocus((f) => (f === idx ? f : idx));
  });

  useAnimationFrame((_, delta) => {
    if (!inView || dragging.current || settling.current) return;
    const dt = Math.min(delta, 64) / 1000;
    // A flick keeps spinning and eases back into the idle drift.
    const target = reduce ? 0 : hovering.current ? DRIFT * 0.25 : DRIFT;
    velocity.current += (target - velocity.current) * Math.min(1, dt * 1.6);
    if (Math.abs(velocity.current) > 0.001) rot.set(rot.get() + velocity.current * dt);
  });

  const lastX = useRef(0);
  function onPanStart() {
    dragging.current = true;
    lastX.current = 0;
  }
  function onPan(_: PointerEvent, info: PanInfo) {
    const dx = info.offset.x - lastX.current;
    lastX.current = info.offset.x;
    rot.set(rot.get() + (dx / R) * (180 / Math.PI));
  }
  function onPanEnd(_: PointerEvent, info: PanInfo) {
    dragging.current = false;
    velocity.current = Math.max(-120, Math.min(120, (info.velocity.x / R) * (180 / Math.PI)));
  }

  /** Turn the wheel so card i (or the nearest copy of group g) sits at the apex. */
  function bringToTop(target: number) {
    settling.current = true;
    velocity.current = 0;
    animate(rot, target, {
      type: "spring",
      stiffness: 90,
      damping: 20,
      onComplete: () => {
        settling.current = false;
      },
    });
  }
  function focusCard(i: number) {
    const current = rot.get();
    const raw = -i * step;
    // Shortest way round.
    const turns = Math.round((current - raw) / 360);
    bringToTop(raw + turns * 360);
  }
  function shift(dir: 1 | -1) {
    const nearest = Math.round(-rot.get() / step);
    bringToTop(-(nearest + dir) * step);
  }

  const current = groups[focus];
  const [a, b] = accents[focus % accents.length];
  const hubTop = APEX + card / 2 + R;

  return (
    <div
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          shift(1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          shift(-1);
        }
      }}
      onPointerEnter={() => (hovering.current = true)}
      onPointerLeave={() => (hovering.current = false)}
    >
      <motion.div
        ref={stageRef}
        role="group"
        aria-roledescription="carousel"
        aria-label="Skill groups"
        onPanStart={onPanStart}
        onPan={onPan}
        onPanEnd={onPanEnd}
        className="relative h-[34rem] cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing sm:h-[36rem] [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent),linear-gradient(180deg,#000_70%,transparent)] [mask-composite:intersect]"
      >
        {/* Faint wheel rim */}
        <div
          aria-hidden
          className="pointer-events-none absolute left-1/2 -translate-x-1/2 rounded-full border border-dashed border-line-strong"
          style={{ top: APEX + card / 2, width: R * 2, height: R * 2 }}
        />

        {/* Hub, far below the frame; a single rotation turns every card */}
        <motion.div
          className="absolute left-1/2 size-0"
          style={{ top: hubTop, rotate: rot }}
          initial={false}
          animate={entered ? { opacity: 1, y: 0 } : { opacity: 0, y: 140 }}
          transition={{ type: "spring", stiffness: 60, damping: 18 }}
        >
          {Array.from({ length: count }, (_, i) => {
            const g = groups[i % groups.length];
            const gi = i % groups.length;
            const Icon = icons[g.icon];
            const [c1, c2] = accents[gi % accents.length];
            return (
              <div key={i} className="absolute left-0 top-0 size-0" style={{ transform: `rotate(${i * step}deg)` }}>
                <motion.button
                  type="button"
                  onClick={() => focusCard(i)}
                  tabIndex={-1}
                  aria-label={`Show ${g.title}`}
                  className="absolute overflow-hidden rounded-[1.4rem] border border-line-strong bg-bg-elevated text-left shadow-[var(--shadow)]"
                  style={{ width: card, height: card, left: -card / 2, top: -R - card / 2 }}
                  whileHover={{ scale: 1.06, y: -8 }}
                  transition={{ type: "spring", stiffness: 260, damping: 20 }}
                >
                  <span
                    aria-hidden
                    className="absolute inset-0"
                    style={{
                      background: `radial-gradient(110% 80% at 25% 20%, ${c1}70, transparent 65%), radial-gradient(90% 80% at 85% 95%, ${c2}55, transparent 65%)`,
                    }}
                  />
                  <span aria-hidden className="grid-bg absolute inset-0 opacity-50" />
                  <span className="relative flex h-full flex-col justify-between p-3.5">
                    <span className="flex justify-between font-mono text-[10px] text-fg-subtle">
                      <span>{String(gi + 1).padStart(2, "0")}</span>
                      <span>{g.skills.length}</span>
                    </span>
                    <span
                      className="mx-auto grid size-[42%] place-items-center rounded-full shadow-[inset_0_2px_10px_rgba(255,255,255,0.45)]"
                      style={{ background: `radial-gradient(circle at 30% 28%, #ffffffcc, ${c1} 45%, ${c2} 100%)` }}
                    >
                      <Icon className="size-[45%] text-white drop-shadow" aria-hidden />
                    </span>
                    <span className="truncate text-[13px] font-semibold leading-tight tracking-tight">{g.title}</span>
                  </span>
                </motion.button>
              </div>
            );
          })}
        </motion.div>

        {/* Headline under the arch */}
        <div
          className="pointer-events-none absolute inset-x-0 z-10 mx-auto max-w-md px-6 text-center"
          style={{ top: APEX + card + Math.round(R * 0.06) + 34 }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={current.title}
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
            >
              <p className="eyebrow justify-center text-[10px]">Skill set {String(focus + 1).padStart(2, "0")}</p>
              <p className="mt-3 font-serif text-[clamp(2rem,4.5vw,3.25rem)] italic leading-[1.02] tracking-[-0.02em]">
                <span
                  className="bg-clip-text text-transparent"
                  style={{ backgroundImage: `linear-gradient(100deg, var(--fg) 30%, ${a}, ${b})` }}
                >
                  {current.title}
                </span>
              </p>
              <p className="mt-2 text-sm text-fg-muted">{current.blurb}</p>
              <ul className="mt-5 flex flex-wrap justify-center gap-1.5" aria-label={`${current.title} skills`}>
                {current.skills.map((s, si) => (
                  <motion.li
                    key={s}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.06 + si * 0.035 }}
                    className="rounded-full border border-line bg-bg-elevated/70 px-3 py-1 text-[13px] text-fg-muted backdrop-blur"
                  >
                    {s}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      <div className="mt-2 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => shift(-1)}
          aria-label="Previous skill group"
          className="glass grid size-10 place-items-center rounded-full transition-transform hover:-translate-x-0.5"
        >
          <ChevronLeft className="size-4" aria-hidden />
        </button>
        <span className="font-mono text-xs text-fg-subtle">Drag the wheel</span>
        <button
          type="button"
          onClick={() => shift(1)}
          aria-label="Next skill group"
          className="glass grid size-10 place-items-center rounded-full transition-transform hover:translate-x-0.5"
        >
          <ChevronRight className="size-4" aria-hidden />
        </button>
      </div>
    </div>
  );
}
