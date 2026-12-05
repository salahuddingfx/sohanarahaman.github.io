"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";

const phrases = ["reliable software", "clear interfaces", "useful systems"];

export function HeroTypewriter() {
  const [text, setText] = useState("");

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(phrases[0]);
      return;
    }

    let phraseIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timer: gsap.core.Tween | undefined;

    function tick() {
      const phrase = phrases[phraseIndex];
      characterIndex += deleting ? -1 : 1;
      setText(phrase.slice(0, characterIndex));

      if (!deleting && characterIndex === phrase.length) {
        deleting = true;
        timer = gsap.delayedCall(1.1, tick);
        return;
      }

      if (deleting && characterIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }

      timer = gsap.delayedCall(deleting ? 0.035 : 0.065, tick);
    }

    timer = gsap.delayedCall(0.3, tick);
    return () => {
      timer?.kill();
    };
  }, []);

  return (
    <p className="hero-typewriter mono mt-4" aria-label="I build reliable software, clear interfaces, and useful systems">
      <span className="hero-typewriter-label">I build</span>{" "}
      <span aria-hidden="true">{text}</span>
      <span className="type-caret" aria-hidden="true" />
    </p>
  );
}
