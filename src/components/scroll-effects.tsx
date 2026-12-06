"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export function ScrollEffects() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const revealElements = gsap.utils.toArray<HTMLElement>("main > *, main article:not([data-timeline-item]), .panel");
    const timelineElements = gsap.utils.toArray<HTMLElement>("[data-timeline-item]");
    const revealTargets = new Set([...revealElements, ...timelineElements]);
    const counters: Array<{ element: HTMLElement; tween: gsap.core.Tween }> = [];

    revealElements.forEach((element) => element.classList.add("scroll-reveal"));
    timelineElements.forEach((element) => element.classList.add("scroll-reveal", "timeline-reveal"));

    gsap.utils.toArray<HTMLElement>("main p.mono.text-3xl.text-amber").forEach((element) => {
      const label = element.dataset.countLabel ?? element.textContent?.trim() ?? "";
      element.dataset.countLabel = label;
      const match = label.match(/^(\d+)(\+?)$/);
      if (!match) return;

      const counter = { value: 0 };
      const target = Number(match[1]);
      const suffix = match[2];
      counters.push({
        element,
        tween: gsap.to(counter, {
          value: target,
          duration: 1,
          paused: true,
          ease: "none",
          onUpdate: () => { element.textContent = `${Math.round(counter.value)}${suffix}`; },
        }),
      });
    });

    const updateViewport = () => {
      const viewportHeight = window.innerHeight;

      revealTargets.forEach((element) => {
        const bounds = element.getBoundingClientRect();
        const visible = bounds.bottom > viewportHeight * 0.12 && bounds.top < viewportHeight * 0.88;
        element.classList.toggle("is-visible", visible);
      });

      counters.forEach(({ element, tween }) => {
        const progress = (viewportHeight * 0.88 - element.getBoundingClientRect().top) / (viewportHeight * 0.33);
        tween.progress(Math.max(0, Math.min(1, progress)));
      });
    };
    window.addEventListener("scroll", updateViewport, { passive: true });
    window.addEventListener("resize", updateViewport);
    updateViewport();

    return () => {
      window.removeEventListener("scroll", updateViewport);
      window.removeEventListener("resize", updateViewport);
      revealTargets.forEach((element) => element.classList.remove("scroll-reveal", "timeline-reveal", "is-visible"));
      counters.forEach(({ element, tween }) => {
        tween.kill();
        element.textContent = element.dataset.countLabel ?? element.textContent;
      });
    };
  }, [pathname]);

  return null;
}