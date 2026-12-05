"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ScrollEffects() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reducedMotion) return;

      gsap.utils.toArray<HTMLElement>("main > *, main article, .panel").forEach((element) => {
        gsap.fromTo(element, { autoAlpha: 0, y: 44 }, {
          autoAlpha: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: element,
            start: "top 92%",
            end: "top 58%",
            scrub: 0.55,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("main p.mono.text-3xl.text-amber").forEach((element) => {
        const label = element.dataset.countLabel ?? element.textContent?.trim() ?? "";
        element.dataset.countLabel = label;
        const match = label.match(/^(\d+)(\+?)$/);
        if (!match) return;

        const target = Number(match[1]);
        const suffix = match[2];
        const counter = { value: 0 };
        gsap.fromTo(counter, { value: 0 }, {
          value: target,
          duration: 1,
          ease: "none",
          onUpdate: () => {
            element.textContent = `${Math.round(counter.value)}${suffix}`;
          },
          scrollTrigger: {
            trigger: element,
            start: "top 88%",
            end: "top 55%",
            scrub: 0.2,
          },
        });
      });
    });

    return () => context.revert();
  }, [pathname]);

  return null;
}