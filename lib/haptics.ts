export function vibrate(pattern: number | number[]): void {
  if (typeof navigator === "undefined" || !navigator.vibrate) return;
  try {
    navigator.vibrate(pattern);
  } catch {
    // unsupported
  }
}

export function vibrateEat(): void {
  vibrate(15);
}

export function vibrateGameOver(): void {
  vibrate([40, 50, 80]);
}
