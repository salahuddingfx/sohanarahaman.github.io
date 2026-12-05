import type { Metadata } from "next";
import { IBM_Plex_Mono, Space_Grotesk } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteNav } from "@/components/site-nav";
import { ScrollEffects } from "@/components/scroll-effects";
import { SiteControls } from "@/components/site-controls";
import { MouseAura } from "@/components/mouse-aura";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });
const ibmPlexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-ibm-plex-mono" });

export const metadata: Metadata = { title: "Sohana Rahaman | Software Engineer", description: "Portfolio of Sohana Rahaman, a software engineer building reliable full-stack products." };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${spaceGrotesk.variable} ${ibmPlexMono.variable}`}><ScrollEffects /><MouseAura /><SiteNav /><SiteControls /><div className="min-h-screen pt-20">{children}</div><SiteFooter /></body></html>;
}