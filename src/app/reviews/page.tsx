import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, MessageSquareQuote } from "lucide-react";

export const metadata: Metadata = { title: "Reviews | Sohana Rahaman" };

export default function ReviewsPage() {
  return <main className="section-space mx-auto max-w-6xl px-6"><p className="eyebrow">05 / Reviews</p><div className="mt-8 grid min-h-[50vh] gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-start"><div><h1 className="max-w-md text-4xl leading-tight sm:text-5xl">A little room for kind words.</h1><p className="mt-6 max-w-sm leading-relaxed text-white/55">Only genuine feedback belongs here. No reviews have been published yet.</p></div><div className="border-y hairline py-10 sm:py-14"><MessageSquareQuote className="text-amber" size={28} strokeWidth={1.4} /><h2 className="mt-6 text-2xl">Reviews are on the way.</h2><p className="mt-3 max-w-lg text-sm leading-relaxed text-white/50">If we have worked together and you would like to share feedback, please get in touch. Reviews will be added here with permission.</p><Link href="/contact/" className="mt-7 inline-flex items-center gap-2 text-sm text-amber transition hover:text-cyan">Get in touch <ArrowUpRight size={17} /></Link></div></div></main>;
}
