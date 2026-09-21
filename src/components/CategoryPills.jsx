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
    <div className="w-full max-w-[1700px] mx-auto px-2.5 sm:px-6 my-1 sm:my-2">
      <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-1 scroll-smooth">
        {CATEGORIES.map((cat) => {
          const Icon = ICON_MAP[cat.icon] || Sparkles;
          const isActive = activeCategory === cat.id;
          const count = categoryCounts[cat.id];

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(cat.id)}
              className={`flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 rounded-2xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 shrink-0 shadow-sm ${
                isActive
                  ? "bg-slate-900 text-white shadow-md scale-[1.02] ring-2 ring-white/50"
                  : "bg-white/90 hover:bg-white text-slate-700 hover:text-slate-950 border border-white/60 hover:scale-[1.01]"
              }`}
            >
              <Icon
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                  isActive ? "text-teal-400" : "text-teal-600"
                }`}
              />
              <span>{cat.name}</span>
              {typeof count === "number" && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    isActive
                      ? "bg-white/20 text-teal-200"
                      : "bg-slate-100 text-slate-500"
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
  );
}
