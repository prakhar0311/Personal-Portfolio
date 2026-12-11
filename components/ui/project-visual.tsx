import Image from "next/image";
import type { ReactNode } from "react";
import { Bell, Compass, Heart, Home, Moon, Sparkles, Star, Sun, Users } from "lucide-react";
import type { Project } from "@/data/projects";

/**
 * Project previews. GradHire uses real App Store screenshots and
 * Walk into The Wild uses a real screenshot; AstroSphere is an illustrative
 * UI mockup until screenshots exist.
 * Layers use the depth-* classes so the preview parallaxes with the pointer
 * (see PreviewStage).
 */
export function ProjectVisual({ project }: { project: Project }) {
  const [a, b] = project.accent;
  return (
    <div
      aria-hidden
      className="relative h-full w-full overflow-hidden"
      style={{
        background: `radial-gradient(120% 90% at 15% 10%, ${a}38, transparent 60%), radial-gradient(90% 80% at 90% 100%, ${b}30, transparent 60%)`,
      }}
    >
      <div className="grid-bg depth-1 absolute -inset-8 opacity-60" />
      {project.visual === "astro" && <Astro />}
      {project.visual === "gradhire" && <GradHire />}
      {project.visual === "wild" && <Wild />}
    </div>
  );
}

/* ---------- Shared device frame ---------- */

function Phone({ children, dark = false }: { children: ReactNode; dark?: boolean }) {
  return (
    <div className="relative aspect-[919/2000] h-full rounded-[2.2rem] bg-[#0d0d12] p-[5px] shadow-[0_40px_80px_-20px_rgba(15,10,40,0.55),0_0_0_1px_rgba(255,255,255,0.08)]">
      <div className={`@container relative h-full w-full overflow-hidden rounded-[1.9rem] ${dark ? "bg-[#0b0a16]" : "bg-[#f6f5f2]"}`}>
        {children}
        <div className="absolute left-1/2 top-[1.6%] h-[3.2%] w-[32%] -translate-x-1/2 rounded-full bg-black" />
      </div>
    </div>
  );
}

function Shot({ src }: { src: string }) {
  return <Image src={src} alt="" fill sizes="(min-width: 1024px) 220px, 160px" className="object-cover object-top" />;
}

/* ---------- GradHire: real screenshots ---------- */

function GradHire() {
  return (
    <div className="absolute inset-0">
      <div className="depth-1 absolute left-1/2 top-[20%] h-[95%] lg:top-[22%] lg:h-[80%] -translate-x-[138%] -rotate-[8deg] transition-transform duration-700 group-hover:-translate-y-3">
        <Phone>
          <Shot src="/images/gradhire/jobs.webp" />
        </Phone>
      </div>
      <div className="depth-1 absolute left-1/2 top-[20%] h-[95%] lg:top-[22%] lg:h-[80%] translate-x-[38%] rotate-[8deg] transition-transform duration-700 group-hover:-translate-y-3">
        <Phone dark>
          <Shot src="/images/gradhire/tracker-dark.webp" />
        </Phone>
      </div>
      <div className="depth-2 absolute left-1/2 top-[11%] z-10 h-[108%] lg:top-[13%] lg:h-[90%] -translate-x-1/2 transition-transform duration-700 group-hover:-translate-y-4">
        <Phone>
          <Shot src="/images/gradhire/home.webp" />
        </Phone>
      </div>
      <div className="depth-3 absolute left-[7%] top-[16%] z-20">
        <div className="relative size-14 overflow-hidden rounded-[1rem] shadow-[0_20px_40px_-10px_rgba(79,70,229,0.6)] ring-1 ring-white/20 transition-transform duration-700 group-hover:-rotate-6 md:size-20 md:rounded-[1.2rem]">
          <Image src="/images/gradhire/icon.png" alt="" fill sizes="80px" className="object-cover" />
        </div>
      </div>
    </div>
  );
}

/* ---------- AstroSphere: illustrative app UI ---------- */

const signs = ["♈", "♉", "♊", "♋", "♌", "♍", "♎", "♏", "♐", "♑", "♒", "♓"];
const planets = [
  { deg: 18, r: 52, c: "#fbbf24" },
  { deg: 96, r: 46, c: "#e2e8f0" },
  { deg: 150, r: 56, c: "#22d3ee" },
  { deg: 212, r: 44, c: "#f472b6" },
  { deg: 268, r: 54, c: "#a78bfa" },
  { deg: 320, r: 48, c: "#34d399" },
];
const pt = (deg: number, r: number) => {
  const t = ((deg - 90) * Math.PI) / 180;
  return [+(100 + Math.cos(t) * r).toFixed(2), +(100 + Math.sin(t) * r).toFixed(2)] as const;
};

function BirthChart() {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full">
      <defs>
        <radialGradient id="chart-bg" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#4c1d95" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#0b0a16" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="96" fill="url(#chart-bg)" stroke="#a78bfa" strokeOpacity="0.5" />
      <circle cx="100" cy="100" r="74" fill="none" stroke="#a78bfa" strokeOpacity="0.35" />
      <circle cx="100" cy="100" r="34" fill="none" stroke="#a78bfa" strokeOpacity="0.25" />
      {signs.map((s, i) => {
        const [x1, y1] = pt(i * 30, 34);
        const [x2, y2] = pt(i * 30, 96);
        const [tx, ty] = pt(i * 30 + 15, 85);
        return (
          <g key={s}>
            <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#a78bfa" strokeOpacity="0.22" />
            <text x={tx} y={ty} fill="#c4b5fd" fontSize="11" textAnchor="middle" dominantBaseline="central">
              {`${s}︎`}
            </text>
          </g>
        );
      })}
      {planets.map((p, i) => {
        const q = planets[(i + 2) % planets.length];
        const [x1, y1] = pt(p.deg, p.r);
        const [x2, y2] = pt(q.deg, q.r);
        return (
          <line
            key={`l${i}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={i % 2 ? "#22d3ee" : "#f472b6"}
            strokeOpacity="0.45"
            strokeWidth="0.8"
          />
        );
      })}
      {planets.map((p, i) => {
        const [x, y] = pt(p.deg, p.r);
        return <circle key={`p${i}`} cx={x} cy={y} r="3.2" fill={p.c} />;
      })}
    </svg>
  );
}

function AstroHome() {
  return (
    <div className="absolute inset-0 flex flex-col bg-[radial-gradient(120%_60%_at_50%_0%,#3b2a8a,#0b0a16_70%)] px-[7%] pt-[17%] text-white">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[4.5cqw] text-white/50">Good evening</p>
          <p className="text-[7cqw] font-semibold">Your cosmic day</p>
        </div>
        <Bell className="size-[7cqw] text-white/60" />
      </div>
      <div className="mt-[6%] grid grid-cols-3 gap-[4%]">
        {[
          { i: Sun, l: "Sun" },
          { i: Moon, l: "Moon" },
          { i: Star, l: "Rising" },
        ].map(({ i: I, l }) => (
          <div key={l} className="rounded-[0.6rem] border border-white/10 bg-white/5 px-1 py-[10%] text-center">
            <I className="mx-auto size-[6cqw] text-amber-300" />
            <p className="mt-1 text-[4cqw] text-white/60">{l}</p>
          </div>
        ))}
      </div>
      <div className="mx-auto mt-[6%] aspect-square w-[92%]">
        <BirthChart />
      </div>
      <div className="mt-[5%] rounded-[0.8rem] border border-white/10 bg-gradient-to-br from-violet-500/25 to-cyan-400/10 p-[6%]">
        <p className="flex items-center gap-1 text-[4cqw] uppercase tracking-widest text-cyan-200/80">
          <Sparkles className="size-[4.5cqw]" /> Today&apos;s insight
        </p>
        <div className="mt-[6%] space-y-[5%]">
          <div className="h-[3px] w-full rounded-full bg-white/30" />
          <div className="h-[3px] w-4/5 rounded-full bg-white/20" />
          <div className="h-[3px] w-3/5 rounded-full bg-white/20" />
        </div>
      </div>
      <div className="mb-[6%] mt-auto flex justify-around rounded-full border border-white/10 bg-white/5 py-[4%]">
        {[Home, Compass, Heart, Users].map((I, i) => (
          <I key={i} className={`size-[6cqw] ${i === 0 ? "text-violet-300" : "text-white/40"}`} />
        ))}
      </div>
    </div>
  );
}

function AstroMatch() {
  return (
    <div className="absolute inset-0 flex flex-col items-center bg-[radial-gradient(120%_60%_at_50%_0%,#0e4a5c,#0b0a16_70%)] px-[8%] pt-[18%] text-white">
      <p className="text-[6cqw] font-semibold">Compatibility</p>
      <div className="mt-[14%] flex items-center">
        <div className="size-[20cqw] rounded-full bg-gradient-to-br from-violet-400 to-fuchsia-500 ring-2 ring-[#0b0a16]" />
        <Heart className="mx-1 size-[6cqw] fill-pink-400 text-pink-400" />
        <div className="size-[20cqw] rounded-full bg-gradient-to-br from-cyan-300 to-sky-500 ring-2 ring-[#0b0a16]" />
      </div>
      <div
        className="mt-[14%] grid aspect-square w-[62%] place-items-center rounded-full"
        style={{ background: "conic-gradient(#22d3ee 0 78%, rgba(255,255,255,0.08) 78%)" }}
      >
        <div className="grid size-[84%] place-items-center rounded-full bg-[#0b0a16]">
          <Sparkles className="size-[9cqw] text-cyan-200" />
        </div>
      </div>
      <div className="mt-[14%] w-full space-y-[8%]">
        {["#a78bfa", "#22d3ee", "#f472b6"].map((c, i) => (
          <div key={c} className="h-[4px] rounded-full bg-white/10">
            <div className="h-full rounded-full" style={{ width: `${80 - i * 18}%`, background: c }} />
          </div>
        ))}
      </div>
    </div>
  );
}

const stars = Array.from({ length: 40 }, (_, i) => ({ left: (i * 37) % 100, top: (i * 53) % 100, size: (i % 3) + 1 }));

function Astro() {
  return (
    <>
      <div className="depth-1 absolute -inset-6">
        {stars.map((s, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-fg/50"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size }}
          />
        ))}
      </div>
      <div className="depth-1 absolute left-1/2 top-[20%] h-[95%] lg:top-[22%] lg:h-[80%] translate-x-[2%] rotate-[7deg] transition-transform duration-700 group-hover:-translate-y-3">
        <Phone dark>
          <AstroMatch />
        </Phone>
      </div>
      <div className="depth-2 absolute left-1/2 top-[11%] z-10 h-[108%] lg:top-[13%] lg:h-[90%] -translate-x-[82%] transition-transform duration-700 group-hover:-translate-y-4">
        <Phone dark>
          <AstroHome />
        </Phone>
      </div>
    </>
  );
}

/* ---------- Walk into The Wild: real screenshot + detail crops ---------- */

const WILD = "/images/wild-home.webp"; // 987 × 577

/** A zoomed crop of one package card from the screenshot (x offset in px of the 987px-wide image). */
function WildDetail({ x, className }: { x: number; className: string }) {
  return (
    <div
      className={`absolute overflow-hidden rounded-xl bg-white p-1.5 shadow-[0_30px_60px_-15px_rgba(6,40,20,0.55)] ring-1 ring-black/10 ${className}`}
    >
      <div
        className="aspect-[300/112] w-full rounded-lg bg-no-repeat"
        style={{
          backgroundImage: `url(${WILD})`,
          backgroundSize: "329% auto",
          backgroundPosition: `${((x / (987 - 300)) * 100).toFixed(1)}% 100%`,
        }}
      />
    </div>
  );
}

function Wild() {
  return (
    <div className="absolute inset-0 flex items-center justify-center p-[7%]">
      <div className="depth-2 relative w-full max-w-[36rem] overflow-hidden rounded-xl bg-white shadow-[0_40px_80px_-20px_rgba(6,40,20,0.55)] ring-1 ring-black/10 transition-transform duration-700 group-hover:-translate-y-1">
        <div className="flex items-center gap-1.5 border-b border-black/5 bg-[#f3f2ee] px-3 py-2">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
          <span className="ml-3 h-3.5 flex-1 rounded-md bg-white" />
        </div>
        <div className="relative aspect-[987/577]">
          <Image src={WILD} alt="" fill sizes="(min-width: 1024px) 576px, 90vw" className="object-cover" />
        </div>
      </div>
      <WildDetail
        x={40}
        className="depth-3 bottom-[6%] left-[3%] w-[38%] -rotate-[5deg] transition-transform duration-700 group-hover:-rotate-[2deg]"
      />
      <WildDetail
        x={356}
        className="depth-3 right-[3%] top-[8%] w-[34%] rotate-[5deg] transition-transform duration-700 group-hover:rotate-[2deg]"
      />
    </div>
  );
}
