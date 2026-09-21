"use client";

import React, { useState } from "react";
import { Search, X, Heart, Gamepad2, User, ArrowLeft } from "lucide-react";

export default function Header({
  searchQuery,
  setSearchQuery,
  favoriteCount = 0,
  showFavoritesOnly,
  setShowFavoritesOnly,
  onLogoClick,
}) {
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full py-2.5 sm:py-3 px-2.5 sm:px-6">
      <div className="max-w-[1700px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
        {/* If search is open on mobile, show full-width search bar */}
        {(isSearchOpen || searchQuery) ? (
          <div className="flex items-center gap-2 w-full animate-in fade-in duration-200">
            <div className="relative flex items-center flex-1 bg-white/95 backdrop-blur-md rounded-2xl shadow-md border border-white/60 px-3 py-1.5 sm:py-2">
              <button
                onClick={() => {
                  setIsSearchOpen(false);
                  setSearchQuery("");
                }}
                className="p-1 rounded-xl text-slate-500 hover:text-slate-900 mr-1 sm:mr-2"
                aria-label="Back to games"
              >
                <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search games (e.g. subway, hill climb, drive mad)..."
                className="w-full py-1 bg-transparent text-xs sm:text-sm text-slate-900 placeholder-slate-400 focus:outline-none font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-700"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Close Search on Mobile */}
            <button
              onClick={() => {
                setIsSearchOpen(false);
                setSearchQuery("");
              }}
              className="px-3 py-2 rounded-2xl bg-white/95 backdrop-blur-md text-xs font-bold text-slate-700 shadow-md border border-white/60 sm:hidden shrink-0"
            >
              Cancel
            </button>
          </div>
        ) : (
          /* Standard Header Navigation */
          <>
            {/* Left Poki-Style Floating White Pill */}
            <div className="flex items-center gap-1.5 sm:gap-2 bg-white/95 backdrop-blur-md px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-2xl shadow-md border border-white/60">
              {/* Logo */}
              <button
                onClick={onLogoClick}
                className="flex items-center gap-1.5 sm:gap-2 group focus:outline-none"
                aria-label="Game Arena Home"
              >
                <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-teal-500 flex items-center justify-center text-white shadow-sm">
                  <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <span className="text-base sm:text-xl font-black tracking-tight text-slate-900">
                  GAME<span className="text-teal-500">ARENA</span>
                </span>
              </button>

              <div className="h-4 sm:h-5 w-px bg-slate-200 mx-0.5 sm:mx-1" />

              {/* Profile Button */}
              <button
                className="p-1.5 sm:p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                title="User Profile"
                aria-label="User Profile"
              >
                <User className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>

              {/* Search Toggle Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-1.5 sm:p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                title="Search Games"
                aria-label="Search Games"
              >
                <Search className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>

            {/* Right Floating Favorites Pill */}
            <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-2xl shadow-md border border-white/60">
              <button
                onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                className={`flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-bold transition-all ${
                  showFavoritesOnly
                    ? "text-rose-600"
                    : "text-slate-700 hover:text-rose-500"
                }`}
                title="View Liked Games"
                aria-label="View Liked Games"
              >
                <Heart
                  className={`w-4 h-4 transition-colors ${
                    showFavoritesOnly || favoriteCount > 0
                      ? "fill-rose-500 text-rose-500"
                      : "text-slate-500"
                  }`}
                />
                <span className="hidden sm:inline">Favorites</span>
                {favoriteCount > 0 && (
                  <span className="text-[10px] sm:text-xs font-black px-1.5 py-0.2 rounded-full bg-rose-500 text-white">
                    {favoriteCount}
                  </span>
                )}
              </button>
            </div>
          </>
        )}
      </div>
    </header>
  );
}
