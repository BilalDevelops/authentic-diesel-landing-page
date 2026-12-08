"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/content/site";

const DURATION = 1400;
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

/**
 * Server HTML always contains the final numbers (good for SEO and no-JS).
 * If the bar starts below the fold, it resets to 0 and counts up the first
 * time it scrolls into view. Skipped for prefers-reduced-motion.
 */
export function StatsCounter() {
  const ref = useRef<HTMLDListElement>(null);
  const [values, setValues] = useState<number[] | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return; // already visible: keep final values

    let frame = 0;
    // Hidden below the fold, so resetting to 0 is never seen.
    setValues(stats.map(() => 0));

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - start) / DURATION);
          setValues(stats.map((s) => Math.round(s.value * easeOut(t))));
          if (t < 1) frame = requestAnimationFrame(tick);
          else setValues(null);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <dl ref={ref} className="container-page grid grid-cols-2 gap-y-10 py-14 lg:grid-cols-4 lg:py-16">
      {stats.map((s, i) => (
        <div
          key={s.label}
          className={`flex flex-col-reverse items-center text-center ${i % 2 === 1 ? "border-l border-white/20" : ""} ${
            i === 2 ? "lg:border-l lg:border-white/20" : ""
          }`}
        >
          <dt className="mt-2 font-display text-base font-semibold tracking-[0.14em] text-sky-100 uppercase sm:text-lg">
            {s.label}
          </dt>
          <dd className="font-display text-6xl leading-none font-bold text-white tabular-nums sm:text-7xl">
            {values ? values[i] : s.value}
            {s.suffix}
          </dd>
        </div>
      ))}
    </dl>
  );
}
