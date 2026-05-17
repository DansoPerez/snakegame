import { LeaderboardPreview } from "@/components/LeaderboardPreview";
import { MainMenu } from "@/components/MainMenu";
import { getTopScores } from "@/lib/leaderboard/store";

export const revalidate = 60;

export default async function Home() {
  const topThree = await getTopScores(3);

  return (
    <div className="flex flex-1 flex-col items-center justify-center px-4 py-12">
      <main className="flex w-full max-w-md flex-col items-center gap-10">
        <header className="text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[var(--ui-accent)]">
            Snake Next
          </p>
          <h1 className="mt-2 text-5xl font-black tracking-tight text-[var(--ui-text)]">
            Snake
          </h1>
          <p className="mt-3 text-[var(--ui-muted)]">
            Classic arcade action. Smooth 60 FPS. Global high scores.
          </p>
        </header>

        <MainMenu />

        <LeaderboardPreview entries={topThree} />
      </main>
    </div>
  );
}
