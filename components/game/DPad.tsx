"use client";

import type { Direction } from "@/lib/game/types";

interface DPadProps {
  onDirection: (direction: Direction) => void;
  disabled?: boolean;
}

export function DPad({ onDirection, disabled }: DPadProps) {
  const btn =
    "flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--ui-border)] bg-[var(--ui-surface)] text-lg font-bold text-[var(--ui-text)] transition-colors active:bg-[var(--ui-accent)] active:text-[var(--ui-bg)] disabled:opacity-40";

  return (
    <div
      className="grid grid-cols-3 grid-rows-3 gap-1 md:hidden"
      aria-label="Directional controls"
    >
      <div />
      <button
        type="button"
        className={btn}
        disabled={disabled}
        onClick={() => onDirection("up")}
        aria-label="Up"
      >
        ↑
      </button>
      <div />
      <button
        type="button"
        className={btn}
        disabled={disabled}
        onClick={() => onDirection("left")}
        aria-label="Left"
      >
        ←
      </button>
      <div />
      <button
        type="button"
        className={btn}
        disabled={disabled}
        onClick={() => onDirection("right")}
        aria-label="Right"
      >
        →
      </button>
      <div />
      <button
        type="button"
        className={btn}
        disabled={disabled}
        onClick={() => onDirection("down")}
        aria-label="Down"
      >
        ↓
      </button>
      <div />
    </div>
  );
}
