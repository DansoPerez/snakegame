import Link from "next/link";
import { SnakeGame } from "@/components/game/SnakeGame";

export const metadata = {
  title: "Play — Snake Next",
};

export default function PlayPage() {
  return (
    <div className="flex flex-1 flex-col items-center px-4 py-8">
      <div className="mb-6 flex w-full max-w-lg items-center justify-between">
        <Link
          href="/"
          className="text-sm font-medium text-[var(--ui-muted)] transition-colors hover:text-[var(--ui-text)]"
        >
          ← Menu
        </Link>
        <p className="hidden text-xs uppercase tracking-wider text-[var(--ui-muted)] sm:block">
          Arrow keys / WASD · Swipe on mobile
        </p>
      </div>

      <SnakeGame />
    </div>
  );
}
