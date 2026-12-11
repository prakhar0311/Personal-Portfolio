import { SectionHeading } from "@/components/ui/section-heading";
import { skillGroups } from "@/data/skills";
import { SkillsHalo } from "./skills-halo";

export function Skills() {
  return (
    <section id="skills" className="relative overflow-x-clip py-28 md:py-40">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-1/3 -z-10 h-96 bg-[radial-gradient(ellipse_at_center,var(--glow-cyan),transparent_60%)] opacity-60" />
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          index="02"
          eyebrow="Skills"
          title="A toolkit for the"
          accent="full stack"
          after="."
        >
          Native iOS, web frontends, backend APIs and the data layer underneath.
        </SectionHeading>

        <SkillsHalo groups={skillGroups} />
      </div>
    </section>
  );
}
