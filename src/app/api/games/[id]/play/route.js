import { NextResponse } from "next/server";
import { incrementPlay } from "@/lib/db";

export async function POST(request, { params }) {
  try {
    const { id } = await params;
    const playsCount = await incrementPlay(id);

    if (playsCount === null) {
      return NextResponse.json(
        { success: false, error: "Game not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, playsCount });
  } catch (error) {
    console.error("POST /api/games/[id]/play error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to increment play count" },
      { status: 500 }
    );
  }
}
