"use client";

import { useState } from "react";
import { ChartNoAxesColumn, CircleCheck, Plus, Shield, Users } from "lucide-react";
import { Days, LeafCheck, type Vars } from "./Leaves";
import { left } from "./words";

const HABITS = [
  { name: "Drink water", note: "6 of 6", days: "111111", color: "var(--blue)" },
  { name: "Morning walk", note: "13 days", days: "111111", color: "var(--green)" },
  { name: "Read 10 pages", note: "5 days", days: "101111", color: "var(--violet)" },
  { name: "Strength training", note: "2 days", days: "100100", color: "var(--coral)" },
];
const WALK = 1;

// The phone and the widgets are one day: ticking a habit in one ticks it in the other.
export default function Today() {
  const [done, setDone] = useState([true, true, false, true]);
  const flip = (index: number) => setDone((was) => was.map((one, at) => (at === index ? !one : one)));

  const row = (index: number, note = false) => {
    const habit = HABITS[index];
    return (
      <button
        key={habit.name}
        type="button"
        className={`habit${done[index] ? " done" : ""}`}
        aria-pressed={done[index]}
        onClick={() => flip(index)}
        style={{ "--c": habit.color } as Vars}
      >
        <span className="habit-name">
          {habit.name}
          {note && <small>{habit.note}</small>}
        </span>
        <Days days={habit.days} color={habit.color} />
        <LeafCheck />
      </button>
    );
  };

  return (
    <div className="wrap two">
      <div className="phone" role="group" aria-label="Today in Arhbit">
        <div className="screen">
          <div className="status" aria-hidden="true">
            <b>9:41</b>
            <Signal />
          </div>
          <p className="phone-date">Thursday 24</p>
          <p className="phone-title" aria-live="polite">
            {left(done.filter((one) => !one).length, " today")}
          </p>
          {HABITS.map((_, index) => row(index, true))}
          <div className="tiles">
            <div style={{ "--b": "var(--tint)", "--f": "var(--tint-ink)" } as Vars}>
              <b>9</b> days
              <span>Scrolling in bed</span>
            </div>
            <div style={{ "--b": "var(--alert)", "--f": "var(--alert-ink)" } as Vars}>
              <b>24</b> days
              <span>Smoking</span>
            </div>
          </div>
          <div className="tabs" aria-hidden="true">
            <div>
              <span>
                <CircleCheck size={17} />
                Today
              </span>
              <Shield size={17} />
              <ChartNoAxesColumn size={17} />
              <Users size={17} />
              <u>M</u>
            </div>
            <i>
              <Plus size={22} strokeWidth={2.4} />
            </i>
          </div>
        </div>
      </div>

      <div className="words">
        <h2>
          Tap.
          <br />
          Done.
        </h2>
        <p className="sub">On your Home Screen too.</p>
        <div className="widgets">
          <button
            type="button"
            className={`widget-one${done[WALK] ? " done" : ""}`}
            aria-pressed={done[WALK]}
            onClick={() => flip(WALK)}
            style={{ "--c": HABITS[WALK].color } as Vars}
          >
            <LeafCheck />
            {HABITS[WALK].name}
          </button>
          <div className="widget-list">{[0, 1, 2].map((index) => row(index))}</div>
        </div>
      </div>
    </div>
  );
}

function Signal() {
  return (
    <svg width="58" height="13" viewBox="0 0 58 13" fill="currentColor">
      <rect y="8" width="3" height="5" rx="1" />
      <rect x="5" y="5.5" width="3" height="7.5" rx="1" />
      <rect x="10" y="3" width="3" height="10" rx="1" />
      <rect x="15" width="3" height="13" rx="1" />
      <rect x="35" y="2.5" width="18" height="8" rx="2" />
      <rect x="55.5" y="4.5" width="2" height="4" rx="1" />
      <rect x="33" y=".7" width="22" height="11.6" rx="3.6" fill="none" stroke="currentColor" opacity=".4" />
    </svg>
  );
}
