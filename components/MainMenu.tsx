"use client";

import Link from "next/link";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useAudio } from "@/components/providers/AudioProvider";
import { Button } from "@/components/ui/Button";
import { MuteToggle } from "@/components/ui/MuteToggle";
import { THEMES, type ThemeId } from "@/lib/themes";

export function MainMenu() {
  const { themeId, setThemeId } = useTheme();
  const { click } = useAudio();

  return (
    <div className="flex flex-col items-center gap-6">
      <div className="flex items-center gap-3">
        <label
          htmlFor="theme-select"
          className="text-sm font-medium text-[var(--ui-muted)]"
        >
          Theme
        </label>
        <select
          id="theme-select"
          value={themeId}
          onChange={(e) => {
            click();
            setThemeId(e.target.value as ThemeId);
          }}
          className="rounded-xl border border-[var(--ui-border)] bg-[var(--ui-surface)] px-3 py-2 text-sm text-[var(--ui-text)]"
        >
          {(Object.keys(THEMES) as ThemeId[]).map((id) => (
            <option key={id} value={id}>
              {THEMES[id].label}
            </option>
          ))}
        </select>
        <MuteToggle />
      </div>

      <Link href="/play" onClick={click}>
        <Button className="min-w-[200px] text-base">Play Now</Button>
      </Link>
    </div>
  );
}
