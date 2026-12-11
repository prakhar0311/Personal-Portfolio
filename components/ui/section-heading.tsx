import type { ReactNode } from "react";
import { SplitHeading } from "./split-text";

export function SectionHeading({
  index,
  eyebrow,
  title,
  accent,
  after,
  children,
  align = "left",
}: {
  index: string;
  eyebrow: string;
  /** Plain part of the headline. */
  title: string;
  /** Phrase set in the serif-italic accent face. */
  accent?: string;
  /** Trailing punctuation kept with the accent, e.g. "." */
  after?: string;
  children?: ReactNode;
  align?: "left" | "center";
}) {
  const centered = align === "center";
  return (
    <header className={`relative mb-16 max-w-4xl md:mb-24 ${centered ? "mx-auto text-center" : ""}`}>
      {/* Oversized ghost numeral behind the heading */}
      <span
        aria-hidden
        data-parallax="0.35"
        className={`pointer-events-none absolute -top-16 select-none font-serif text-[10rem] leading-none italic text-fg/[0.04] md:-top-24 md:text-[16rem] ${
          centered ? "left-1/2 -translate-x-1/2" : "-left-4 md:-left-10"
        }`}
      >
        {index}
      </span>
      <p data-reveal className={`eyebrow relative flex items-center gap-3 ${centered ? "justify-center" : ""}`}>
        <span className="text-cyan">{index}</span>
        <span className="h-px w-8 bg-line-strong" aria-hidden />
        {eyebrow}
      </p>
      <h2
        data-split
        className="relative mt-6 text-[clamp(2.5rem,6.5vw,5.25rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-balance"
      >
        <SplitHeading title={title} accent={accent} after={after} />
      </h2>
      {children ? (
        <div data-reveal className="relative mt-7 max-w-2xl text-lg leading-relaxed text-fg-muted text-pretty">
          {children}
        </div>
      ) : null}
    </header>
  );
}
