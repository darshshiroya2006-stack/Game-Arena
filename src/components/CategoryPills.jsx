"use client";

import React from "react";
import {
  Gamepad2,
  Swords,
  Car,
  Puzzle,
  Joystick,
  Users,
  Sparkles,
} from "lucide-react";
import { CATEGORIES } from "@/data/games";

const ICON_MAP = {
  Gamepad2: Gamepad2,
  Swords: Swords,
  Car: Car,
  Puzzle: Puzzle,
  Joystick: Joystick,
  Users: Users,
};

export default function CategoryPills({
  activeCategory,
  onSelectCategory,
  categoryCounts = {},
}) {
  return (
    <div className="w-full py-4 border-b border-white/5 bg-[#090d16]/70 backdrop-blur-md sticky top-16 sm:top-20 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar py-1">
          {CATEGORIES.map((cat) => {
            const Icon = ICON_MAP[cat.icon] || Sparkles;
            const isActive = activeCategory === cat.id;
            const count = categoryCounts[cat.id];

            return (
              <button
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide whitespace-nowrap transition-all duration-200 shrink-0 ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 scale-[1.03] ring-1 ring-cyan-400"
                    : "bg-slate-800/80 hover:bg-slate-700/90 text-slate-300 hover:text-white border border-white/5"
                }`}
              >
                <Icon
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                    isActive ? "text-white" : "text-cyan-400"
                  }`}
                />
                <span>{cat.name}</span>
                {typeof count === "number" && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      isActive
                        ? "bg-black/25 text-cyan-100"
                        : "bg-slate-900/80 text-slate-400"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
