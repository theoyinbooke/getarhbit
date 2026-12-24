import type { CSSProperties } from "react";
import { Check } from "lucide-react";

export type Vars = CSSProperties & Record<`--${string}`, string | number>;

// A row of days: "1" kept, "0" not kept, "-" nothing known.
export function Days({ days, color }: { days: string; color: string }) {
  return (
    <span className="days" style={{ "--c": color } as Vars} aria-hidden="true">
      {[...days].map((day, index) => (
        <i
          key={index}
          className={day === "1" ? "kept" : day === "-" ? "unknown" : undefined}
          style={{ "--i": index } as Vars}
        />
      ))}
    </span>
  );
}

// Today's leaf for one habit. Whatever holds it is `.done` when the habit is.
export function LeafCheck() {
  return (
    <span className="leaf-check">
      <i />
      <Check size={20} strokeWidth={2.8} aria-hidden="true" />
    </span>
  );
}
