"use client";

import { useState } from "react";
import { portfolio } from "@/config/portfolio";

export function ProjectGrid() {
  const categories = ["All", ...Array.from(new Set(portfolio.projects.map((project) => project.category)))];
  const [filter, setFilter] = useState("All");
  const projects = filter === "All" ? portfolio.projects : portfolio.projects.filter((project) => project.category === filter);

  return <><div className="flex flex-wrap gap-2" aria-label="Filter projects">{categories.map((category) => <button key={category} onClick={() => setFilter(category)} aria-pressed={filter === category} className={`mono border px-3 py-2 text-[11px] transition ${filter === category ? "border-amber bg-amber text-ink" : "hairline text-white/50 hover:border-amber hover:text-amber"}`}>{category}</button>)}</div><div className="mt-8 grid gap-5 lg:grid-cols-2">{projects.map((project) => <article key={project.title} className="panel flex min-h-72 flex-col justify-between p-6 sm:p-8"><div><div className="mb-12 flex items-start justify-between"><span className="mono text-4xl text-amber/70">{project.number}</span><span className="eyebrow text-cyan">{project.category}</span></div><h2 className="text-2xl leading-tight">{project.title}</h2><p className="mt-4 max-w-xl text-sm leading-relaxed text-white/55">{project.description}</p></div><div className="mt-8 flex flex-wrap gap-3 border-t hairline pt-4">{project.tags.map((tag) => <span key={tag} className="mono text-[10px] text-white/40">#{tag}</span>)}</div></article>)}</div></>;
}
