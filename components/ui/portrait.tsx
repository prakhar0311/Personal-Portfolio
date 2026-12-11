import Image from "next/image";
import { site } from "@/data/site";

/**
 * Tall editorial portrait for the About section. The photo zooms out gently
 * as you scroll (ScrollReveal: [data-portrait-zoom]); a soft tint ties it to
 * the site's palette and keeps the caption readable.
 */
export function Portrait() {
  const [first, last] = site.name.split(" ");

  return (
    <figure className="relative h-[30rem] overflow-hidden rounded-[2.25rem] border border-line-strong bg-bg-elevated shadow-[var(--shadow)] sm:h-[36rem] lg:h-full">
      <div data-portrait-zoom className="absolute inset-0 origin-[50%_30%]">
        <Image
          src={site.portrait.src}
          alt={site.portrait.alt}
          fill
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover object-[50%_22%]"
        />
      </div>
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(8,6,24,0.55)),radial-gradient(80%_50%_at_100%_0%,var(--glow-purple),transparent_70%)] mix-blend-normal"
      />

      <figcaption className="glass absolute inset-x-4 bottom-4 flex items-center justify-between rounded-2xl px-5 py-4">
        <span>
          <span className="block font-semibold tracking-tight">
            {first} <span className="accent-serif">{last}</span>
          </span>
          <span className="mt-0.5 block text-xs text-fg-muted">{site.role}</span>
        </span>
        <span className="eyebrow text-[10px]">ASU · CS ’24</span>
      </figcaption>
    </figure>
  );
}
