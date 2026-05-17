import type { ThemeColors } from "./game/renderer";

export type ThemeId = "neon" | "minimal" | "retro";

export interface Theme {
  id: ThemeId;
  label: string;
  colors: ThemeColors;
  ui: {
    bg: string;
    surface: string;
    text: string;
    muted: string;
    accent: string;
    accentHover: string;
    border: string;
  };
}

export const THEMES: Record<ThemeId, Theme> = {
  neon: {
    id: "neon",
    label: "Neon",
    colors: {
      background: "#0a0a12",
      grid: "#1e1e3a",
      snakeHead: "#00ff9f",
      snakeBody: "#00c97a",
      food: "#ff2d95",
    },
    ui: {
      bg: "#050508",
      surface: "#12121f",
      text: "#e8fff5",
      muted: "#7a9e8c",
      accent: "#00ff9f",
      accentHover: "#33ffb3",
      border: "#2a2a4a",
    },
  },
  minimal: {
    id: "minimal",
    label: "Minimal",
    colors: {
      background: "#f8fafc",
      grid: "#e2e8f0",
      snakeHead: "#0f172a",
      snakeBody: "#334155",
      food: "#ef4444",
    },
    ui: {
      bg: "#ffffff",
      surface: "#f1f5f9",
      text: "#0f172a",
      muted: "#64748b",
      accent: "#0f172a",
      accentHover: "#334155",
      border: "#cbd5e1",
    },
  },
  retro: {
    id: "retro",
    label: "Retro LCD",
    colors: {
      background: "#9bbc0f",
      grid: "#8bac0f",
      snakeHead: "#0f380f",
      snakeBody: "#306230",
      food: "#0f380f",
    },
    ui: {
      bg: "#8bac0f",
      surface: "#9bbc0f",
      text: "#0f380f",
      muted: "#306230",
      accent: "#0f380f",
      accentHover: "#1a4d1a",
      border: "#6d8c0f",
    },
  },
};

export const THEME_STORAGE_KEY = "snake_theme";

export function getTheme(id: ThemeId): Theme {
  return THEMES[id];
}
