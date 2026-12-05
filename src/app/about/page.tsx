import type { Metadata } from "next";
import { portfolio } from "@/config/portfolio";
import { SkillsGrid } from "@/components/skills-grid";

export const metadata: Metadata = { title: "About | Sohana Rahaman" };

export default function AboutPage() {
  return (
    <main>
      <section className="section-space mx-auto max-w-6xl px-6">
        <p className="eyebrow">01 / About</p>
        <div className="mt-8 grid gap-12 lg:grid-cols-[.7fr_1.3fr]">
          <h1 className="max-w-sm text-4xl leading-tight sm:text-5xl">
            Curiosity, with a shipping habit.
          </h1>
          <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-white/60">
            {portfolio.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>{portfolio.intro}</p>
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
      <section className="section-space border-y hairline bg-[#131819] px-6">
        <div className="mx-auto max-w-6xl">
          <p className="eyebrow">Journey</p>
          <div className="mt-10 max-w-4xl">
            {portfolio.timeline.map((item, index) => (
              <div
                key={item.title}
                className="grid gap-4 border-t hairline py-7 sm:grid-cols-[.4fr_1fr_.4fr] sm:gap-8"
              >
                <span className="mono text-sm text-amber">{item.year}</span>
                <div>
                  <h2 className="text-xl">{item.title}</h2>
                  <p className="mt-2 text-sm text-white/45">{item.place}</p>
                </div>
                <span className="mono text-xs uppercase text-white/35 sm:text-right">
                  0{index + 1} / {item.type}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section-space mx-auto max-w-6xl px-6">
        <p className="eyebrow">Toolkit</p>
        <div className="mt-8">
          <SkillsGrid />
        </div>
      </section>
    </main>
  );
}
