import type { LeaderboardEntry, LeaderboardSubmit } from "./types";

const MAX_ENTRIES = 100;
const TOP_LIMIT = 10;

declare global {
  var __snakeLeaderboard: LeaderboardEntry[] | undefined;
}

function getStore(): LeaderboardEntry[] {
  if (!globalThis.__snakeLeaderboard) {
    globalThis.__snakeLeaderboard = [];
  }
  return globalThis.__snakeLeaderboard;
}

function sortEntries(entries: LeaderboardEntry[]): LeaderboardEntry[] {
  return [...entries].sort(
    (a, b) => b.score - a.score || a.createdAt.localeCompare(b.createdAt),
  );
}

export async function getTopScores(limit = TOP_LIMIT): Promise<LeaderboardEntry[]> {
  return sortEntries(getStore()).slice(0, limit);
}

export async function submitScore(
  data: LeaderboardSubmit,
): Promise<{ ok: boolean; rank: number | null; error?: string }> {
  const name = data.name.trim().slice(0, 20);
  const score = Math.floor(data.score);

  if (!name || name.length < 1) {
    return { ok: false, rank: null, error: "Name is required" };
  }

  if (score < 1 || score > 999_999) {
    return { ok: false, rank: null, error: "Invalid score" };
  }

  const entry: LeaderboardEntry = {
    name,
    score,
    createdAt: new Date().toISOString(),
  };

  const entries = sortEntries([...getStore(), entry]).slice(0, MAX_ENTRIES);
  globalThis.__snakeLeaderboard = entries;

  const rank = entries.findIndex(
    (e) =>
      e.name === entry.name &&
      e.score === entry.score &&
      e.createdAt === entry.createdAt,
  );

  return { ok: true, rank: rank >= 0 ? rank + 1 : null };
}
