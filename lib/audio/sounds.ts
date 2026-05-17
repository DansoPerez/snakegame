let audioContext: AudioContext | null = null;
let muted = false;

const MUTE_KEY = "snake_muted";

export function initAudio(): void {
  if (typeof window === "undefined") return;
  const stored = localStorage.getItem(MUTE_KEY);
  muted = stored === "true";
}

export function isMuted(): boolean {
  return muted;
}

export function setMuted(value: boolean): void {
  muted = value;
  if (typeof window !== "undefined") {
    localStorage.setItem(MUTE_KEY, String(value));
  }
}

export function toggleMuted(): boolean {
  setMuted(!muted);
  return muted;
}

function getContext(): AudioContext | null {
  if (typeof window === "undefined" || muted) return null;

  if (!audioContext) {
    audioContext = new AudioContext();
  }

  if (audioContext.state === "suspended") {
    void audioContext.resume();
  }

  return audioContext;
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = "square",
  volume = 0.08,
): void {
  const ctx = getContext();
  if (!ctx) return;

  const oscillator = ctx.createOscillator();
  const gain = ctx.createGain();

  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.value = volume;
  gain.gain.exponentialRampToValueAtTime(
    0.001,
    ctx.currentTime + duration,
  );

  oscillator.connect(gain);
  gain.connect(ctx.destination);

  oscillator.start(ctx.currentTime);
  oscillator.stop(ctx.currentTime + duration);
}

export function playEatSound(): void {
  playTone(520, 0.08, "sine", 0.1);
  setTimeout(() => playTone(780, 0.06, "sine", 0.08), 50);
}

export function playGameOverSound(): void {
  playTone(220, 0.2, "sawtooth", 0.06);
  setTimeout(() => playTone(110, 0.35, "sawtooth", 0.05), 120);
}

export function playClickSound(): void {
  playTone(400, 0.04, "sine", 0.05);
}
