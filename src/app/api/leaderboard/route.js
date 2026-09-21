import { NextResponse } from "next/server";
import { getLeaderboard, addLeaderboardScore } from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const gameId = searchParams.get("gameId");

    const leaderboard = await getLeaderboard(gameId);
    return NextResponse.json({ success: true, count: leaderboard.length, leaderboard });
  } catch (error) {
    console.error("GET /api/leaderboard error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch leaderboard" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { gameId, playerName, score } = body;

    if (!gameId || typeof score !== "number") {
      return NextResponse.json(
        { success: false, error: "gameId and numeric score are required" },
        { status: 400 }
      );
    }

    const entry = await addLeaderboardScore({ gameId, playerName, score });
    return NextResponse.json({ success: true, entry }, { status: 201 });
  } catch (error) {
    console.error("POST /api/leaderboard error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to submit score" },
      { status: 500 }
    );
  }
}
