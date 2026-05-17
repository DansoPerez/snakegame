const WINDOW_MS = 60_000;
const MAX_REQUESTS = 10;

interface RateLimitEntry {
  count: number;
  resetAt: number;
}

declare global {
  var __snakeRateLimit: Map<string, RateLimitEntry> | undefined;
}

function getStore(): Map<string, RateLimitEntry> {
  if (!globalThis.__snakeRateLimit) {
    globalThis.__snakeRateLimit = new Map();
  }
  return globalThis.__snakeRateLimit;
}

export function checkRateLimit(key: string): boolean {
  const store = getStore();
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now > entry.resetAt) {
    store.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }

  if (entry.count >= MAX_REQUESTS) {
    return false;
  }

  entry.count += 1;
  return true;
}
