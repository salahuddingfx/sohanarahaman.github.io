"use client";

import { useMemo, useState } from "react";
import { ArrowDownRight, ArrowUpRight, Check, Code2, ExternalLink, Github, Linkedin, Mail, Menu, Send, X } from "lucide-react";
import { portfolio, type Project } from "@/config/portfolio";

const nav = ["About", "Skills", "Projects", "Journey", "Contact"];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All");
  const [sent, setSent] = useState(false);
  const categories = ["All", ...Array.from(new Set(portfolio.projects.map((project) => project.category)))];
  const projects = useMemo(() => filter === "All" ? portfolio.projects : portfolio.projects.filter((project) => project.category === filter), [filter]);
  const closeMenu = () => setMenuOpen(false);
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Portfolio message from ${String(form.get("name"))}`;
    const body = `${String(form.get("message"))}\n\nReply to: ${String(form.get("email"))}`;
    window.location.href = `mailto:${portfolio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <main>
      <header className="fixed inset-x-0 top-0 z-30 border-b hairline bg-ink/90 backdrop-blur-md">
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
          <a href="#top" className="mono flex items-center gap-2 text-sm"><span className="flex h-8 w-8 items-center justify-center border border-amber text-amber">S</span><span>sohana<span className="text-amber">.dev</span></span></a>
          <nav className="hidden items-center gap-8 md:flex">{nav.map((item, index) => <a key={item} href={`#${item.toLowerCase()}`} className="mono text-xs text-white/55 transition hover:text-amber"><span className="text-amber/70">0{index + 1}</span> {item}</a>)}</nav>
          <button onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" className="p-2 md:hidden">{menuOpen ? <X size={20} /> : <Menu size={20} />}</button>
        </div>
        {menuOpen && <nav className="flex flex-col gap-5 border-t hairline bg-ink px-6 py-6 md:hidden">{nav.map((item) => <a onClick={closeMenu} key={item} href={`#${item.toLowerCase()}`} className="mono text-sm text-white/70">{item}</a>)}</nav>}
      </header>

      <section id="top" className="grid-lines relative flex min-h-screen items-center overflow-hidden px-6 pb-16 pt-32">
        <div className="mx-auto grid w-full max-w-6xl gap-16 lg:grid-cols-[1.3fr_.7fr] lg:items-end">
          <div>
            <p className="eyebrow mb-8">Available for thoughtful work <span className="ml-2 inline-block h-2 w-2 rounded-full bg-cyan shadow-[0_0_14px_#69d4d1]" /></p>
            <h1 className="max-w-4xl text-5xl font-medium leading-[.95] tracking-[-.06em] sm:text-7xl lg:text-[7.6rem]">Software that<br /><span className="text-amber">stays useful.</span></h1>
            <div className="mt-12 flex flex-col justify-between gap-8 border-t hairline pt-6 sm:flex-row sm:items-end">
              <p className="max-w-md text-lg leading-relaxed text-white/60">{portfolio.intro}</p>
              <a href="#projects" className="group flex items-center gap-2 text-sm text-amber">Explore selected work <ArrowDownRight className="transition group-hover:translate-x-1 group-hover:translate-y-1" size={18} /></a>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-xs lg:mb-4">
            <div className="absolute -right-5 -top-5 h-24 w-24 border-r border-t border-amber/70" />
            <div className="panel p-6"><p className="mono mb-20 text-xs text-white/40">/profile/sohana-rahaman</p><div className="flex items-end justify-between"><div><p className="text-5xl font-medium text-cyan">SR</p><p className="mt-3 text-sm text-white/55">Full-stack engineer<br />and systems thinker.</p></div><Code2 className="text-amber" size={32} strokeWidth={1} /></div></div>
            <p className="mono mt-4 text-right text-[10px] uppercase tracking-widest text-white/35">Cox&apos;s Bazar // UTC+6</p>
          </div>
        </div>
      </section>

      <section id="about" className="section-space mx-auto max-w-6xl px-6"><div className="grid gap-12 lg:grid-cols-[.7fr_1.3fr]"><div><p className="eyebrow">01 / About</p><h2 className="mt-5 max-w-sm text-4xl leading-tight">Curiosity, with a shipping habit.</h2></div><div className="max-w-2xl space-y-6 text-lg leading-relaxed text-white/60">{portfolio.about.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}<div className="grid grid-cols-2 gap-6 border-t hairline pt-6 sm:grid-cols-3"><div><p className="mono text-3xl text-amber">03+</p><p className="mt-1 text-xs text-white/40">years learning</p></div><div><p className="mono text-3xl text-amber">20+</p><p className="mt-1 text-xs text-white/40">technologies explored</p></div><div><p className="mono text-3xl text-amber">∞</p><p className="mt-1 text-xs text-white/40">questions asked</p></div></div></div></div></section>

      <section id="skills" className="section-space border-y hairline bg-[#131819] px-6"><div className="mx-auto max-w-6xl"><p className="eyebrow">02 / Toolkit</p><div className="mt-10 grid gap-px overflow-hidden border hairline bg-white/10 sm:grid-cols-2 lg:grid-cols-3">{portfolio.skills.map((group, index) => <div key={group.label} className="bg-[#131819] p-7"><div className="mb-12 flex items-start justify-between"><h3 className="text-xl">{group.label}</h3><span className="mono text-xs text-amber/70">0{index + 1}</span></div><div className="flex flex-wrap gap-2">{group.items.map((item) => <span key={item} className="mono border hairline px-2 py-1 text-[11px] text-white/55">{item}</span>)}</div></div>)}</div></div></section>

      <section id="projects" className="section-space mx-auto max-w-6xl px-6"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="eyebrow">03 / Selected work</p><h2 className="mt-5 text-4xl">Things I have made.</h2></div><div className="flex gap-2">{categories.map((category) => <button key={category} onClick={() => setFilter(category)} className={`mono border px-3 py-2 text-[11px] transition ${filter === category ? "border-amber bg-amber text-ink" : "hairline text-white/50 hover:border-amber hover:text-amber"}`}>{category}</button>)}</div></div><div className="mt-12 grid gap-5 lg:grid-cols-3">{projects.map((project: Project) => <article key={project.title} className="panel group flex min-h-[28rem] flex-col justify-between p-6 transition"><div><div className="mb-16 flex items-start justify-between"><span className="mono text-4xl text-amber/70">{project.number}</span><a href={`https://github.com/${portfolio.github}`} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`} className="text-white/40 transition hover:text-cyan"><Github size={20} /></a></div><p className="eyebrow text-cyan">{project.category}</p><h3 className="mt-3 text-2xl leading-tight">{project.title}</h3><p className="mt-4 text-sm leading-relaxed text-white/55">{project.description}</p></div><div><div className="mb-5 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="mono text-[10px] text-white/35">#{tag}</span>)}</div><a href="#contact" className="flex items-center justify-between border-t hairline pt-4 text-sm text-white/55 transition group-hover:text-amber">Discuss a similar idea <ArrowUpRight size={17} /></a></div></article>)}</div></section>

      <section id="journey" className="section-space border-y hairline bg-[#131819] px-6"><div className="mx-auto max-w-6xl"><p className="eyebrow">04 / Journey</p><div className="mt-10 max-w-4xl">{portfolio.timeline.map((item, index) => <div key={item.title} className="grid gap-4 border-t hairline py-7 sm:grid-cols-[.4fr_1fr_.4fr] sm:gap-8"><span className="mono text-sm text-amber">{item.year}</span><div><h3 className="text-xl">{item.title}</h3><p className="mt-2 text-sm text-white/45">{item.place}</p></div><span className="mono text-xs uppercase text-white/35 sm:text-right">0{index + 1} / {item.type}</span></div>)}</div></div></section>

      <section id="contact" className="section-space mx-auto max-w-6xl px-6"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow">05 / Contact</p><h2 className="mt-5 max-w-md text-5xl leading-[.95]">Have a good problem?</h2><p className="mt-8 max-w-sm leading-relaxed text-white/55">Tell me what you are building, what is getting in the way, or what you are curious about.</p><div className="mt-10 space-y-3 text-sm"><a className="flex items-center gap-3 text-amber hover:text-cyan" href={`mailto:${portfolio.email}`}><Mail size={17} /> {portfolio.email}</a><a className="flex items-center gap-3 text-white/60 hover:text-cyan" href={`https://github.com/${portfolio.github}`}><Github size={17} /> github.com/{portfolio.github}</a><a className="flex items-center gap-3 text-white/60 hover:text-cyan" href={portfolio.linkedin}><Linkedin size={17} /> LinkedIn</a></div></div><form onSubmit={handleSubmit} className="panel p-6 sm:p-10"><div className="grid gap-6 sm:grid-cols-2"><label className="mono text-xs text-white/45">Your name<input required name="name" className="mt-3 w-full border-b hairline bg-transparent py-3 font-sans text-base text-white outline-none transition focus:border-amber" /></label><label className="mono text-xs text-white/45">Your email<input required type="email" name="email" className="mt-3 w-full border-b hairline bg-transparent py-3 font-sans text-base text-white outline-none transition focus:border-amber" /></label></div><label className="mono mt-8 block text-xs text-white/45">Your message<textarea required name="message" rows={5} className="mt-3 w-full resize-none border-b hairline bg-transparent py-3 font-sans text-base text-white outline-none transition focus:border-amber" /></label><button className="mt-8 flex items-center gap-3 bg-amber px-5 py-3 text-sm text-ink transition hover:bg-cyan">{sent ? <>Message ready <Check size={17} /></> : <>Open email draft <Send size={16} /></>}</button><p className="mt-4 text-xs text-white/35">This form opens your email client with the message prepared.</p></form></div></section>

      <footer className="border-t hairline px-6 py-8"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-xs text-white/35 sm:flex-row"><p className="mono">© {new Date().getFullYear()} {portfolio.name}</p><p className="mono">Designed and built with care <ExternalLink className="ml-1 inline" size={12} /></p></div></footer>
    </main>
  );
}