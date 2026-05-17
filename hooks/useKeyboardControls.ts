"use client";

import { useEffect } from "react";
import { KEY_TO_DIRECTION } from "@/lib/game/constants";
import type { Direction } from "@/lib/game/types";

interface UseKeyboardControlsOptions {
  enabled: boolean;
  onDirection: (direction: Direction) => void;
  onPause?: () => void;
}

export function useKeyboardControls({
  enabled,
  onDirection,
  onPause,
}: UseKeyboardControlsOptions): void {
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onPause?.();
        return;
      }

      const direction = KEY_TO_DIRECTION[event.key];
      if (!direction) return;

      event.preventDefault();
      onDirection(direction);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enabled, onDirection, onPause]);
}
