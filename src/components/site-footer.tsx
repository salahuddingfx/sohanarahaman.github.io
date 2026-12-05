import Link from "next/link";
import { Linkedin, Mail } from "lucide-react";
import { siGithub } from "simple-icons";
import { portfolio } from "@/config/portfolio";

export function SiteFooter() {
  return (
    <footer className="border-t hairline px-6 py-6 sm:py-8">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 text-xs text-white/45 sm:flex-row sm:items-center">
        <p className="mono">© {new Date().getFullYear()} {portfolio.name}</p>
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex items-center gap-4" aria-label="Social links">
            <a className="social-link social-github" href={`https://github.com/${portfolio.github}`} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={siGithub.path} fill="currentColor" /></svg>
            </a>
            <a className="social-link social-linkedin" href={portfolio.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" title="LinkedIn">
              <Linkedin size={19} aria-hidden="true" />
            </a>
            <a className="social-link social-email" href={`mailto:${portfolio.email}`} aria-label="Email" title="Email"><Mail size={19} /></a>
          </div>
          <Link className="mono transition hover:text-amber" href="/reviews/">Reviews and feedback</Link>
        </div>
      </div>
    </footer>
  );
}