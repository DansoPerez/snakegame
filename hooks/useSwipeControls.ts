"use client";

import { useEffect, useRef } from "react";
import type { Direction } from "@/lib/game/types";

const SWIPE_THRESHOLD = 40;

interface UseSwipeControlsOptions {
  enabled: boolean;
  targetRef: React.RefObject<HTMLElement | null>;
  onDirection: (direction: Direction) => void;
}

export function useSwipeControls({
  enabled,
  targetRef,
  onDirection,
}: UseSwipeControlsOptions): void {
  const startRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (!enabled) return;

    const element = targetRef.current;
    if (!element) return;

    const onTouchStart = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) return;
      startRef.current = { x: touch.clientX, y: touch.clientY };
    };

    const onTouchEnd = (event: TouchEvent) => {
      const start = startRef.current;
      const touch = event.changedTouches[0];
      if (!start || !touch) return;

      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      startRef.current = null;

      if (Math.abs(dx) < SWIPE_THRESHOLD && Math.abs(dy) < SWIPE_THRESHOLD) {
        return;
      }

      if (Math.abs(dx) > Math.abs(dy)) {
        onDirection(dx > 0 ? "right" : "left");
      } else {
        onDirection(dy > 0 ? "down" : "up");
      }
    };

    element.addEventListener("touchstart", onTouchStart, { passive: true });
    element.addEventListener("touchend", onTouchEnd, { passive: true });

    return () => {
      element.removeEventListener("touchstart", onTouchStart);
      element.removeEventListener("touchend", onTouchEnd);
    };
  }, [enabled, onDirection, targetRef]);
}
