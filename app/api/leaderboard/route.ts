import { NextResponse } from "next/server";
import { getTopScores, submitScore } from "@/lib/leaderboard/store";
import { checkRateLimit } from "@/lib/rateLimit";

export const dynamic = "force-dynamic";

function getClientKey(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() ?? "unknown";
  return ip;
}

export async function GET() {
  const entries = await getTopScores(10);
  return NextResponse.json({ entries });
}

export async function POST(request: Request) {
  const key = getClientKey(request);

  if (!checkRateLimit(key)) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Try again later." },
      { status: 429 },
    );
  }

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON" },
      { status: 400 },
    );
  }

  const { name, score } = body as { name?: string; score?: number };

  if (typeof name !== "string" || typeof score !== "number") {
    return NextResponse.json(
      { ok: false, error: "Invalid payload" },
      { status: 400 },
    );
  }

  const result = await submitScore({ name, score });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: 400 },
    );
  }

  return NextResponse.json({ ok: true, rank: result.rank });
}
