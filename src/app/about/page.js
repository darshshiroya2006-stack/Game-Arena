  import Link from "next/link";
import { Gamepad2, ArrowLeft, ShieldCheck, Zap, Users, Trophy, Sparkles, Mail, Globe, Heart } from "lucide-react";

export const metadata = {
  title: "About Us | Game Arena - Powered by Dvs solution",
  description:
    "Learn about Game Arena, our mission to deliver free, high-speed, unblocked browser gaming, and the team behind the platform at Dvs solution.",
};

export default function AboutPage() {
  return (
    <div className="min-h-screen py-6 sm:py-10 px-3 sm:px-6 max-w-5xl mx-auto flex flex-col gap-6 sm:gap-8">
      {/* Top Bar / Navigation */}
      <div className="flex items-center justify-between bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl shadow-md border border-white/60">
        <Link
          href="/"
          className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-teal-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Games</span>
        </Link>
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-xl bg-gradient-to-tr from-cyan-500 to-teal-500 flex items-center justify-center text-white shadow-sm">
            <Gamepad2 className="w-4 h-4" />
          </div>
          <span className="text-base sm:text-lg font-black tracking-tight text-slate-900">
            GAME<span className="text-teal-500">ARENA</span>
          </span>
        </Link>
      </div>

      {/* Hero Header */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-12 shadow-xl border border-white/60 text-center space-y-4">
        <span className="px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-teal-50 text-teal-600 border border-teal-200">
          About Our Platform
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight">
          Welcome to <span className="text-teal-500">Game Arena</span>
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-2xl mx-auto leading-relaxed">
          Game Arena is an ultra-fast, modern web gaming platform engineered by{" "}
          <strong className="text-slate-900">Dvs solution</strong>. We provide instant access to high-quality,
          curated HTML5 and WebGL games directly in your browser with zero downloads, zero installations, and
          no subscription fees.
        </p>
      </div>

      {/* Core Highlights */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white/60 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center font-bold">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">Instant & Unblocked</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Every game is optimized to run smoothly on desktop, Chromebooks, tablets, and smartphones without lag or heavy hardware requirements.
          </p>
        </div>

        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white/60 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">100% Safe & Family Friendly</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            We strictly curate our catalog to ensure all titles are malware-free, family-friendly, and enjoyable for gamers of all age groups.
          </p>
        </div>

        <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 shadow-lg border border-white/60 space-y-3">
          <div className="w-10 h-10 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
            <Trophy className="w-5 h-5" />
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900">Competitive Leaderboards</h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Compete with players worldwide, track your high scores, and earn your place at the top of the global Arena Leaderboards.
          </p>
        </div>
      </div>

      {/* Company & Mission Section */}
      <div className="bg-white/95 backdrop-blur-md rounded-3xl p-6 sm:p-10 shadow-xl border border-white/60 space-y-6 text-slate-700 text-sm sm:text-base leading-relaxed">
        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-teal-500" />
          Our Mission & Vision
        </h2>
        <p>
          Founded by <strong>Dvs solution</strong>, our mission is to eliminate barriers between gamers and the games they love. Traditional gaming often requires high-end graphics cards, hefty downloads, and invasive software installations. Game Arena changes that paradigm by bringing console-grade casual entertainment directly into web browsers.
        </p>
        <p>
          Whether you have a 5-minute break between classes or want to challenge friends in multiplayer showdowns, Game Arena delivers seamless gameplay in one single tap.
        </p>

        <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight pt-2">
          Original Game Developers & Copyright
        </h2>
        <p>
          We deeply respect intellectual property and the creative efforts of game studios and indie developers worldwide. All featured titles — including classics like <em>Subway Surfers</em>, <em>Hill Climb Racing</em>, <em>Drive Mad</em>, <em>Moto X3M</em>, and <em>Monkey Mart</em> — remain the exclusive property of their respective creators and publishers.
        </p>
        <p>
          If you are a developer looking to showcase your game to millions of passionate players, or if you hold rights to any title and have inquiries, please visit our{" "}
          <Link href="/contact" className="text-teal-600 font-bold hover:underline">
            Contact Us
          </Link>{" "}
          page.
        </p>

        <div className="pt-4 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-3">
          <p>© {new Date().getFullYear()} Game Arena. All rights reserved by Dvs solution.</p>
          <div className="flex items-center gap-4 font-bold">
            <Link href="/privacy" className="hover:text-teal-600">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-teal-600">Terms of Service</Link>
            <Link href="/contact" className="hover:text-teal-600">Contact Us</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
