"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import {
  initAudio,
  isMuted,
  playClickSound,
  toggleMuted,
} from "@/lib/audio/sounds";

interface AudioContextValue {
  muted: boolean;
  toggleMute: () => void;
  click: () => void;
}

const AudioContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: { children: React.ReactNode }) {
  const [muted, setMutedState] = useState(() => {
    if (typeof window === "undefined") return false;
    initAudio();
    return isMuted();
  });

  const toggleMute = useCallback(() => {
    const next = toggleMuted();
    setMutedState(next);
    if (!next) playClickSound();
  }, []);

  const click = useCallback(() => {
    if (!isMuted()) playClickSound();
  }, []);

  const value = useMemo(
    () => ({ muted, toggleMute, click }),
    [muted, toggleMute, click],
  );

  return (
    <AudioContext.Provider value={value}>{children}</AudioContext.Provider>
  );
}

export function useAudio(): AudioContextValue {
  const ctx = useContext(AudioContext);
  if (!ctx) {
    throw new Error("useAudio must be used within AudioProvider");
  }
  return ctx;
}
