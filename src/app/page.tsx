"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Code2, Github, Mail, Mouse } from "lucide-react";
import { portfolio, type Project } from "@/config/portfolio";
import { SkillsGrid } from "@/components/skills-grid";
import { HeroTypewriter } from "@/components/hero-typewriter";

export default function Home() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", ...Array.from(new Set(portfolio.projects.map((project) => project.category)))];
  const projects = useMemo(() => filter === "All" ? portfolio.projects : portfolio.projects.filter((project) => project.category === filter), [filter]);

  return (
    <main>
      <section id="top" className="grid-lines relative flex min-h-[calc(100svh-5rem)] items-center overflow-hidden px-6 pb-8 pt-12 sm:pb-16 sm:pt-28">
        <div className="mx-auto grid w-full max-w-6xl gap-6 lg:grid-cols-[1.3fr_.7fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow mb-6 sm:mb-8">Sohana Rahaman <span className="mx-2 text-white/30">/</span> Software Engineer <span className="ml-2 inline-block h-2 w-2 rounded-full bg-cyan shadow-[0_0_14px_#69d4d1]" /></p>
            <h1 className="max-w-4xl text-3xl font-medium leading-[1.02] tracking-[-.06em] sm:text-5xl lg:text-[5.5rem]">Build software<br /><span className="text-amber">that stays useful.</span></h1>
            <HeroTypewriter />
            <div className="mt-6 max-w-md border-t hairline pt-4 sm:mt-8 sm:pt-6">
              <p className="max-w-md text-base leading-relaxed text-white/60 sm:text-lg">{portfolio.intro}</p>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xs lg:mb-4">
            <div className="absolute -right-5 -top-5 h-24 w-24 border-r border-t border-amber/70" />
            <div className="panel hidden p-6 sm:block"><p className="mono mb-20 text-xs text-white/40">/profile/sohana-rahaman</p><div className="flex items-end justify-between"><div><p className="text-5xl font-medium text-cyan">SR</p><p className="mt-3 text-sm text-white/55">Full-stack engineer<br />and systems thinker.</p></div><Code2 className="text-amber" size={32} strokeWidth={1} /></div></div>
            <div className="panel flex items-center justify-between gap-4 p-4 sm:hidden"><div className="flex items-center gap-3"><span className="brand-mark grid h-11 w-11 place-items-center text-sm text-cyan">SR</span><span className="text-sm text-white/65">Full-stack engineer<br />Cox&apos;s Bazar, UTC+6</span></div><Code2 className="shrink-0 text-amber" size={24} strokeWidth={1.5} /></div>
            <p className="mono mt-4 hidden text-right text-[10px] uppercase tracking-widest text-white/35 sm:block">Cox&apos;s Bazar // UTC+6</p>
          </div>
        </div>
        <a href="#about" className="hero-scroll-hint" aria-label="Scroll to the about section">
          <span className="hero-scroll-mouse"><Mouse size={25} strokeWidth={1.5} /><span className="hero-scroll-wheel" /></span>
          <span className="mono">Scroll to explore</span>
        </a>
      </section>

      <section id="about" className="section-space mx-auto max-w-6xl px-6"><div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow">01 / About</p><h2 className="mt-5 max-w-sm text-4xl leading-tight">Curiosity, with a shipping habit.</h2></div><div className="max-w-2xl space-y-6 text-lg leading-relaxed text-white/60">{portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<div className="grid grid-cols-2 gap-6 border-t hairline pt-6 sm:grid-cols-3"><div><p className="mono text-3xl text-amber">03+</p><p className="mt-1 text-xs text-white/40">years learning</p></div><div><p className="mono text-3xl text-amber">20+</p><p className="mt-1 text-xs text-white/40">technologies explored</p></div><div><p className="mono text-3xl text-amber">∞</p><p className="mt-1 text-xs text-white/40">questions asked</p></div></div></div></div></section>

      <section id="skills" className="section-space border-y hairline bg-surface px-6"><div className="mx-auto max-w-6xl"><p className="eyebrow">02 / Toolkit</p><div className="mt-8"><SkillsGrid /></div></div></section>

      <section id="projects" className="section-space mx-auto max-w-6xl px-6"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="eyebrow">03 / Selected work</p><h2 className="mt-5 text-4xl">Things I have made.</h2></div><div className="flex gap-2">{categories.map((category) => <button key={category} onClick={() => setFilter(category)} className={`mono border px-3 py-2 text-[11px] transition ${filter === category ? "border-amber bg-amber text-ink" : "hairline text-white/50 hover:border-amber hover:text-amber"}`}>{category}</button>)}</div></div><div className="mt-12 grid gap-5 lg:grid-cols-3">{projects.map((project: Project) => <article key={project.title} className="panel group flex min-h-[28rem] flex-col justify-between p-6 transition"><div><div className="mb-16 flex items-start justify-between"><span className="mono text-4xl text-amber/70">{project.number}</span><a href={`https://github.com/${portfolio.github}`} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`} className="text-white/40 transition hover:text-cyan"><Github size={20} /></a></div><p className="eyebrow text-cyan">{project.category}</p><h3 className="mt-3 text-2xl leading-tight">{project.title}</h3><p className="mt-4 text-sm leading-relaxed text-white/55">{project.description}</p></div><div><div className="mb-5 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="mono text-[10px] text-white/35">#{tag}</span>)}</div><a href="#contact" className="flex items-center justify-between border-t hairline pt-4 text-sm text-white/55 transition group-hover:text-amber">Discuss a similar idea <ArrowUpRight size={17} /></a></div></article>)}</div></section>

      <section id="journey" className="section-space border-y hairline bg-[#131819] px-6"><div className="mx-auto max-w-6xl"><p className="eyebrow">04 / Journey</p><div className="mt-10 max-w-4xl">{portfolio.timeline.map((item, index) => <div key={item.title} className="grid gap-4 border-t hairline py-7 sm:grid-cols-[.4fr_1fr_.4fr] sm:gap-8"><span className="mono text-sm text-amber">{item.year}</span><div><h3 className="text-xl">{item.title}</h3><p className="mt-2 text-sm text-white/45">{item.place}</p></div><span className="mono text-xs uppercase text-white/35 sm:text-right">0{index + 1} / {item.type}</span></div>)}</div></div></section>

      <section id="contact" className="section-space mx-auto max-w-6xl px-6">
        <div className="panel flex flex-col justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="max-w-xl">
            <p className="eyebrow">05 / Contact</p>
            <h2 className="mt-4 text-3xl leading-tight sm:text-4xl">Let&apos;s make something useful.</h2>
            <p className="mt-3 text-sm leading-relaxed text-white/55">Have a thoughtful project or a good problem to solve? I&apos;d like to hear about it.</p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a className="inline-flex items-center gap-2 text-sm text-white/65 transition hover:text-amber" href={`mailto:${portfolio.email}`}><Mail size={17} /> Email me</a>
            <Link href="/contact/" className="inline-flex items-center gap-2 rounded-full bg-amber px-5 py-3 text-sm text-ink transition hover:bg-cyan">Contact page <ArrowUpRight size={17} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}