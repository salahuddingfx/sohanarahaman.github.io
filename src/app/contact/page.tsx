import type { Metadata } from "next";
import { Github, Linkedin, Mail } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { portfolio } from "@/config/portfolio";

export const metadata: Metadata = { title: "Contact | Sohana Rahaman" };

export default function ContactPage() {
  return <main className="section-space mx-auto max-w-6xl px-6"><p className="eyebrow">04 / Contact</p><div className="mt-8 grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-12"><div><h1 className="max-w-md text-4xl leading-[.98] sm:text-5xl">Have a good problem?</h1><p className="mt-6 max-w-sm leading-relaxed text-white/55 sm:mt-8">Tell me what you are building, what is getting in the way, or what you are curious about.</p><div className="mt-8 space-y-4 text-sm sm:mt-10"><a className="flex items-center gap-3 break-all text-amber hover:text-cyan" href={`mailto:${portfolio.email}`}><Mail className="shrink-0" size={17} /> {portfolio.email}</a><a className="flex items-center gap-3 break-all text-white/60 hover:text-cyan" href={`https://github.com/${portfolio.github}`} target="_blank" rel="noreferrer"><Github className="shrink-0" size={17} /> github.com/{portfolio.github}</a><a className="flex items-center gap-3 text-white/60 hover:text-cyan" href={portfolio.linkedin} target="_blank" rel="noreferrer"><Linkedin className="shrink-0" size={17} /> LinkedIn</a></div></div><ContactForm /></div></main>;
}
