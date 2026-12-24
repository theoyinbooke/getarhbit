"use client";

import { useEffect, useRef } from "react";

// [what it passes, how far across, how far down]
type Stop = [string, number, number];

const BRANCH_FOOT: Stop = [".branch", 250 / 640, 1];
const MARK_FOOT: Stop = [".end .mark", 0.45, 0.96];
const NIGHT: Stop[] = [
  [".night-leaf", 0.5, 0.1],
  [".night-leaf", 0.5, 0.9],
];

// Behind the pictures and around the words.
const WIDE: Stop[] = [
  [".phone", 0.9, 0.16],
  [".phone", 0.2, 1.04],
  ["#month h2", -0.22, 0.5],
  [".month", 0.3, 0.45],
  [".month", 0.8, 1.06],
  [".pair", 0.3, -0.05],
  [".pair", 0.4, 0.7],
  ...NIGHT,
  [".chat", -0.12, 0.5],
  [".clients", 0.14, -0.12],
  [".clients", 0.1, 1.15],
];
const NARROW: Stop[] = [
  ["#habits .wrap", 1.01, 0.04],
  [".phone", 0.5, 0.5],
  [".widget-list", 0.5, 0.5],
  ["#month .wrap", 1.01, 0.1],
  [".month", 0.5, 0.5],
  ["#partners .words", 1.02, 0.5],
  [".pair", 0.5, 0.6],
  ...NIGHT,
  ["#coach .wrap", -0.01, 0.3],
  ["#coach .wrap", 0.01, 1.1],
  ["#care .words", 1.02, 0.55],
  [".clients", 0.78, 0.04],
  [".clients", 0.4, 0.8],
];

const SAMPLES = 480;

// The hero's branch carries on down the page to the mark at the end, growing as you scroll.
// Sections marked data-grow get data-seen when they come into view, which starts their motion.
export default function Stem() {
  const ref = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = ref.current;
    const main = path?.closest("main");
    if (!path || !main) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let length = 0;
    // The lowest point reached by each part of the stem, so a scroll position finds its length fast.
    let depths: number[] = [];

    const grow = () => {
      if (still) return;
      const line = scrollY + innerHeight * 0.72;
      const reached = depths.findIndex((depth) => depth > line);
      const share = reached === -1 ? 1 : reached / SAMPLES;
      path.style.strokeDashoffset = `${length * (1 - share)}`;
    };

    const draw = () => {
      const page = main.getBoundingClientRect();
      const place = ([selector, across, down]: Stop) => {
        const box = main.querySelector(selector)!.getBoundingClientRect();
        return [box.left - page.left + box.width * across, box.top - page.top + box.height * down];
      };
      const wide = innerWidth > 820;
      const points = [BRANCH_FOOT, ...(wide ? WIDE : NARROW), MARK_FOOT].map(place);
      const scale = main.querySelector(".branch")!.clientWidth / 640;
      const pull = scale * 3 * (wide ? 1 : 0.9);

      let d = `M${points[0]}`;
      points.slice(0, -1).forEach((from, index) => {
        const to = points[index + 1];
        // The first curve leaves in the direction the hero's branch arrives.
        const before = points[index - 1] ?? [to[0] + 170 * pull, to[1] - 220 * pull];
        const after = points[index + 2] ?? to;
        const curve = [
          from[0] + (to[0] - before[0]) / 6,
          from[1] + (to[1] - before[1]) / 6,
          to[0] - (after[0] - from[0]) / 6,
          to[1] - (after[1] - from[1]) / 6,
          to[0],
          to[1],
        ];
        d += `C${curve.map((value) => value.toFixed(1))}`;
      });
      path.setAttribute("d", d);
      path.style.strokeWidth = `${9 * scale}`;
      if (still) return;

      length = path.getTotalLength();
      const top = page.top + scrollY;
      let lowest = 0;
      depths = Array.from({ length: SAMPLES + 1 }, (_, index) => {
        lowest = Math.max(lowest, path.getPointAtLength((length * index) / SAMPLES).y + top);
        return lowest;
      });
      path.style.strokeDasharray = `${length}`;
      grow();
    };

    const resized = new ResizeObserver(draw);
    resized.observe(main);
    addEventListener("scroll", grow, { passive: true });

    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          (entry.target as HTMLElement).dataset.seen = "";
          seen.unobserve(entry.target);
        }),
      { rootMargin: "0px 0px -22% 0px" },
    );
    main.querySelectorAll("[data-grow]").forEach((section) => seen.observe(section));

    return () => {
      resized.disconnect();
      seen.disconnect();
      removeEventListener("scroll", grow);
    };
  }, []);

  return (
    <svg className="stem" aria-hidden="true">
      <path ref={ref} />
    </svg>
  );
}
