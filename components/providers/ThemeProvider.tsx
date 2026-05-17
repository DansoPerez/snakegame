"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  getTheme,
  THEME_STORAGE_KEY,
  THEMES,
  type Theme,
  type ThemeId,
} from "@/lib/themes";

interface ThemeContextValue {
  theme: Theme;
  themeId: ThemeId;
  setThemeId: (id: ThemeId) => void;
  cycleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const THEME_ORDER: ThemeId[] = ["neon", "minimal", "retro"];

function isThemeId(value: string): value is ThemeId {
  return value in THEMES;
}

function readStoredTheme(): ThemeId {
  if (typeof window === "undefined") return "neon";
  const stored = localStorage.getItem(THEME_STORAGE_KEY);
  return stored && isThemeId(stored) ? stored : "neon";
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeIdState] = useState<ThemeId>(readStoredTheme);

  const setThemeId = useCallback((id: ThemeId) => {
    setThemeIdState(id);
    localStorage.setItem(THEME_STORAGE_KEY, id);
  }, []);

  const cycleTheme = useCallback(() => {
    setThemeIdState((current) => {
      const index = THEME_ORDER.indexOf(current);
      const next = THEME_ORDER[(index + 1) % THEME_ORDER.length]!;
      localStorage.setItem(THEME_STORAGE_KEY, next);
      return next;
    });
  }, []);

  const theme = getTheme(themeId);

  useEffect(() => {
    document.documentElement.dataset.theme = themeId;
    const root = document.documentElement;
    root.style.setProperty("--ui-bg", theme.ui.bg);
    root.style.setProperty("--ui-surface", theme.ui.surface);
    root.style.setProperty("--ui-text", theme.ui.text);
    root.style.setProperty("--ui-muted", theme.ui.muted);
    root.style.setProperty("--ui-accent", theme.ui.accent);
    root.style.setProperty("--ui-accent-hover", theme.ui.accentHover);
    root.style.setProperty("--ui-border", theme.ui.border);
  }, [theme, themeId]);

  const value = useMemo(
    () => ({ theme, themeId, setThemeId, cycleTheme }),
    [theme, themeId, setThemeId, cycleTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
