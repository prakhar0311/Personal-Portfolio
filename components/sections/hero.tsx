"use client";

import { motion, type Variants } from "motion/react";
import { ArrowRight, MousePointerClick, Sparkles } from "lucide-react";
import { site } from "@/data/site";
import { HeroCanvas } from "@/components/three/hero-canvas";
import { ButtonLink } from "@/components/ui/button";
import { Magnetic } from "@/components/ui/magnetic";
import { SocialLinks } from "@/components/ui/social-links";

const ease = [0.22, 1, 0.36, 1] as const;

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.2 } },
};

const word: Variants = {
  hidden: { y: "115%", rotate: 5 },
  show: { y: "0%", rotate: 0, transition: { duration: 1.2, ease } },
};

const fadeUp: Variants = {
  hidden: { y: 20, opacity: 0 },
  show: (delay: number) => ({ y: 0, opacity: 1, transition: { duration: 1, ease, delay } }),
};

const lines: { words: string[]; accent?: boolean }[] = [
  { words: ["Building", "Digital"] },
  { words: ["Experiences"] },
  { words: ["Through", "Code."], accent: true },
];

const meta = [
  { k: "Focus", v: "Full-stack · iOS · AI" },
  { k: "Education", v: "B.S. CS, Arizona State" },
  { k: "Shipped", v: "GradHire on the App Store" },
];

export function Hero() {
  return (
    <section id="top" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-28 pb-8">
      {/* Ambient background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-20">
        <div className="grid-bg absolute inset-0" />
        <div
          data-parallax="0.3"
          className="absolute -left-40 top-10 size-[38rem] rounded-full bg-[radial-gradient(circle,var(--glow-purple),transparent_65%)] blur-2xl"
        />
      </div>

      {/* 3D scene: dimmed behind the text on small screens, offset to the right on desktop */}
      <div className="absolute inset-0 -z-10 opacity-25 lg:opacity-100">
        <HeroCanvas />
      </div>

      {/* Content ignores the pointer except on its controls, so the 3D objects stay playable. */}
      <div data-hero-fade className="pointer-events-none mx-auto flex w-full max-w-6xl flex-1 flex-col px-6">
        <div className="my-auto max-w-4xl py-8">
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-fg-muted"
          >
            <Sparkles className="size-3.5 text-purple" aria-hidden />
            {site.role}
          </motion.p>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-8 text-[clamp(2.9rem,7vw,6rem)] font-semibold leading-[0.92] tracking-[-0.055em]"
            aria-label={site.headline}
          >
            {lines.map((line, li) => (
              <span key={li} aria-hidden className="block">
                {line.words.map((w, wi) => (
                  <span key={w} className="split-word">
                    <motion.span
                      variants={word}
                      className={`inline-block ${
                        line.accent ? "accent-serif pr-[0.08em] text-[1.08em] tracking-[-0.03em]" : "text-silver"
                      }`}
                    >
                      {w}
                    </motion.span>
                    {wi < line.words.length - 1 ? " " : null}
                  </span>
                ))}
              </span>
            ))}
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.7}
            className="mt-8 max-w-xl text-lg leading-relaxed text-fg-muted text-pretty"
          >
            {site.intro}
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0.85}
            className="pointer-events-auto mt-10 flex flex-wrap items-center gap-3"
          >
            <Magnetic>
              <ButtonLink href="#projects">
                Explore My Work
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
              </ButtonLink>
            </Magnetic>
            <Magnetic>
              <ButtonLink href="#contact" variant="ghost">
                Get In Touch
              </ButtonLink>
            </Magnetic>
          </motion.div>

          <motion.div variants={fadeUp} initial="hidden" animate="show" custom={1} className="pointer-events-auto mt-10 w-fit">
            <SocialLinks />
          </motion.div>
        </div>

        {/* Editorial meta row */}
        <motion.dl
          variants={fadeUp}
          initial="hidden"
          animate="show"
          custom={1.15}
          className="grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 text-sm sm:grid-cols-4"
        >
          {meta.map(({ k, v }) => (
            <div key={k}>
              <dt className="eyebrow text-[10px]">{k}</dt>
              <dd className="mt-1.5 text-fg-muted">{v}</dd>
            </div>
          ))}
          <div className="hidden items-end justify-end gap-2 text-fg-subtle lg:flex">
            <MousePointerClick className="size-4" aria-hidden />
            <span className="text-xs">Drag the orbit · click the shapes</span>
          </div>
        </motion.dl>
      </div>
    </section>
  );
}
