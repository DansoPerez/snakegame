"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "@/components/providers/ThemeProvider";
import { DPad } from "@/components/game/DPad";
import { GameHUD } from "@/components/game/GameHUD";
import { GameOverModal } from "@/components/game/GameOverModal";
import { PauseOverlay } from "@/components/game/PauseOverlay";
import { useAudio } from "@/components/providers/AudioProvider";
import { useKeyboardControls } from "@/hooks/useKeyboardControls";
import { useSwipeControls } from "@/hooks/useSwipeControls";
import {
  DEFAULT_CONFIG,
  type Direction,
  type GameState,
} from "@/lib/game/types";
import {
  queueDirection,
  resetGame,
  setStatus,
  step,
} from "@/lib/game/engine";
import { drawGame } from "@/lib/game/renderer";
import {
  playEatSound,
  playGameOverSound,
} from "@/lib/audio/sounds";
import { vibrateEat, vibrateGameOver } from "@/lib/haptics";
import { getHighScore, setHighScore } from "@/lib/storage/highScore";

export function SnakeGame() {
  const router = useRouter();
  const { theme } = useTheme();
  const { click } = useAudio();

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<GameState>(resetGame());
  const accumulatorRef = useRef(0);
  const rafRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);

  const [score, setScore] = useState(0);
  const [highScore, setHighScoreState] = useState(() =>
    typeof window !== "undefined" ? getHighScore() : 0,
  );
  const [status, setGameStatus] = useState<GameState["status"]>("playing");
  const [isNewHighScore, setIsNewHighScore] = useState(false);

  const handleDirection = useCallback((direction: Direction) => {
    gameRef.current = queueDirection(gameRef.current, direction);
  }, []);

  const togglePause = useCallback(() => {
    const current = gameRef.current;
    if (current.status === "playing") {
      gameRef.current = setStatus(current, "paused");
      setGameStatus("paused");
      click();
    } else if (current.status === "paused") {
      gameRef.current = setStatus(current, "playing");
      setGameStatus("playing");
      click();
    }
  }, [click]);

  useKeyboardControls({
    enabled: status === "playing" || status === "paused",
    onDirection: handleDirection,
    onPause: togglePause,
  });

  useSwipeControls({
    enabled: status === "playing",
    targetRef: containerRef,
    onDirection: handleDirection,
  });

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const size = Math.min(container.clientWidth, 480);
    const dpr = window.devicePixelRatio || 1;

    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    canvas.width = Math.floor(size * dpr);
    canvas.height = Math.floor(size * dpr);

    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }, []);

  useEffect(() => {
    resizeCanvas();
    const observer = new ResizeObserver(resizeCanvas);
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    window.addEventListener("resize", resizeCanvas);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [resizeCanvas]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const loop = (time: number) => {
      if (!lastTimeRef.current) lastTimeRef.current = time;
      const delta = time - lastTimeRef.current;
      lastTimeRef.current = time;

      if (gameRef.current.status === "playing") {
        accumulatorRef.current += delta;

        while (accumulatorRef.current >= gameRef.current.tickMs) {
          accumulatorRef.current -= gameRef.current.tickMs;
          const { state: nextState, result } = step(
            gameRef.current,
            DEFAULT_CONFIG,
          );
          gameRef.current = nextState;

          if (result === "ate") {
            playEatSound();
            vibrateEat();
            setScore(nextState.score);
          }

          if (nextState.status === "gameOver") {
            playGameOverSound();
            vibrateGameOver();
            const isNew = setHighScore(nextState.score);
            setIsNewHighScore(isNew);
            setHighScoreState(getHighScore());
            setGameStatus("gameOver");
            break;
          }
        }
      }

      const logicalSize = canvas.width / (window.devicePixelRatio || 1);
      ctx.clearRect(0, 0, logicalSize, logicalSize);
      drawGame(
        ctx,
        gameRef.current,
        DEFAULT_CONFIG.gridSize,
        theme.colors,
      );

      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [theme.colors]);

  const handleResume = () => {
    gameRef.current = setStatus(gameRef.current, "playing");
    setGameStatus("playing");
    click();
  };

  const handleQuit = () => {
    click();
    router.push("/");
  };

  const handlePlayAgain = () => {
    click();
    gameRef.current = resetGame();
    accumulatorRef.current = 0;
    lastTimeRef.current = 0;
    setScore(0);
    setGameStatus("playing");
    setIsNewHighScore(false);
  };

  return (
    <div className="flex w-full max-w-lg flex-col items-center gap-4">
      <GameHUD
        score={score}
        highScore={highScore}
        onPause={() => {
          if (gameRef.current.status === "playing") {
            gameRef.current = setStatus(gameRef.current, "paused");
            setGameStatus("paused");
            click();
          }
        }}
      />

      <div
        ref={containerRef}
        className="relative w-full touch-none"
        style={{ touchAction: "none" }}
      >
        <canvas
          ref={canvasRef}
          className="mx-auto block rounded-2xl border-2 border-[var(--ui-border)] shadow-lg"
          aria-label="Snake game board"
        />

        {status === "paused" && (
          <PauseOverlay onResume={handleResume} onQuit={handleQuit} />
        )}

        {status === "gameOver" && (
          <GameOverModal
            score={score}
            isNewHighScore={isNewHighScore}
            onPlayAgain={handlePlayAgain}
            onMainMenu={handleQuit}
          />
        )}
      </div>

      <DPad
        onDirection={handleDirection}
        disabled={status !== "playing"}
      />
    </div>
  );
}
