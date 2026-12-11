import { ArrowUpRight } from "lucide-react";
import { projects, type Project } from "@/data/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectVisual } from "@/components/ui/project-visual";
import { PreviewStage } from "@/components/ui/preview-stage";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { ProjectHoverList } from "./project-hover-list";

function primaryLink(project: Project) {
  const { appStore, live, github } = project.links;
  if (appStore) return { href: appStore, label: "App Store" };
  if (live) return { href: live, label: "Live demo" };
  if (github) return { href: github, label: "Source" };
  return null;
}

function ProjectLinks({ project }: { project: Project }) {
  const { github, live, appStore } = project.links;
  const links = [
    appStore && { href: appStore, label: "View on the App Store", icon: ArrowUpRight },
    live && { href: live, label: "Live demo", icon: ArrowUpRight },
    github && { href: github, label: "Source", icon: GitHubIcon },
  ].filter(Boolean) as { href: string; label: string; icon: typeof ArrowUpRight | typeof GitHubIcon }[];

  if (links.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-2">
      {links.map(({ href, label, icon: Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.title}: ${label} (opens in a new tab)`}
          className="group/link inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition-transform hover:-translate-y-0.5"
        >
          {label}
          <Icon className="size-4 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" aria-hidden />
        </a>
      ))}
    </div>
  );
}

function ProjectPicture({ project, index, total }: { project: Project; index: number; total: number }) {
  const link = primaryLink(project);
  const number = String(index + 1).padStart(2, "0");
  return (
    <PreviewStage
      label={link ? link.label : "Preview"}
      className="group relative h-full overflow-hidden rounded-[1.6rem] border border-line-strong bg-bg-elevated shadow-[var(--shadow)]"
    >
      <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]">
        <ProjectVisual project={project} />
      </div>
      {/* The whole picture opens the primary link; the labelled button in the details is the accessible one. */}
      {link && (
        <a href={link.href} target="_blank" rel="noopener noreferrer" tabIndex={-1} aria-hidden className="absolute inset-0 z-10" />
      )}
      <div className="pointer-events-none absolute inset-x-4 top-4 z-20 flex items-center justify-between gap-2">
        <span className="glass rounded-full px-3 py-1 font-mono text-[11px] text-fg-muted">
          {number} / {String(total).padStart(2, "0")}
        </span>
        {project.featured && (
          <span className="rounded-full bg-gradient-to-r from-purple to-cyan px-3 py-1 text-[11px] font-medium text-white shadow-[0_0_24px_var(--glow-purple)]">
            Live on the App Store
          </span>
        )}
        {project.status && (
          <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-[11px] font-medium text-fg">
            <span aria-hidden className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-cyan opacity-60" />
              <span className="relative size-2 rounded-full bg-cyan" />
            </span>
            {project.status}
          </span>
        )}
      </div>
    </PreviewStage>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  return (
    <div>
      <p className="text-[15px] leading-relaxed text-fg-muted">{project.description}</p>
      {project.highlights.length > 0 && (
        <ul className="mt-5 space-y-2">
          {project.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
              <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-br from-purple to-cyan" />
              {h}
            </li>
          ))}
        </ul>
      )}
      {project.tech.length > 0 && (
        <ul className="mt-6 flex flex-wrap gap-1.5" aria-label={`${project.title} technologies`}>
          {project.tech.map((t) => (
            <li key={t} className="rounded-md border border-line px-2 py-1 font-mono text-[11px] text-fg-muted">
              {t}
            </li>
          ))}
        </ul>
      )}
      <div className="mt-6">
        <ProjectLinks project={project} />
      </div>
    </div>
  );
}

export function Projects() {
  // Featured work first, projects still awaiting details last.
  const rank = (p: Project) => (p.featured ? 0 : p.pendingDetails ? 2 : 1);
  const ordered = [...projects].sort((a, b) => rank(a) - rank(b));
  return (
    <section id="projects" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="03" eyebrow="Projects" title="Selected" accent="work" after=".">
          From an AI-powered iOS app on the App Store to full-stack web platforms.
        </SectionHeading>

        <ProjectHoverList
          items={ordered.map((p, i) => ({
            slug: p.slug,
            title: p.title,
            tagline: p.tagline,
            meta: p.status ?? p.period ?? undefined,
            accent: p.accent,
            details: <ProjectDetails project={p} />,
            picture: <ProjectPicture project={p} index={i} total={ordered.length} />,
          }))}
        />
      </div>
    </section>
  );
}
