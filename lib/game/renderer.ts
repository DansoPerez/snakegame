import type { GameState } from "./types";

export interface ThemeColors {
  background: string;
  grid: string;
  snakeHead: string;
  snakeBody: string;
  food: string;
}

export function drawGame(
  ctx: CanvasRenderingContext2D,
  state: GameState,
  gridSize: number,
  colors: ThemeColors,
): void {
  const { width, height } = ctx.canvas;
  const cell = width / gridSize;

  ctx.fillStyle = colors.background;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = colors.grid;
  ctx.lineWidth = 1;
  ctx.globalAlpha = 0.35;

  for (let i = 0; i <= gridSize; i++) {
    const pos = i * cell;
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, pos);
    ctx.lineTo(width, pos);
    ctx.stroke();
  }

  ctx.globalAlpha = 1;

  const padding = cell * 0.12;
  const radius = cell * 0.2;

  state.snake.forEach((segment, index) => {
    const x = segment.x * cell + padding;
    const y = segment.y * cell + padding;
    const size = cell - padding * 2;

    ctx.fillStyle = index === 0 ? colors.snakeHead : colors.snakeBody;
    roundRect(ctx, x, y, size, size, radius);
    ctx.fill();
  });

  const foodX = state.food.x * cell + padding;
  const foodY = state.food.y * cell + padding;
  const foodSize = cell - padding * 2;

  ctx.fillStyle = colors.food;
  ctx.beginPath();
  ctx.arc(
    foodX + foodSize / 2,
    foodY + foodSize / 2,
    foodSize / 2,
    0,
    Math.PI * 2,
  );
  ctx.fill();
}

function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}
