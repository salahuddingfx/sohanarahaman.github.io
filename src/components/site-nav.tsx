"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/site-controls";

const nav = [
  { label: "Home", swap: "Start", href: "/" },
  { label: "About", swap: "Profile", href: "/about/" },
  { label: "Services", swap: "What I do", href: "/services/" },
  { label: "Portfolio", swap: "Selected work", href: "/portfolio/" },
  { label: "Contact", swap: "Say hello", href: "/contact/" },
  { label: "Reviews", swap: "Feedback", href: "/reviews/" },
];

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeNavLabel, setActiveNavLabel] = useState<string | null>(null);
  const pathname = usePathname() ?? "/";
  const currentPath = pathname === "/" ? "/" : `${pathname.replace(/\/+$/, "")}/`;

  return (
    <header className={`site-nav fixed left-1/2 top-3 z-30 w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2 border hairline ${menuOpen ? "rounded-2xl" : "rounded-full"}`}>
      <div className="mx-auto flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
        <Link href="/" className="mono flex items-center gap-2 text-sm" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark flex h-8 w-8 items-center justify-center text-amber">S</span>
          <span>sohana<span className="text-amber">.dev</span></span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-4 xl:ml-auto xl:mr-5 xl:flex">
          {nav.map((item, index) => (
            <Link
              key={item.label}
              href={item.href}
              aria-label={item.label}
              aria-current={currentPath === item.href ? "page" : undefined}
              onMouseEnter={() => setActiveNavLabel(item.label)}
              onMouseLeave={() => setActiveNavLabel(null)}
              onFocus={() => setActiveNavLabel(item.label)}
              onBlur={() => setActiveNavLabel(null)}
              className={`nav-swap-link mono text-xs text-white/55 transition hover:text-amber ${activeNavLabel === item.label ? "is-swapped" : ""}`}
            >
              <span className="text-amber/70">0{index + 1}</span>
              <span className="nav-swap-window">
                <span key={activeNavLabel === item.label ? item.swap : item.label} className="nav-swap-text">
                  {activeNavLabel === item.label ? item.swap : item.label}
                </span>
              </span>
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2 xl:border-l xl:border-white/20 xl:pl-4"><ThemeToggle /><button onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} className="glass-button xl:hidden">{menuOpen ? <X size={19} /> : <Menu size={19} />}</button></div>
      </div>
      {menuOpen && <nav aria-label="Mobile navigation" className="flex flex-col gap-3 border-t hairline px-5 py-5 xl:hidden">{nav.map((item) => <Link onClick={() => setMenuOpen(false)} key={item.label} href={item.href} aria-current={currentPath === item.href ? "page" : undefined} className="mobile-nav-link mono rounded-xl px-3 py-2 text-sm text-white/70 transition hover:bg-white/10">{item.label}</Link>)}</nav>}
    </header>
  );
}