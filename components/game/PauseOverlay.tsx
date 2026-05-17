"use client";

import { Button } from "@/components/ui/Button";

interface PauseOverlayProps {
  onResume: () => void;
  onQuit: () => void;
}

export function PauseOverlay({ onResume, onQuit }: PauseOverlayProps) {
  return (
    <div
      className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pause-title"
    >
      <div className="flex flex-col items-center gap-4 p-8 text-center">
        <h2
          id="pause-title"
          className="text-2xl font-bold text-white"
        >
          Paused
        </h2>
        <p className="text-sm text-zinc-300">Press ESC or tap Resume</p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button onClick={onResume}>Resume</Button>
          <Button variant="secondary" onClick={onQuit}>
            Main Menu
          </Button>
        </div>
      </div>
    </div>
  );
}
