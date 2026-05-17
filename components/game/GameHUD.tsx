interface GameHUDProps {
  score: number;
  highScore: number;
  onPause: () => void;
}

export function GameHUD({ score, highScore, onPause }: GameHUDProps) {
  return (
    <div className="flex w-full max-w-md items-center justify-between gap-4 px-1">
      <div className="flex gap-6">
        <div>
          <p className="text-xs uppercase tracking-wider text-[var(--ui-muted)]">
            Score
          </p>
          <p className="font-mono text-2xl font-bold text-[var(--ui-text)]">
            {score}
          </p>
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-[var(--ui-muted)]">
            Best
          </p>
          <p className="font-mono text-2xl font-bold text-[var(--ui-accent)]">
            {highScore}
          </p>
        </div>
      </div>
      <button
        type="button"
        onClick={onPause}
        className="rounded-xl border border-[var(--ui-border)] bg-[var(--ui-surface)] px-4 py-2 text-sm font-semibold text-[var(--ui-text)] transition-colors hover:border-[var(--ui-accent)]"
        aria-label="Pause game"
      >
        Pause
      </button>
    </div>
  );
}
