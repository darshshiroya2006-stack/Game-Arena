"use client";

import React from "react";
import { Gamepad2, Heart, Sparkles } from "lucide-react";
import { CATEGORIES } from "@/data/games";

export default function Footer({ onSelectCategory }) {
  return (
    <footer className="w-full mt-auto border-t border-white/10 bg-[#070a12] text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
        {/* Brand */}
        <div className="space-y-3 md:col-span-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-amber-400 via-rose-500 to-cyan-400 flex items-center justify-center text-slate-950">
              <Gamepad2 className="w-5 h-5 text-slate-950 fill-current" />
            </div>
            <span className="text-lg font-black text-white tracking-tight">
              GAME<span className="text-cyan-400">ARENA</span>
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 max-w-md leading-relaxed">
            The ultimate arena for free online web games. Play 2048, Hextris,
            Clumsy Bird, T-Rex Dino, Cyber Racer, and multiplayer games instantly in your browser
            with zero downloads or installs.
          </p>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Powered by Next.js & Fullstack Backend</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-cyan-400">
              <Sparkles className="w-3 h-3" /> 100% Free to Play
            </span>
          </div>
        </div>

        {/* Quick Categories */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
            Popular Categories
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm">
            {CATEGORIES.slice(1).map((cat) => (
              <li key={cat.id}>
                <button
                  onClick={() => onSelectCategory(cat.id)}
                  className="hover:text-cyan-400 transition-colors"
                >
                  {cat.name} Games
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* About & Legal */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
            Platform
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm">
            <li>
              <span className="hover:text-slate-300 cursor-pointer">
                About Game Arena
              </span>
            </li>
            <li>
              <span className="hover:text-slate-300 cursor-pointer">
                Game Developers
              </span>
            </li>
            <li>
              <span className="hover:text-slate-300 cursor-pointer">
                Privacy Policy
              </span>
            </li>
            <li>
              <span className="hover:text-slate-300 cursor-pointer">
                Terms of Service
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
        <p>© {new Date().getFullYear()} Game Arena. All games are property of their respective creators.</p>
        <p className="flex items-center gap-1">
          Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for gamers worldwide.
        </p>
      </div>
    </footer>
  );
}
