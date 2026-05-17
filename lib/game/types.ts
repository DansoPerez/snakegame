export type Direction = "up" | "down" | "left" | "right";

export type Point = { x: number; y: number };

export type GameStatus = "idle" | "playing" | "paused" | "gameOver";

export interface GameConfig {
  gridSize: number;
  initialLength: number;
  baseTickMs: number;
  minTickMs: number;
  tickDecreasePerFood: number;
}

export interface GameState {
  snake: Point[];
  direction: Direction;
  nextDirection: Direction;
  food: Point;
  score: number;
  tickMs: number;
  status: GameStatus;
}

export const DEFAULT_CONFIG: GameConfig = {
  gridSize: 20,
  initialLength: 3,
  baseTickMs: 150,
  minTickMs: 60,
  tickDecreasePerFood: 3,
};
