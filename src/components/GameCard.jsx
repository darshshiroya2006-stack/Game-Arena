"use client";

import React from "react";
import { Play, Heart, Star, Flame } from "lucide-react";

export default function GameCard({
  game,
  onPlay,
  isFavorite = false,
  onToggleFavorite,
}) {
  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    onToggleFavorite?.(game);
  };

  const spanClass =
    game.span === "2x2"
      ? "col-span-2 row-span-2 aspect-square"
      : game.span === "2x1"
      ? "col-span-2 row-span-1 aspect-[2/1]"
      : "col-span-1 row-span-1 aspect-square";

  return (
    <div
      onClick={() => onPlay(game)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onPlay(game);
        }
      }}
      className={`group relative cursor-pointer select-none overflow-hidden rounded-[26px] bg-slate-900 border-2 border-white/20 shadow-lg hover:shadow-2xl hover:border-white/50 transition-all duration-300 transform hover:-translate-y-1 hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-white/40 ${spanClass}`}
    >
      {/* Full Bleed Image */}
      <img
        src={game.thumbnail}
        alt={game.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />

      {/* Ambient Gradient Overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

      {/* Top Badges */}
      <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between z-10">
        {game.badge ? (
          <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-black/60 backdrop-blur-md text-amber-300 border border-white/10 shadow-sm">
            <Flame className="w-3 h-3 text-amber-400 fill-amber-400" />
            {game.badge}
          </span>
        ) : (
          <span />
        )}

        {/* Quick Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          className="p-2 rounded-full bg-black/50 backdrop-blur-md text-white/80 hover:text-rose-400 hover:bg-black/80 hover:scale-110 transition-all duration-200"
        >
          <Heart
            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${
              isFavorite ? "fill-rose-500 text-rose-500" : ""
            }`}
          />
        </button>
      </div>

      {/* Hover Play Button Overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 bg-black/25 backdrop-blur-[1px]">
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-2xl transform scale-75 group-hover:scale-100 transition-transform duration-300 font-bold">
          <Play className="w-6 h-6 fill-slate-950 translate-x-0.5" />
        </div>
      </div>

      {/* Bottom Title Label */}
      <div className="absolute bottom-0 inset-x-0 p-3 flex items-center justify-between z-10">
        <span className="text-xs sm:text-sm font-black text-white drop-shadow-md truncate">
          {game.title}
        </span>
        <div className="flex items-center gap-1 text-[11px] font-bold text-amber-300 drop-shadow">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span>{game.rating}</span>
        </div>
      </div>
    </div>
  );
}
