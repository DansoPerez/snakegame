"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { useAudio } from "@/components/providers/AudioProvider";

interface GameOverModalProps {
  score: number;
  isNewHighScore: boolean;
  onPlayAgain: () => void;
  onMainMenu: () => void;
}

export function GameOverModal({
  score,
  isNewHighScore,
  onPlayAgain,
  onMainMenu,
}: GameOverModalProps) {
  const { click } = useAudio();
  const [name, setName] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [rank, setRank] = useState<number | null>(null);

  const handleSubmit = async () => {
    if (!name.trim() || submitting || submitted) return;

    setSubmitting(true);
    setError(null);
    click();

    try {
      const res = await fetch("/api/leaderboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim(), score }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        rank?: number | null;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setError(data.error ?? "Failed to submit score");
        return;
      }

      setSubmitted(true);
      setRank(data.rank ?? null);
    } catch {
      setError("Network error. Try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="absolute inset-0 z-30 flex items-center justify-center rounded-2xl bg-black/75 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gameover-title"
    >
      <div className="w-full max-w-sm rounded-2xl border border-[var(--ui-border)] bg-[var(--ui-surface)] p-6 text-center shadow-xl">
        <h2
          id="gameover-title"
          className="text-2xl font-bold text-[var(--ui-text)]"
        >
          Game Over
        </h2>

        {isNewHighScore && (
          <p className="mt-2 animate-pulse text-sm font-semibold text-[var(--ui-accent)]">
            New personal best!
          </p>
        )}

        <p className="mt-4 text-sm text-[var(--ui-muted)]">Final score</p>
        <p className="font-mono text-5xl font-bold text-[var(--ui-accent)]">
          {score}
        </p>

        {!submitted ? (
          <div className="mt-6 space-y-3">
            <label className="block text-left text-xs font-medium uppercase tracking-wider text-[var(--ui-muted)]">
              Submit to global leaderboard
            </label>
            <input
              type="text"
              maxLength={20}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your name"
              className="w-full rounded-xl border border-[var(--ui-border)] bg-[var(--ui-bg)] px-4 py-3 text-[var(--ui-text)] placeholder:text-[var(--ui-muted)] focus:border-[var(--ui-accent)] focus:outline-none"
            />
            {error && (
              <p className="text-sm text-red-500" role="alert">
                {error}
              </p>
            )}
            <Button
              className="w-full"
              disabled={!name.trim() || submitting}
              onClick={handleSubmit}
            >
              {submitting ? "Submitting…" : "Submit Score"}
            </Button>
          </div>
        ) : (
          <p className="mt-4 text-sm text-[var(--ui-accent)]">
            Score submitted{rank ? ` — rank #${rank}` : ""}!
          </p>
        )}

        <div className="mt-6 flex flex-col gap-3">
          <Button className="w-full" onClick={onPlayAgain}>
            Play Again
          </Button>
          <Button className="w-full" variant="secondary" onClick={onMainMenu}>
            Main Menu
          </Button>
        </div>
      </div>
    </div>
  );
}
