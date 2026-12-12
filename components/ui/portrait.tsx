"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { Braces, GraduationCap, Mountain, Smartphone, Sparkles, Star, type LucideIcon } from "lucide-react";
import { site } from "@/data/site";

const photos = site.photos;
const n = photos.length;

/** Little sticker shapes scattered around the collage, kept clear of the centre. */
const stickers: { Icon: LucideIcon; className: string; rotate: number; tone: string }[] = [
  { Icon: GraduationCap, className: "left-[7%] top-[30%]", rotate: -12, tone: "from-purple to-[#a78bfa]" },
  { Icon: Smartphone, className: "right-[8%] top-[24%]", rotate: 10, tone: "from-[#6366f1] to-cyan" },
  { Icon: Braces, className: "left-[9%] top-[58%]", rotate: 8, tone: "from-cyan to-[#22d3ee]" },
  { Icon: Sparkles, className: "right-[9%] top-[52%]", rotate: -8, tone: "from-[#f472b6] to-purple" },
  { Icon: Mountain, className: "right-[13%] bottom-[16%]", rotate: 6, tone: "from-[#f59e0b] to-[#ef4444]" },
];

/**
 * A sticker collage for the About section: a cut-out of Prakhar stands on a
 * soft gradient board with a few stickers around him. Each click (or
 * Enter/Space) swaps to the next pose with a quick crossfade, and the custom
 * cursor reads "Click me". It zooms out gently as you scroll
 * (ScrollReveal: [data-portrait-zoom]).
 */
export function Portrait() {
  const [first, last] = site.name.split(" ");
  const [active, setActive] = useState(0);
  const current = photos[active];

  return (
    <figure className="relative h-[32rem] sm:h-[38rem] lg:h-full">
      <div data-portrait-zoom className="absolute inset-0 origin-[50%_40%]">
        <button
          type="button"
          onClick={() => setActive((a) => (a + 1) % n)}
          data-cursor-label="Click me"
          aria-label={`Show next photo (${active + 1} of ${n})`}
          className="absolute inset-0 cursor-pointer overflow-hidden rounded-[2.25rem] border border-line-strong bg-bg-elevated text-left shadow-[var(--shadow)] outline-none focus-visible:ring-2 focus-visible:ring-purple focus-visible:ring-offset-4 focus-visible:ring-offset-bg"
        >
          {/* Collage board */}
          <span
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(70%_55%_at_15%_10%,rgba(124,58,237,0.38),transparent_70%),radial-gradient(65%_55%_at_90%_95%,rgba(6,182,212,0.32),transparent_70%)]"
          />
          <span aria-hidden className="grid-bg absolute inset-0 opacity-60" />
          <span
            aria-hidden
            className="absolute left-1/2 top-[54%] size-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-fg/15"
          />
          <span
            aria-hidden
            className="absolute left-1/2 top-[58%] size-[56%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.35),transparent_68%)] blur-xl"
          />
          <svg aria-hidden viewBox="0 0 120 24" className="absolute left-[8%] top-[18%] w-[22%] text-cyan/70">
            <path
              d="M2 12 Q 12 2 22 12 T 42 12 T 62 12 T 82 12 T 102 12 T 118 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>
          <Star aria-hidden className="absolute right-[22%] top-[15%] size-5 fill-[#facc15] text-[#facc15] opacity-80" />
          <Star aria-hidden className="absolute bottom-[22%] left-[22%] size-3.5 fill-cyan text-cyan opacity-70" />

          {stickers.map(({ Icon, className, rotate, tone }, i) => (
            <span
              key={i}
              aria-hidden
              className={`animate-float-soft absolute z-10 grid size-11 place-items-center rounded-2xl border-[3px] border-white bg-gradient-to-br shadow-[0_8px_20px_-6px_rgba(0,0,0,0.45)] sm:size-12 ${tone} ${className}`}
              style={{ rotate: `${rotate}deg`, animationDelay: `${i * -1.3}s` }}
            >
              <Icon className="size-5 text-white" />
            </span>
          ))}

          {/* The cut-outs: all stacked in the same spot, crossfading on click */}
          <span className="absolute inset-x-[10%] bottom-[3%] top-[17%] z-20">
            {photos.map((p, i) => {
              const on = i === active;
              return (
                <motion.span
                  key={p.src}
                  className="absolute inset-0"
                  initial={false}
                  animate={{ opacity: on ? 1 : 0, scale: on ? 1 : 0.97, y: on ? 0 : 6 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                  aria-hidden={!on}
                >
                  <Image
                    src={p.src}
                    alt={on ? p.alt : ""}
                    fill
                    priority={i === 0}
                    quality={90}
                    sizes="(min-width: 1024px) 30vw, 70vw"
                    className="object-contain object-bottom drop-shadow-[0_14px_24px_rgba(0,0,0,0.4)]"
                    draggable={false}
                  />
                </motion.span>
              );
            })}
          </span>

          {/* Name card, top left */}
          <span className="glass absolute left-4 top-4 z-30 rounded-2xl px-4 py-3">
            <span className="block font-semibold tracking-tight">
              {first} <span className="accent-serif">{last}</span>
            </span>
            <span className="mt-0.5 block text-xs text-fg-muted">{site.role}</span>
          </span>

          {/* Counter + dots, top right */}
          <span className="glass absolute right-4 top-4 z-30 flex flex-col items-end gap-1.5 rounded-2xl px-3 py-2.5">
            <span className="font-mono text-[11px] text-fg">
              {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
            </span>
            <span className="flex gap-1" aria-hidden>
              {photos.map((p, i) => (
                <span
                  key={p.src}
                  className={`h-1 rounded-full transition-all duration-300 ${i === active ? "w-4 bg-fg" : "w-1.5 bg-fg/30"}`}
                />
              ))}
            </span>
          </span>

          {/* Caption sticker, bottom left */}
          <span
            className="absolute bottom-5 left-5 z-30 rounded-xl border-[3px] border-white bg-[#111827] px-3 py-1.5 text-xs font-medium text-white shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5)]"
            style={{ rotate: "-4deg" }}
            aria-live="polite"
          >
            {current.caption}
          </span>

          {/* Hint, bottom right */}
          <span className="absolute bottom-5 right-5 z-30 rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-[#111827] shadow-[0_6px_16px_-6px_rgba(0,0,0,0.45)]">
            <span className="hidden [@media(hover:hover)]:inline">Click me</span>
            <span className="[@media(hover:hover)]:hidden">Tap me</span>
          </span>
        </button>
      </div>
    </figure>
  );
}
