import dbData from "./arena-db.json";

export const CATEGORIES = [
  { id: "all", name: "All Games", icon: "Gamepad2" },
  { id: "action", name: "Action", icon: "Swords" },
  { id: "racing", name: "Racing", icon: "Car" },
  { id: "puzzle", name: "Puzzle", icon: "Puzzle" },
  { id: "arcade", name: "Arcade", icon: "Joystick" },
  { id: "2-player", name: "2 Player", icon: "Users" },
];

export const INITIAL_GAMES = dbData.games;

/**
 * Fetch games from local API or fallback to INITIAL_GAMES
 */
export async function fetchGames(category = "all", searchQuery = "") {
  try {
    const params = new URLSearchParams();
    if (category && category.toLowerCase() !== "all") {
      params.set("category", category);
    }
    if (searchQuery && searchQuery.trim() !== "") {
      params.set("search", searchQuery.trim());
    }

    const res = await fetch(`/api/games?${params.toString()}`, {
      cache: "no-store",
    });

    if (res.ok) {
      const data = await res.json();
      if (data.success && Array.isArray(data.games)) {
        return data.games;
      }
    }
  } catch (err) {
    console.warn("Backend API fetch failed, using fallback games:", err.message);
  }

  // Fallback
  let filtered = [...INITIAL_GAMES];

  if (category && category.toLowerCase() !== "all") {
    filtered = filtered.filter(
      (game) =>
        game.category.toLowerCase().replace(" ", "-") === category.toLowerCase() ||
        game.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (searchQuery && searchQuery.trim() !== "") {
    const q = searchQuery.toLowerCase().trim();
    filtered = filtered.filter(
      (game) =>
        game.title.toLowerCase().includes(q) ||
        game.category.toLowerCase().includes(q) ||
        game.description.toLowerCase().includes(q)
    );
  }

  return filtered;
}
