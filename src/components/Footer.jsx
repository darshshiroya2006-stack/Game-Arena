"use client";

import React from "react";
import Link from "next/link";
import { Gamepad2, Heart, Sparkles } from "lucide-react";
import { CATEGORIES } from "@/data/games";

export default function Footer({ onSelectCategory }) {
  return (
    <footer className="w-full max-w-[1700px] mx-auto px-2.5 sm:px-6 my-6 sm:my-10">
      <div className="bg-white/95 backdrop-blur-md rounded-3xl shadow-xl border border-white/60 p-6 sm:p-10 text-slate-600">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="space-y-3 md:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-cyan-500 to-teal-500 flex items-center justify-center text-white shadow-sm">
                <Gamepad2 className="w-5 h-5 fill-current" />
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tight">
                GAME<span className="text-teal-500">ARENA</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 max-w-md leading-relaxed">
              The ultimate arena for free online web games. Play Subway Surfers, Hill Climb Racing,
              Drive Mad, Moto X3M, Monkey Mart, and 20+ authentic games instantly in your browser
              with zero downloads or installs.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
              <span>Next.js Fullstack</span>
              <span>•</span>
              <span className="flex items-center gap-1 text-teal-600 font-bold">
                <Sparkles className="w-3 h-3" /> 100% Free & Unblocked
              </span>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-3">
              Popular Categories
            </h4>
            <ul className="grid grid-cols-2 sm:grid-cols-1 gap-2 text-xs sm:text-sm font-medium">
              {CATEGORIES.slice(1).map((cat) => (
                <li key={cat.id}>
                  <button
                    onClick={() => onSelectCategory(cat.id)}
                    className="hover:text-teal-600 transition-colors text-left"
                  >
                    {cat.name} Games
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* About & Legal */}
          <div>
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-900 mb-3">
              Platform & Legal
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-medium">
              <li>
                <Link href="/about" className="hover:text-teal-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-teal-600 transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-teal-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-teal-600 transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3 text-center sm:text-left">
          <p>© {new Date().getFullYear()} Game Arena. All rights reserved by Dvs solution.</p>
          <p className="flex items-center gap-1 justify-center sm:justify-start">
            Crafted with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> by Dvs solution for gamers worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
