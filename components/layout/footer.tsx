import { ArrowUp } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { SocialLinks } from "@/components/ui/social-links";
import { CurrentYear } from "@/components/ui/current-year";

export function Footer() {
  const [first, last] = site.name.split(" ");
  return (
    <footer className="relative overflow-hidden border-t border-line pt-20">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-[radial-gradient(60%_80%_at_50%_100%,var(--glow-purple),transparent_70%)]"
      />
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-end">
          <div>
            <p className="eyebrow">Get in touch</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-3 inline-block text-2xl font-medium tracking-tight underline decoration-line-strong decoration-1 underline-offset-8 transition-colors hover:decoration-purple md:text-3xl"
            >
              {site.email}
            </a>
          </div>
          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-muted">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} className="transition-colors hover:text-fg">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden
          data-reveal
          className="mt-16 select-none whitespace-nowrap text-[clamp(2.5rem,9vw,8.5rem)] font-semibold leading-[0.85] tracking-[-0.06em] text-silver"
        >
          {first} <span className="accent-serif">{last}</span>
        </p>

        <div className="flex flex-col items-center justify-between gap-6 border-t border-line py-8 sm:flex-row">
          <p className="text-sm text-fg-subtle">
            © <CurrentYear /> {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <SocialLinks size="sm" />
            <a
              href="#top"
              aria-label="Back to top"
              className="grid size-9 place-items-center rounded-full border border-line text-fg-muted transition-colors hover:text-fg"
            >
              <ArrowUp className="size-4" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
