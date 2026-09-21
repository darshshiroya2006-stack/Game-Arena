import fs from "fs/promises";
import path from "path";
import initialData from "@/data/arena-db.json";

const dbPath = path.join(process.cwd(), "src", "data", "arena-db.json");

// In-memory fallback in case of read-only serverless environment
let memoryDb = null;

export async function getDb() {
  if (memoryDb) return memoryDb;
  try {
    const raw = await fs.readFile(dbPath, "utf8");
    memoryDb = JSON.parse(raw);
    return memoryDb;
  } catch (err) {
    console.warn("Could not read arena-db.json from disk, using fallback initialData", err.message);
    memoryDb = JSON.parse(JSON.stringify(initialData));
    return memoryDb;
  }
}

export async function saveDb(data) {
  memoryDb = data;
  try {
    await fs.writeFile(dbPath, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.warn("Could not persist to arena-db.json file (serverless mode)", err.message);
  }
  return memoryDb;
}

export async function getGames({ category, search, sort = "popular" } = {}) {
  const db = await getDb();
  let games = [...db.games];

  if (category && category.toLowerCase() !== "all") {
    const cat = category.toLowerCase().replace(" ", "-");
    games = games.filter(
      (g) =>
        g.category.toLowerCase().replace(" ", "-") === cat ||
        g.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (search && search.trim() !== "") {
    const q = search.toLowerCase().trim();
    games = games.filter(
      (g) =>
        g.title.toLowerCase().includes(q) ||
        g.category.toLowerCase().includes(q) ||
        g.description.toLowerCase().includes(q)
    );
  }

  // Sorting
  if (sort === "popular") {
    games.sort((a, b) => (b.playsCount || 0) - (a.playsCount || 0));
  } else if (sort === "rating") {
    games.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  } else if (sort === "likes") {
    games.sort((a, b) => (b.likesCount || 0) - (a.likesCount || 0));
  }

  return games;
}

export async function getGameById(id) {
  const db = await getDb();
  return db.games.find((g) => g.id === id) || null;
}

export async function incrementPlay(id) {
  const db = await getDb();
  const game = db.games.find((g) => g.id === id);
  if (game) {
    game.playsCount = (game.playsCount || 0) + 1;
    await saveDb(db);
    return game.playsCount;
  }
  return null;
}

export async function toggleLike(id, delta = 1) {
  const db = await getDb();
  const game = db.games.find((g) => g.id === id);
  if (game) {
    game.likesCount = Math.max(0, (game.likesCount || 0) + delta);
    await saveDb(db);
    return game.likesCount;
  }
  return null;
}

export async function getLeaderboard(gameId) {
  const db = await getDb();
  let scores = db.leaderboards || [];
  if (gameId) {
    scores = scores.filter((s) => s.gameId === gameId);
  }
  return scores.sort((a, b) => b.score - a.score).slice(0, 10);
}

export async function addLeaderboardScore({ gameId, playerName, score }) {
  const db = await getDb();
  if (!db.leaderboards) db.leaderboards = [];

  const entry = {
    id: String(Date.now()),
    gameId,
    playerName: playerName ? playerName.trim().slice(0, 20) : "Anonymous",
    score: Number(score) || 0,
    date: new Date().toISOString().split("T")[0],
  };

  db.leaderboards.push(entry);
  await saveDb(db);
  return entry;
}
