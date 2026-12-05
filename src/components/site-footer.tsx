import Link from "next/link";
import { portfolio } from "@/config/portfolio";

export function SiteFooter() {
  return <footer className="border-t hairline px-6 py-8"><div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-xs text-white/35 sm:flex-row"><p className="mono">© {new Date().getFullYear()} {portfolio.name}</p><Link className="mono transition hover:text-amber" href="/reviews/">Reviews and feedback</Link></div></footer>;
}