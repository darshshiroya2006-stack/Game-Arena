"use client";

import React, { useState, useEffect, useMemo } from "react";
import Header from "@/components/Header";
import CategoryPills from "@/components/CategoryPills";
import GameGrid from "@/components/GameGrid";
import GamePlayer from "@/components/GamePlayer";
import Footer from "@/components/Footer";
import { INITIAL_GAMES, fetchGames, CATEGORIES } from "@/data/games";

export default function HomePage() {
  const [games, setGames] = useState(INITIAL_GAMES);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedGame, setSelectedGame] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Load favorites from localStorage on initial render
  useEffect(() => {
    try {
      const saved = localStorage.getItem("poki_clone_favorites");
      if (saved) {
        setFavorites(JSON.parse(saved));
      }
    } catch (err) {
      console.error("Failed to read favorites from localStorage", err);
    }
  }, []);

  // Save favorites to localStorage on change
  const handleToggleFavorite = (game) => {
    setFavorites((prev) => {
      let updated;
      if (prev.includes(game.id)) {
        updated = prev.filter((id) => id !== game.id);
      } else {
        updated = [...prev, game.id];
      }
      try {
        localStorage.setItem("poki_clone_favorites", JSON.stringify(updated));
      } catch (err) {
        console.error("Failed to save favorites to localStorage", err);
      }
      return updated;
    });
  };

  // Modular fetch invocation (easily swappable with GamePix or external API)
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    fetchGames(activeCategory, searchQuery)
      .then((data) => {
        if (isMounted) {
          setGames(data);
          setIsLoading(false);
        }
      })
      .catch((err) => {
        console.error("Error fetching games:", err);
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [activeCategory, searchQuery]);

  // Compute category game counts
  const categoryCounts = useMemo(() => {
    const counts = { all: INITIAL_GAMES.length };
    CATEGORIES.forEach((cat) => {
      if (cat.id !== "all") {
        counts[cat.id] = INITIAL_GAMES.filter(
          (g) =>
            g.category.toLowerCase().replace(" ", "-") === cat.id.toLowerCase() ||
            g.category.toLowerCase() === cat.id.toLowerCase()
        ).length;
      }
    });
    return counts;
  }, []);

  // Filtered games list (including favorites filter)
  const displayedGames = useMemo(() => {
    if (showFavoritesOnly) {
      return games.filter((game) => favorites.includes(game.id));
    }
    return games;
  }, [games, showFavoritesOnly, favorites]);

  // Featured game for the hero showcase
  const featuredGame = useMemo(() => {
    return INITIAL_GAMES.find((g) => g.isFeatured) || INITIAL_GAMES[0];
  }, []);

  // Related games when a game is selected
  const relatedGames = useMemo(() => {
    if (!selectedGame) return [];
    return INITIAL_GAMES.filter(
      (g) => g.id !== selectedGame.id && (g.category === selectedGame.category || g.isFeatured)
    );
  }, [selectedGame]);

  const handleClearFilters = () => {
    setSearchQuery("");
    setActiveCategory("all");
    setShowFavoritesOnly(false);
  };

  const handleLogoClick = () => {
    handleClearFilters();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#090d16] text-slate-100">
      {/* Header */}
      <Header
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        favoriteCount={favorites.length}
        showFavoritesOnly={showFavoritesOnly}
        setShowFavoritesOnly={setShowFavoritesOnly}
        onLogoClick={handleLogoClick}
      />

      {/* Category Pills Bar */}
      <CategoryPills
        activeCategory={activeCategory}
        onSelectCategory={(catId) => {
          setActiveCategory(catId);
          setShowFavoritesOnly(false);
        }}
        categoryCounts={categoryCounts}
      />

      {/* Main Content Grid */}
      <main className="flex-1">
        {isLoading ? (
          <div className="w-full max-w-7xl mx-auto px-4 py-16 flex flex-col items-center justify-center">
            <div className="w-10 h-10 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin mb-4" />
            <p className="text-slate-400 text-sm">Loading games...</p>
          </div>
        ) : (
          <GameGrid
            games={displayedGames}
            featuredGame={featuredGame}
            onPlayGame={(game) => setSelectedGame(game)}
            favorites={favorites}
            onToggleFavorite={handleToggleFavorite}
            onClearFilters={handleClearFilters}
            searchQuery={searchQuery}
            activeCategory={activeCategory}
          />
        )}
      </main>

      {/* Interactive Game Player Modal / Viewport */}
      {selectedGame && (
        <GamePlayer
          game={selectedGame}
          onClose={() => setSelectedGame(null)}
          isFavorite={favorites.includes(selectedGame.id)}
          onToggleFavorite={handleToggleFavorite}
          onSelectRelatedGame={(game) => setSelectedGame(game)}
          relatedGames={relatedGames}
        />
      )}

      {/* Footer */}
      <Footer
        onSelectCategory={(catId) => {
          setActiveCategory(catId);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    </div>
  );
}
