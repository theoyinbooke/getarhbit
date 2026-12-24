"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = ["Breathe in", "Hold", "Breathe out"];
const STEP_MS = 4000;

// Breathes only while it's on screen, starting from the in-breath each time.
export default function Breathing() {
  const circle = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(0);
  const [small, setSmall] = useState(false);

  useEffect(() => {
    if (!circle.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: ReturnType<typeof setTimeout>;
    const seen = new IntersectionObserver(([entry]) => {
      clearTimeout(timer);
      if (!entry.isIntersecting) return;
      setSmall(true);
      const breathe = (next: number) => {
        setStep(next);
        setSmall(next === 2);
        timer = setTimeout(() => breathe((next + 1) % 3), STEP_MS);
      };
      timer = setTimeout(() => breathe(0), 60);
    });
    seen.observe(circle.current);
    return () => {
      clearTimeout(timer);
      seen.disconnect();
    };
  }, []);

  return (
    <div ref={circle} className={`breath${small ? " small" : ""}`} aria-hidden="true">
      <i />
      <i />
      <i />
      <span>{STEPS[step]}</span>
    </div>
  );
}
