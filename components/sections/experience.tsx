import { Briefcase, FlaskConical, GraduationCap, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { education, experience, type TimelineItem, type TimelineKind } from "@/data/experience";

const kindMeta: Record<TimelineKind, { icon: LucideIcon; label: string }> = {
  work: { icon: Briefcase, label: "Experience" },
  research: { icon: FlaskConical, label: "Research" },
  education: { icon: GraduationCap, label: "Education" },
};

function TimelineEntry({ item }: { item: TimelineItem }) {
  const { icon: Icon, label } = kindMeta[item.kind];
  return (
    <li data-reveal className="relative pl-14 md:pl-0">
      {/* Node on the timeline */}
      <span
        data-timeline-node
        className="absolute left-0 top-1 grid size-10 place-items-center rounded-full border border-line-strong bg-bg text-purple shadow-[0_0_0_6px_var(--bg)] transition-[box-shadow,border-color] duration-700 data-[active]:border-purple/60 data-[active]:shadow-[0_0_0_6px_var(--bg),0_0_28px_var(--glow-purple)] md:left-1/2 md:-translate-x-1/2"
      >
        <Icon className="size-[18px]" aria-hidden />
      </span>

      <div className="md:grid md:grid-cols-2 md:gap-16">
        <div className="mb-3 md:mb-0 md:pt-2 md:text-right">
          <p className="font-mono text-xs text-fg-subtle">{item.period}</p>
          <p className="mt-1 text-sm text-cyan">{label}</p>
        </div>
        <div className="glass rounded-3xl p-6 transition-transform duration-500 hover:-translate-y-1 md:p-7">
          <h3 className="text-lg font-semibold tracking-tight">{item.role}</h3>
          <p className="mt-0.5 text-sm text-fg-muted">
            {item.org}
            {item.location ? ` · ${item.location}` : ""}
          </p>
          <ul className="mt-4 space-y-2.5">
            {item.points.map((p) => (
              <li key={p} className="flex gap-3 text-sm leading-relaxed text-fg-muted">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-purple/70" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </li>
  );
}

export function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="04"
          eyebrow="Experience & Education"
          title="Where I’ve"
          accent="built and learned"
          after="."
        />

        <div className="relative">
          {/* Track plus a glowing line that draws itself as you scroll */}
          <div aria-hidden className="absolute bottom-0 left-5 top-0 w-px bg-line md:left-1/2" />
          <div
            aria-hidden
            data-draw-line
            className="absolute bottom-0 left-5 top-0 w-px origin-top bg-gradient-to-b from-purple via-cyan to-purple/0 shadow-[0_0_12px_var(--accent-purple)] md:left-1/2"
          />
          <ol className="space-y-12">
            {[...experience, education].map((item) => (
              <TimelineEntry key={`${item.org}-${item.role}`} item={item} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
