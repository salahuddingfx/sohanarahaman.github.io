import type { Metadata } from "next";
import { ProjectGrid } from "@/components/project-grid";

export const metadata: Metadata = { title: "Portfolio | Sohana Rahaman" };

export default function PortfolioPage() {
  return <main className="section-space mx-auto max-w-6xl px-6"><p className="eyebrow">03 / Portfolio</p><div className="mt-5 mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><h1 className="text-4xl sm:text-5xl">Selected work.</h1><p className="max-w-md text-sm leading-relaxed text-white/50">A selection of product, interface, and systems projects.</p></div><ProjectGrid /></main>;
}
