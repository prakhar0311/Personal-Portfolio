import { ArrowUpRight, Download, Mail } from "lucide-react";
import { site, socials } from "@/data/site";
import { ButtonLink } from "@/components/ui/button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/brand-icons";
import { CopyEmail } from "@/components/ui/copy-email";
import { Magnetic } from "@/components/ui/magnetic";
import { SplitHeading } from "@/components/ui/split-text";

const channelIcons = { GitHub: GitHubIcon, LinkedIn: LinkedInIcon, Email: Mail } as const;

export function Contact() {
  return (
    <section id="contact" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <div
          data-clip-reveal
          className="glass noise relative overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:px-12 md:py-28"
        >
          <div
            aria-hidden
            data-parallax="0.25"
            className="pointer-events-none absolute -top-40 left-1/2 size-[40rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,var(--glow-purple),transparent_60%)]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -bottom-48 right-0 size-[30rem] rounded-full bg-[radial-gradient(circle,var(--glow-cyan),transparent_60%)]"
          />

          <div className="relative">
            <p data-reveal className="eyebrow flex items-center justify-center gap-3">
              <span className="text-cyan">05</span>
              <span className="h-px w-8 bg-line-strong" aria-hidden />
              Contact
            </p>
            <h2
              data-split
              className="mx-auto mt-6 max-w-4xl text-[clamp(2.75rem,7vw,6rem)] font-semibold leading-[0.95] tracking-[-0.05em] text-balance"
            >
              <SplitHeading title="Let’s build something" accent="together" after="." />
            </h2>
            <p data-reveal className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fg-muted text-pretty">
              I&apos;m open to software engineering roles and collaborations. The fastest way to reach me is email.
            </p>

            <div data-reveal className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <Magnetic>
                <ButtonLink href={`mailto:${site.email}`}>
                  <Mail className="size-4" aria-hidden />
                  Say hello
                </ButtonLink>
              </Magnetic>
              {site.resume.available ? (
                <ButtonLink href={site.resume.href} download variant="ghost">
                  <Download className="size-4" aria-hidden />
                  Download Resume
                </ButtonLink>
              ) : null}
              <CopyEmail email={site.email} />
            </div>

            <ul data-reveal className="mx-auto mt-14 grid max-w-4xl gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {socials.map(({ label, href, handle }) => {
                const Icon = channelIcons[label];
                const external = href.startsWith("http");
                return (
                  <li key={label}>
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center gap-3 rounded-2xl border border-line bg-bg-elevated/40 p-4 text-left transition-all duration-300 hover:-translate-y-0.5 hover:border-line-strong"
                    >
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-purple/20 to-cyan/20 text-fg">
                        <Icon className="size-[18px]" aria-hidden />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-sm font-medium">{label}</span>
                        <span className="block truncate text-xs text-fg-subtle">{handle}</span>
                      </span>
                      <ArrowUpRight
                        className="size-4 text-fg-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg"
                        aria-hidden
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
