"use client";

import React from "react";
import GameCard from "./GameCard";
import { SearchX } from "lucide-react";

export default function GameGrid({
  games = [],
  onPlayGame,
  favorites = [],
  onToggleFavorite,
  onClearFilters,
  searchQuery = "",
  activeCategory = "all",
}) {
  return (
    <div className="w-full max-w-[1700px] mx-auto px-3 sm:px-6 py-4 sm:py-6">
      {/* Search Header if filtering */}
      {(searchQuery || activeCategory !== "all") && (
        <div className="flex items-center justify-between mb-4 px-2">
          <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-2xl shadow-sm">
            <span>
              {searchQuery
                ? `Results for "${searchQuery}"`
                : `${activeCategory.toUpperCase()} GAMES`}
            </span>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-teal-500 text-white">
              {games.length}
            </span>
          </h3>
        </div>
      )}

      {/* Poki Bento Mosaic Grid */}
      {games.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-3 sm:gap-4 auto-rows-fr">
          {games.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onPlay={onPlayGame}
              isFavorite={favorites.includes(game.id)}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="py-16 sm:py-24 text-center flex flex-col items-center justify-center rounded-3xl bg-white/80 backdrop-blur-md border border-white/40 p-8 shadow-xl max-w-md mx-auto">
          <div className="p-4 rounded-3xl bg-teal-50 text-teal-600 mb-4 shadow-inner">
            <SearchX className="w-10 h-10" />
          </div>
          <h4 className="text-lg sm:text-xl font-bold text-slate-900 mb-2">
            No games found
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 mb-6">
            We couldn't find any games matching your current search.
          </p>
          <button
            onClick={onClearFilters}
            className="px-5 py-2.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs sm:text-sm transition-colors shadow-lg shadow-teal-500/25"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );
}
