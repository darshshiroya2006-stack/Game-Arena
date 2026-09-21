import { NextResponse } from "next/server";
import { getGames, getDb, saveDb } from "@/lib/db";

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get("category") || "all";
    const search = searchParams.get("search") || "";
    const sort = searchParams.get("sort") || "popular";

    const games = await getGames({ category, search, sort });
    return NextResponse.json({ success: true, count: games.length, games });
  } catch (error) {
    console.error("GET /api/games error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch games" },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { title, category, embedUrl, thumbnail, description } = body;

    if (!title || !category || !embedUrl) {
      return NextResponse.json(
        { success: false, error: "title, category, and embedUrl are required" },
        { status: 400 }
      );
    }

    const db = await getDb();
    const id = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

    const newGame = {
      id: id + "-" + Date.now().toString().slice(-4),
      title,
      category,
      embedUrl,
      thumbnail: thumbnail || "/thumbnails/2048.svg",
      description: description || "Exciting online browser game in Game Arena.",
      badge: "NEW",
      rating: 4.8,
      playsCount: 1,
      likesCount: 0,
      isFeatured: false,
      instructions: "Use keyboard or mouse controls to play.",
    };

    db.games.unshift(newGame);
    await saveDb(db);

    return NextResponse.json({ success: true, game: newGame }, { status: 201 });
  } catch (error) {
    console.error("POST /api/games error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create game" },
      { status: 500 }
    );
  }
}
