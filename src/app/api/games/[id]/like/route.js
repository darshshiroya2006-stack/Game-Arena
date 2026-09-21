import { NextResponse } from "next/server";
import { toggleLike } from "@/lib/db";

export async function POST(request, { params }) {
  try {
    const { id } = await params;
    let delta = 1;

    try {
      const body = await request.json();
      if (body && typeof body.delta === "number") {
        delta = body.delta;
      }
    } catch {
      // default delta = 1
    }

    const likesCount = await toggleLike(id, delta);

    if (likesCount === null) {
      return NextResponse.json(
        { success: false, error: "Game not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, likesCount });
  } catch (error) {
    console.error("POST /api/games/[id]/like error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update likes" },
      { status: 500 }
    );
  }
}
