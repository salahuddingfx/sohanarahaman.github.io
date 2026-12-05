"use client";

import { useState, type FormEvent } from "react";
import { Check, Send } from "lucide-react";
import { portfolio } from "@/config/portfolio";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const subject = `Portfolio message from ${String(form.get("name"))}`;
    const body = `${String(form.get("message"))}\n\nReply to: ${String(form.get("email"))}`;
    window.location.href = `mailto:${portfolio.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return <form onSubmit={handleSubmit} className="panel p-6 sm:p-10"><div className="grid gap-6 sm:grid-cols-2"><label className="mono text-xs text-white/45">Your name<input required name="name" autoComplete="name" className="mt-3 w-full border-b hairline bg-transparent py-3 font-sans text-base text-white outline-none transition focus:border-amber" /></label><label className="mono text-xs text-white/45">Your email<input required type="email" name="email" autoComplete="email" className="mt-3 w-full border-b hairline bg-transparent py-3 font-sans text-base text-white outline-none transition focus:border-amber" /></label></div><label className="mono mt-8 block text-xs text-white/45">Your message<textarea required name="message" rows={5} className="mt-3 w-full resize-y border-b hairline bg-transparent py-3 font-sans text-base text-white outline-none transition focus:border-amber" /></label><button className="mt-8 flex items-center gap-3 bg-amber px-5 py-3 text-sm text-ink transition hover:bg-cyan">{sent ? <>Email draft opened <Check size={17} /></> : <>Open email draft <Send size={16} /></>}</button><p className="mt-4 text-xs text-white/35">Your email app opens with the message ready to send.</p></form>;
}
