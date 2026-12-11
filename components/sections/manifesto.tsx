import { Fragment } from "react";

/**
 * A pinned statement whose words light up as you scroll (scrubbed by
 * ScrollReveal via `[data-manifesto]`). Wording follows the resume summary.
 */
const statement: { text: string; accent?: boolean }[] = [
  { text: "From the" },
  { text: "first screen", accent: true },
  { text: "to the" },
  { text: "last database row,", accent: true },
  { text: "I like owning the whole product, and making the" },
  { text: "AI inside it", accent: true },
  { text: "something people can trust." },
];

export function Manifesto() {
  return (
    <section
      id="manifesto"
      aria-label="Statement"
      data-manifesto
      className="relative h-[220vh] motion-reduce:h-auto"
    >
      <div className="sticky top-0 flex h-[100svh] items-center motion-reduce:static motion-reduce:h-auto motion-reduce:py-32">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_50%,var(--glow-purple),transparent_70%)] opacity-50"
        />
        <div className="mx-auto max-w-6xl px-6">
          <p className="eyebrow mb-10 flex items-center gap-3">
            <span className="size-1.5 rounded-full bg-cyan shadow-[0_0_12px_var(--accent-cyan)]" aria-hidden />
            In short
          </p>
          <p className="text-[clamp(2rem,5.2vw,4.5rem)] font-medium leading-[1.08] tracking-[-0.035em] text-balance">
            {statement.map((part, pi) =>
              part.text.split(" ").map((w, wi) => (
                <Fragment key={`${pi}-${wi}`}>
                  <span
                    className={`manifesto-word inline-block opacity-[0.14] motion-reduce:opacity-100 ${
                      part.accent ? "accent-serif" : ""
                    }`}
                  >
                    {w}
                  </span>{" "}
                </Fragment>
              )),
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
