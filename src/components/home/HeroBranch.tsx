"use client";

import { useState } from "react";
import { BookOpen, Droplets, Dumbbell, Footprints, Heart, Moon, type LucideIcon } from "lucide-react";
import type { Vars } from "./Leaves";
import { left } from "./words";

const WIDTH = 640;
const HEIGHT = 860;
const STEM = [
  [250, 860],
  [420, 640],
  [120, 400],
  [330, 150],
];

type Leaf = { name: string; Icon: LucideIcon; color: string; at: number; size: number; turn: number; flip?: boolean };

// From the bottom of the branch to the top. `at` is how far up the stem a leaf hangs.
const LEAVES: Leaf[] = [
  { name: "Drink water", Icon: Droplets, color: "var(--blue)", at: 0.13, size: 112, turn: 16 },
  { name: "Morning walk", Icon: Footprints, color: "var(--green)", at: 0.27, size: 136, turn: 12, flip: true },
  { name: "Strength training", Icon: Dumbbell, color: "var(--coral)", at: 0.5, size: 146, turn: 8 },
  { name: "Sleep by 11", Icon: Moon, color: "var(--orchid)", at: 0.62, size: 138, turn: 8, flip: true },
  { name: "Call home", Icon: Heart, color: "var(--teal)", at: 0.82, size: 126, turn: 18 },
  { name: "Read 10 pages", Icon: BookOpen, color: "var(--violet)", at: 1, size: 176, turn: -16, flip: true },
];

function onStem(t: number) {
  const [x, y] = [0, 1].map(
    (axis) =>
      (1 - t) ** 3 * STEM[0][axis] +
      3 * (1 - t) ** 2 * t * STEM[1][axis] +
      3 * (1 - t) * t ** 2 * STEM[2][axis] +
      t ** 3 * STEM[3][axis],
  );
  return { left: `${((x / WIDTH) * 100).toFixed(2)}%`, top: `${((y / HEIGHT) * 100).toFixed(2)}%` };
}

export default function HeroBranch() {
  const [done, setDone] = useState(() => LEAVES.map((_, index) => index < LEAVES.length - 1));

  return (
    <div className="branch">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} aria-hidden="true">
        <path pathLength={1} d={`M${STEM[0]}C${STEM[1]} ${STEM[2]} ${STEM[3]}`} />
      </svg>
      <span className="branch-count" aria-live="polite">
        {left(done.filter((one) => !one).length)}
      </span>
      {LEAVES.map(({ name, Icon, color, at, size, turn, flip }, index) => (
        <button
          key={name}
          type="button"
          className={`branch-leaf${flip ? " flip" : ""}${done[index] ? " done" : ""}`}
          aria-label={name}
          aria-pressed={done[index]}
          onClick={() => setDone((was) => was.map((one, at) => (at === index ? !one : one)))}
          style={
            {
              ...onStem(at),
              "--w": `${((size / WIDTH) * 100).toFixed(2)}cqw`,
              "--c": color,
              "--turn": `${turn}deg`,
              "--i": index,
            } as Vars
          }
        >
          <span>
            <i />
            <Icon strokeWidth={1.9} aria-hidden="true" />
          </span>
        </button>
      ))}
    </div>
  );
}
