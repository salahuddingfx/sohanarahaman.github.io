"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

const nav = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about/" },
  { label: "Services", href: "/services/" },
  { label: "Portfolio", href: "/portfolio/" },
  { label: "Contact", href: "/contact/" },
  { label: "Reviews", href: "/reviews/" },
];

export function SiteNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b hairline bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="mono flex items-center gap-2 text-sm" onClick={() => setMenuOpen(false)}>
          <span className="flex h-8 w-8 items-center justify-center border border-amber text-amber">S</span>
          <span>sohana<span className="text-amber">.dev</span></span>
        </Link>
        <nav aria-label="Main navigation" className="hidden items-center gap-5 xl:flex">
          {nav.map((item, index) => <Link key={item.label} href={item.href} className="mono text-xs text-white/55 transition hover:text-amber"><span className="text-amber/70">0{index + 1}</span> {item.label}</Link>)}
        </nav>
        <button onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} className="p-2 xl:hidden">
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {menuOpen && <nav aria-label="Mobile navigation" className="flex flex-col gap-5 border-t hairline bg-ink px-6 py-6 xl:hidden">{nav.map((item) => <Link onClick={() => setMenuOpen(false)} key={item.label} href={item.href} className="mono text-sm text-white/70">{item.label}</Link>)}</nav>}
    </header>
  );
}