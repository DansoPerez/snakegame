import { DIRECTION_VECTORS, OPPOSITE_DIRECTIONS } from "./constants";
import {
  DEFAULT_CONFIG,
  type Direction,
  type GameConfig,
  type GameState,
  type Point,
} from "./types";

export function pointsEqual(a: Point, b: Point): boolean {
  return a.x === b.x && a.y === b.y;
}

export function isOppositeDirection(a: Direction, b: Direction): boolean {
  return OPPOSITE_DIRECTIONS[a] === b;
}

export function isOnSnake(point: Point, snake: Point[]): boolean {
  return snake.some((segment) => pointsEqual(segment, point));
}

export function spawnFood(snake: Point[], gridSize: number): Point {
  const occupied = new Set(snake.map((s) => `${s.x},${s.y}`));
  const free: Point[] = [];

  for (let y = 0; y < gridSize; y++) {
    for (let x = 0; x < gridSize; x++) {
      const key = `${x},${y}`;
      if (!occupied.has(key)) {
        free.push({ x, y });
      }
    }
  }

  if (free.length === 0) {
    return { x: 0, y: 0 };
  }

  return free[Math.floor(Math.random() * free.length)]!;
}

export function tickMsForScore(score: number, config: GameConfig): number {
  const reduced = config.baseTickMs - score * config.tickDecreasePerFood;
  return Math.max(config.minTickMs, reduced);
}

export function createInitialState(
  config: GameConfig = DEFAULT_CONFIG,
): GameState {
  const center = Math.floor(config.gridSize / 2);
  const snake: Point[] = [];

  for (let i = 0; i < config.initialLength; i++) {
    snake.push({ x: center - i, y: center });
  }

  const direction: Direction = "right";

  return {
    snake,
    direction,
    nextDirection: direction,
    food: spawnFood(snake, config.gridSize),
    score: 0,
    tickMs: config.baseTickMs,
    status: "idle",
  };
}

export function queueDirection(
  state: GameState,
  direction: Direction,
): GameState {
  if (isOppositeDirection(direction, state.direction)) {
    return state;
  }

  return { ...state, nextDirection: direction };
}

export type StepResult = "ok" | "ate" | "gameOver";

export function step(
  state: GameState,
  config: GameConfig = DEFAULT_CONFIG,
): { state: GameState; result: StepResult } {
  if (state.status !== "playing") {
    return { state, result: "ok" };
  }

  const direction = isOppositeDirection(state.nextDirection, state.direction)
    ? state.direction
    : state.nextDirection;

  const vector = DIRECTION_VECTORS[direction];
  const head = state.snake[0]!;
  const newHead: Point = {
    x: head.x + vector.x,
    y: head.y + vector.y,
  };

  if (
    newHead.x < 0 ||
    newHead.y < 0 ||
    newHead.x >= config.gridSize ||
    newHead.y >= config.gridSize
  ) {
    return {
      state: { ...state, direction, status: "gameOver" },
      result: "gameOver",
    };
  }

  const ate = pointsEqual(newHead, state.food);
  const bodyToCheck = ate ? state.snake : state.snake.slice(0, -1);

  if (isOnSnake(newHead, bodyToCheck)) {
    return {
      state: { ...state, direction, status: "gameOver" },
      result: "gameOver",
    };
  }

  const snake = [newHead, ...state.snake];
  if (!ate) {
    snake.pop();
  }

  let score = state.score;
  let food = state.food;
  let tickMs = state.tickMs;

  if (ate) {
    score += 1;
    food = spawnFood(snake, config.gridSize);
    tickMs = tickMsForScore(score, config);
  }

  return {
    state: {
      ...state,
      snake,
      direction,
      nextDirection: direction,
      food,
      score,
      tickMs,
    },
    result: ate ? "ate" : "ok",
  };
}

export function setStatus(
  state: GameState,
  status: GameState["status"],
): GameState {
  return { ...state, status };
}

export function resetGame(
  config: GameConfig = DEFAULT_CONFIG,
): GameState {
  return { ...createInitialState(config), status: "playing" };
}
