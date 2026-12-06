import type { Metadata } from "next";
import { portfolio } from "@/config/portfolio";
import { SkillsGrid } from "@/components/skills-grid";

export const metadata: Metadata = { title: "About | Sohana Rahaman" };

export default function AboutPage() {
  return (
    <main>
      <section className="section-space mx-auto max-w-6xl px-6">
        <p className="eyebrow">01 / About</p>
        <div className="mt-8 grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="mono text-xs text-white/40">A LITTLE ABOUT ME</p>
            <h1 className="mt-4 max-w-md text-4xl leading-tight sm:text-5xl">
              Curiosity, with a shipping habit.
            </h1>
            <p className="mt-6 max-w-sm text-base leading-relaxed text-white/55">
              Computer Science student, software engineer, and steady learner based in Cox&apos;s Bazar, Bangladesh.
            </p>
          </div>
          <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-white/60">
            {portfolio.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="grid grid-cols-2 gap-6 border-t hairline pt-6 sm:grid-cols-3">
              <div>
                <p className="mono text-3xl text-amber">03+</p>
                <p className="mt-1 text-xs text-white/40">years learning</p>
              </div>
              <div>
                <p className="mono text-3xl text-amber">20+</p>
                <p className="mt-1 text-xs text-white/40">technologies explored</p>
              </div>
              <div>
                <p className="mono text-3xl text-amber">∞</p>
                <p className="mt-1 text-xs text-white/40">questions asked</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="journey" className="section-space border-y hairline bg-[#131819] px-6">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
            <div>
              <p className="eyebrow">02 / Journey</p>
              <h2 className="mt-5 max-w-sm text-3xl leading-tight sm:text-4xl">Learning by building, one chapter at a time.</h2>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/50">A few milestones from my education, development work, and project experience.</p>
            </div>
            <div className="about-timeline">
            {portfolio.timeline.map((item, index) => (
              <article key={item.title} data-timeline-item className="timeline-entry">
                <span className="timeline-node" aria-hidden="true" />
                <div className="timeline-entry-meta">
                  <span className="mono text-sm text-amber">{item.year}</span>
                  <span className="mono text-[10px] uppercase tracking-wide text-white/35">0{index + 1} / {item.type}</span>
                </div>
                <h3 className="mt-3 text-xl leading-snug sm:text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/45">{item.place}</p>
              </article>
            ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-space mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-[.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="eyebrow">03 / How I work</p>
            <h2 className="mt-5 max-w-sm text-3xl leading-tight sm:text-4xl">Thoughtful systems. Clear interfaces.</h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="panel p-5 sm:p-6">
              <span className="mono text-xs text-amber">01</span>
              <h3 className="mt-6 text-xl">Start with the problem</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">Understand the people, constraints, and data before choosing a technical shape.</p>
            </article>
            <article className="panel p-5 sm:p-6">
              <span className="mono text-xs text-amber">02</span>
              <h3 className="mt-6 text-xl">Make complexity legible</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">Prefer clear interfaces, explicit types, and dependable foundations that are easier to maintain.</p>
            </article>
            <article className="panel p-5 sm:p-6 sm:col-span-2">
              <span className="mono text-xs text-amber">03</span>
              <h3 className="mt-6 text-xl">Ship, learn, improve</h3>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/55">Treat delivery as part of the design process: build a useful first version, learn from how it works, and keep improving it.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section-space mx-auto max-w-6xl px-6">
        <p className="eyebrow">04 / Toolkit</p>
        <h2 className="mt-5 text-3xl sm:text-4xl">Tools I reach for.</h2>
        <div className="mt-8">
          <SkillsGrid />
        </div>
      </section>
    </main>
  );
}
