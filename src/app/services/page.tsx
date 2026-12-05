import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export const metadata: Metadata = { title: "Services | Sohana Rahaman" };

const services = [
  { number: "01", title: "Full-stack applications", description: "End-to-end web products, connecting thoughtful interfaces to dependable data and APIs.", tools: ["Next.js", "React", "TypeScript", "MongoDB"] },
  { number: "02", title: "Backend and APIs", description: "Structured services and integrations designed around clear contracts, useful data models, and maintainable code.", tools: ["Node.js", "Express", "FastAPI", "PostgreSQL"] },
  { number: "03", title: "Interface engineering", description: "Responsive, accessible frontend experiences that make complex workflows easier to understand and use.", tools: ["React", "Tailwind CSS", "Redux", "Framer Motion"] },
];

export default function ServicesPage() {
  return <main className="section-space mx-auto max-w-6xl px-6"><p className="eyebrow">02 / Services</p><div className="mt-8 grid gap-8 lg:grid-cols-[.8fr_1.2fr]"><div><h1 className="max-w-md text-4xl leading-tight sm:text-5xl">From first sketch to shipped software.</h1><p className="mt-6 max-w-sm leading-relaxed text-white/55">Work is grounded in the tools and interests listed here. Share a project brief to discuss fit and scope.</p></div><div className="border-t hairline">{services.map((service) => <article key={service.number} className="grid gap-5 border-b hairline py-7 sm:grid-cols-[4rem_1fr]"><span className="mono text-sm text-amber">{service.number}</span><div><h2 className="text-2xl">{service.title}</h2><p className="mt-3 max-w-xl text-sm leading-relaxed text-white/55">{service.description}</p><div className="mt-5 flex flex-wrap gap-3">{service.tools.map((tool) => <span key={tool} className="mono text-[10px] text-white/40">{tool}</span>)}</div></div></article>)}</div></div><Link href="/contact/" className="mt-10 inline-flex items-center gap-2 bg-amber px-5 py-3 text-sm text-ink transition hover:bg-cyan">Discuss a project <ArrowUpRight size={17} /></Link></main>;
}
