"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function MouseAura() {
  const auraRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const aura = auraRef.current;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!aura || !finePointer || reducedMotion) return;

    gsap.set(aura, { xPercent: -50, yPercent: -50, autoAlpha: 0 });
    const moveX = gsap.quickTo(aura, "x", { duration: 0.28, ease: "power3.out" });
    const moveY = gsap.quickTo(aura, "y", { duration: 0.28, ease: "power3.out" });
    let visible = false;

    function onPointerMove(event: PointerEvent) {
      moveX(event.clientX);
      moveY(event.clientY);
      if (!visible) {
        visible = true;
        gsap.to(aura, { autoAlpha: 1, duration: 0.2 });
      }
    }

    function hideAura() {
      visible = false;
      gsap.to(aura, { autoAlpha: 0, duration: 0.2 });
    }

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", hideAura);
    window.addEventListener("blur", hideAura);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", hideAura);
      window.removeEventListener("blur", hideAura);
      gsap.killTweensOf(aura);
    };
  }, []);

  return <div ref={auraRef} className="mouse-aura" aria-hidden="true"><span /></div>;
}
