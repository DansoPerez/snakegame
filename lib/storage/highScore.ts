const HIGH_SCORE_KEY = "snake_high_score";

export function getHighScore(): number {
  if (typeof window === "undefined") return 0;
  const raw = localStorage.getItem(HIGH_SCORE_KEY);
  const parsed = raw ? Number.parseInt(raw, 10) : 0;
  return Number.isFinite(parsed) ? parsed : 0;
}

export function setHighScore(score: number): boolean {
  if (typeof window === "undefined") return false;
  const current = getHighScore();
  if (score <= current) return false;
  localStorage.setItem(HIGH_SCORE_KEY, String(score));
  return true;
}
