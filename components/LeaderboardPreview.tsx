import type { LeaderboardEntry } from "@/lib/leaderboard/types";

interface LeaderboardPreviewProps {
  entries: LeaderboardEntry[];
}

export function LeaderboardPreview({ entries }: LeaderboardPreviewProps) {
  if (entries.length === 0) {
    return (
      <div className="w-full rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-surface)] p-6 text-center">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--ui-muted)]">
          Global Top 3
        </h2>
        <p className="mt-2 text-sm text-[var(--ui-muted)]">
          No scores yet. Be the first!
        </p>
      </div>
    );
  }

  return (
    <div className="w-full rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-surface)] p-6">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-[var(--ui-muted)]">
        Global Top 3
      </h2>
      <ol className="space-y-2">
        {entries.map((entry, index) => (
          <li
            key={`${entry.name}-${entry.score}-${entry.createdAt}`}
            className="flex items-center justify-between rounded-lg bg-[var(--ui-bg)]/50 px-4 py-2"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--ui-accent)] text-xs font-bold text-[var(--ui-bg)]">
                {index + 1}
              </span>
              <span className="font-medium text-[var(--ui-text)]">
                {entry.name}
              </span>
            </span>
            <span className="font-mono text-sm font-semibold text-[var(--ui-accent)]">
              {entry.score}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
