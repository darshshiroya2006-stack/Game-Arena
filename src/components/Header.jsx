"use client";

import React, { useState } from "react";
import { Search, X, Heart, Gamepad2, User } from "lucide-react";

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
    <header className="sticky top-0 z-40 w-full py-3 px-3 sm:px-6">
      <div className="max-w-[1700px] mx-auto flex items-center justify-between gap-4">
        {/* Left Poki Style Floating White Pill */}
        <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md px-3 sm:px-4 py-2 rounded-2xl shadow-md border border-white/60">
          {/* Logo */}
          <button
            onClick={onLogoClick}
            className="flex items-center gap-2 group focus:outline-none"
            aria-label="Game Arena Home"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-teal-500 flex items-center justify-center text-white shadow-sm">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <span className="text-lg sm:text-xl font-black tracking-tight text-slate-900">
              GAME<span className="text-teal-500">ARENA</span>
            </span>
          </button>

          <div className="h-5 w-px bg-slate-200 mx-1" />

          {/* Profile Button */}
          <button
            className="p-2 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
            title="User Profile"
          >
            <User className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* Search Toggle Button */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className={`p-2 rounded-xl transition-colors ${
              isSearchOpen || searchQuery
                ? "bg-teal-50 text-teal-600 font-bold"
                : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            }`}
            title="Search Games"
          >
            <Search className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Live Search Input Bar (Visible when active or toggled) */}
        {(isSearchOpen || searchQuery) && (
          <div className="flex-1 max-w-md animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="relative flex items-center w-full bg-white/95 backdrop-blur-md rounded-2xl shadow-md border border-white/60 px-3 py-1.5">
              <Search className="w-4 h-4 text-slate-400 mr-2 shrink-0" />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search games (e.g. subway, hill climb, pacman)..."
                className="w-full py-1 bg-transparent text-sm text-slate-900 placeholder-slate-400 focus:outline-none font-medium"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="p-1 rounded-full text-slate-400 hover:text-slate-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        )}

        {/* Right Floating Favorites Pill */}
        <div className="flex items-center gap-2 bg-white/95 backdrop-blur-md px-3 sm:px-4 py-2 rounded-2xl shadow-md border border-white/60">
          <button
            onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
            className={`flex items-center gap-2 text-xs sm:text-sm font-bold transition-all ${
              showFavoritesOnly
                ? "text-rose-600"
                : "text-slate-700 hover:text-rose-500"
            }`}
            title="View Liked Games"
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
              <span className="px-1.5 py-0.5 text-[10px] font-bold rounded-full bg-rose-500 text-white">
                {favoriteCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
