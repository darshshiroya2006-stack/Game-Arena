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
      ? "col-span-2 row-span-1 sm:row-span-2 aspect-[16/10] sm:aspect-square"
      : game.span === "2x1"
      ? "col-span-2 row-span-1 aspect-[16/9] sm:aspect-[2/1]"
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
      className={`group relative cursor-pointer select-none overflow-hidden rounded-2xl sm:rounded-[26px] bg-slate-900 border-2 border-white/20 shadow-md hover:shadow-2xl hover:border-white/60 transition-all duration-300 transform active:scale-95 hover:-translate-y-1 hover:scale-[1.02] focus:outline-none focus:ring-4 focus:ring-white/40 ${spanClass}`}
    >
      {/* Full Bleed Image */}
      <img
        src={game.thumbnail}
        alt={game.title}
        loading="lazy"
        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />

      {/* Ambient Gradient Overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300" />

      {/* Top Badges */}
      <div className="absolute top-2 sm:top-2.5 left-2 sm:left-2.5 right-2 sm:right-2.5 flex items-center justify-between z-10 pointer-events-none">
        {game.badge ? (
          <span className="flex items-center gap-1 px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-wider bg-black/65 backdrop-blur-md text-amber-300 border border-white/15 shadow-sm">
            <Flame className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-amber-400 fill-amber-400" />
            {game.badge}
          </span>
        ) : (
          <span />
        )}

        {/* Quick Favorite Button */}
        <button
          onClick={handleFavoriteClick}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          className="pointer-events-auto p-1.5 sm:p-2 rounded-full bg-black/50 backdrop-blur-md text-white/80 hover:text-rose-400 hover:bg-black/80 hover:scale-110 active:scale-90 transition-all duration-150"
        >
          <Heart
            className={`w-3.5 h-3.5 sm:w-4 sm:h-4 transition-colors ${
              isFavorite ? "fill-rose-500 text-rose-500" : ""
            }`}
          />
        </button>
      </div>

      {/* Hover Play Button Overlay */}
      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 z-10 bg-black/20 backdrop-blur-[1px] pointer-events-none">
        <div className="w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white text-slate-950 flex items-center justify-center shadow-2xl transform scale-75 group-hover:scale-100 transition-transform duration-300 font-bold">
          <Play className="w-5 h-5 sm:w-6 sm:h-6 fill-slate-950 translate-x-0.5" />
        </div>
      </div>

      {/* Bottom Title Label */}
      <div className="absolute bottom-0 inset-x-0 p-2 sm:p-3 flex items-center justify-between z-10 pointer-events-none">
        <span className="text-xs sm:text-sm font-black text-white drop-shadow-md truncate pr-1">
          {game.title}
        </span>
        <div className="flex items-center gap-0.5 sm:gap-1 text-[10px] sm:text-[11px] font-bold text-amber-300 drop-shadow shrink-0">
          <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-amber-400 text-amber-400" />
          <span>{game.rating}</span>
        </div>
      </div>
    </div>
  );
}
