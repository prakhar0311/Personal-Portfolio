import { Layers, Server, Smartphone, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Portrait } from "@/components/ui/portrait";
import { coreCs } from "@/data/skills";

const background = [
  "I'm Prakhar Ghirnikar, a Software Engineer with strong foundations in algorithms, data structures, system design, and software engineering.",
  "I graduated with a Bachelor of Science in Computer Science from Arizona State University with a GPA of 3.60/4.00.",
  "I enjoy building products from idea to production, combining frontend experiences, backend architecture, cloud deployment, and AI powered workflows.",
  "My experience spans mobile development, full-stack engineering, scalable backend systems, AI integrations, and user-focused product development.",
  "I've built App Store published applications, AI-powered platforms, web products, and AR experiences while continuously improving my engineering craft.",
  "My goal is to build impactful software used by thousands of users worldwide.",
];

const focus = [
  { icon: Smartphone, title: "iOS", detail: "Native Swift and SwiftUI apps, taken all the way to the App Store." },
  { icon: Server, title: "Backend", detail: "FastAPI and PostgreSQL services with OAuth sign-in and row-level security." },
  { icon: Sparkles, title: "AI", detail: "LLM features with validated, structured outputs and guardrails." },
  { icon: Layers, title: "Full-stack", detail: "React frontends wired to REST APIs, built in agile teams with reviews and tests." },
];

/**
 * Editorial About: a sticky portrait on the left while frosted-glass
 * panels glide past it on the right.
 */
export function About() {
  return (
    <section id="about" className="relative overflow-x-clip py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading index="01" eyebrow="About" title="Turning ideas into" accent="working software" after="." />

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="lg:sticky lg:top-28 lg:h-[calc(100svh-9rem)] lg:max-h-[46rem]">
            <Portrait />
          </div>

          <div className="space-y-5 lg:py-16">
            <div data-reveal className="glass rounded-[2rem] p-7 text-lg leading-relaxed text-fg-muted text-pretty md:p-9">
              <p className="eyebrow mb-5 flex items-center gap-3">
                <span className="text-cyan">A</span>
                <span className="h-px w-6 bg-line-strong" aria-hidden />
                Background
              </p>
              <div className="space-y-4">
                {background.map((para, i) => (
                  <p key={i} className={i === 0 ? "text-fg" : undefined}>
                    {para}
                  </p>
                ))}
              </div>
            </div>

            <div data-reveal className="glass rounded-[2rem] p-7 md:p-9">
              <p className="eyebrow mb-6 flex items-center gap-3">
                <span className="text-cyan">B</span>
                <span className="h-px w-6 bg-line-strong" aria-hidden />
                What I work on
              </p>
              <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
                {focus.map(({ icon: Icon, title, detail }) => (
                  <div key={title}>
                    <dt className="flex items-center gap-2.5 font-semibold tracking-tight">
                      <span className="grid size-8 place-items-center rounded-xl bg-gradient-to-br from-purple/15 to-cyan/15 text-purple">
                        <Icon className="size-4" aria-hidden />
                      </span>
                      {title}
                    </dt>
                    <dd className="mt-2 text-sm leading-relaxed text-fg-muted">{detail}</dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-7 flex flex-wrap gap-2 border-t border-line pt-6" aria-label="Core computer science">
                {coreCs.map((c) => (
                  <li key={c} className="rounded-full border border-line px-3.5 py-1.5 font-mono text-xs text-fg-muted">
                    {c}
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
