"use client";

import { useAudio } from "@/components/providers/AudioProvider";

export function MuteToggle() {
  const { muted, toggleMute } = useAudio();

  return (
    <button
      type="button"
      onClick={toggleMute}
      className="rounded-lg border border-[var(--ui-border)] bg-[var(--ui-surface)] px-3 py-2 text-xs font-medium text-[var(--ui-muted)] transition-colors hover:text-[var(--ui-text)]"
      aria-label={muted ? "Unmute sounds" : "Mute sounds"}
    >
      {muted ? "Unmute" : "Mute"}
    </button>
  );
}
