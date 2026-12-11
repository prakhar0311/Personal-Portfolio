import { skillGroups } from "@/data/skills";

const items = Array.from(new Set(skillGroups.flatMap((g) => g.skills)));
const half = Math.ceil(items.length / 2);
const rows = [items.slice(0, half), items.slice(half)];

/** Two counter-scrolling bands of technologies, used as a section transition. */
export function Marquee() {
  return (
    <div aria-hidden className="marquee-mask relative overflow-hidden py-10 select-none">
      {rows.map((row, ri) => (
        <div key={ri} className={`flex w-max ${ri === 0 ? "animate-marquee" : "animate-marquee-reverse mt-4"}`}>
          {[...row, ...row].map((item, i) => (
            <span
              key={`${item}-${i}`}
              className={`flex shrink-0 items-center gap-6 pr-6 text-[clamp(1.75rem,4vw,3.25rem)] tracking-[-0.03em] ${
                ri === 0 ? "font-semibold text-fg/80" : "accent-serif"
              }`}
            >
              {item}
              <span className="size-2 rounded-full bg-gradient-to-br from-purple to-cyan" />
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
