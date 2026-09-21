"use client";

import React, { useRef, useState, useEffect } from "react";
import {
  Maximize,
  Minimize,
  Heart,
  Share2,
  X,
  Star,
  Info,
  RotateCcw,
  Sparkles,
  Gamepad2,
  Check,
  Trophy,
  Send,
} from "lucide-react";
import confetti from "canvas-confetti";

export default function GamePlayer({
  game,
  onClose,
  isFavorite = false,
  onToggleFavorite,
  onSelectRelatedGame,
  relatedGames = [],
}) {
  const containerRef = useRef(null);
  const iframeRef = useRef(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [likeCount, setLikeCount] = useState(game?.likesCount || 1280);
  const [playsCount, setPlaysCount] = useState(game?.playsCount || 0);

  // Leaderboard state
  const [leaderboard, setLeaderboard] = useState([]);
  const [playerName, setPlayerName] = useState("");
  const [newScore, setNewScore] = useState("");
  const [isSubmittingScore, setIsSubmittingScore] = useState(false);
  const [activeTab, setActiveTab] = useState("about"); // 'about' | 'leaderboard'

  // Monitor browser fullscreen change events
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => {
      document.removeEventListener("fullscreenchange", handleFsChange);
    };
  }, []);

  // Keyboard shortcut to close (Escape)
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !document.fullscreenElement) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  // When game opens: increment play count & fetch leaderboard
  useEffect(() => {
    setIsLoading(true);
    setLikeCount(game?.likesCount || 1280);
    setPlaysCount(game?.playsCount || 0);

    if (game?.id) {
      // 1. Backend track play
      fetch(`/api/games/${game.id}/play`, { method: "POST" })
        .then((res) => res.json())
        .then((data) => {
          if (data.success && typeof data.playsCount === "number") {
            setPlaysCount(data.playsCount);
          }
        })
        .catch(() => {});

      // 2. Fetch Leaderboard
      fetch(`/api/leaderboard?gameId=${game.id}`)
        .then((res) => res.json())
        .then((data) => {
          if (data.success && Array.isArray(data.leaderboard)) {
            setLeaderboard(data.leaderboard);
          }
        })
        .catch(() => {});
    }
  }, [game?.id, game?.likesCount, game?.playsCount]);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      try {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } catch (err) {
        console.error("Fullscreen error:", err);
      }
    } else {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    }
  };

  const handleLike = (e) => {
    e.stopPropagation();
    const nextFavorite = !isFavorite;
    onToggleFavorite?.(game);

    const delta = nextFavorite ? 1 : -1;
    setLikeCount((prev) => Math.max(0, prev + delta));

    // Call backend like API
    fetch(`/api/games/${game.id}/like`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ delta }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && typeof data.likesCount === "number") {
          setLikeCount(data.likesCount);
        }
      })
      .catch(() => {});

    if (nextFavorite) {
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.7 },
          colors: ["#ec4899", "#38bdf8", "#a855f7", "#fbbf24"],
        });
      } catch (err) {
        // ignore
      }
    }
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      } catch (err) {
        console.error("Clipboard copy failed:", err);
      }
    }
  };

  const handleReload = () => {
    if (iframeRef.current) {
      setIsLoading(true);
      iframeRef.current.src = game.embedUrl;
    }
  };

  const handleSubmitScore = async (e) => {
    e.preventDefault();
    const scoreVal = parseInt(newScore, 10);
    if (isNaN(scoreVal) || scoreVal <= 0) return;

    setIsSubmittingScore(true);
    try {
      const res = await fetch("/api/leaderboard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gameId: game.id,
          playerName: playerName || "Anonymous Player",
          score: scoreVal,
        }),
      });
      const data = await res.json();
      if (data.success && data.entry) {
        setLeaderboard((prev) =>
          [...prev, data.entry].sort((a, b) => b.score - a.score).slice(0, 10)
        );
        setNewScore("");
        // Confetti for score submission
        confetti({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.8 },
          colors: ["#10b981", "#38bdf8", "#facc15"],
        });
      }
    } catch (err) {
      console.error("Failed to submit score:", err);
    } finally {
      setIsSubmittingScore(false);
    }
  };

  if (!game) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl my-auto bg-slate-900 border border-white/10 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar inside Modal */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 bg-slate-950/80 border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            <span className="p-2 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
              <Gamepad2 className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-base sm:text-lg font-bold text-white truncate">
                {game.title}
              </h2>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <span className="text-cyan-400 font-medium">{game.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-amber-400 font-semibold">
                  <Star className="w-3 h-3 fill-amber-400" />
                  {game.rating}
                </span>
                <span>•</span>
                <span>{playsCount.toLocaleString()} plays</span>
              </div>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 sm:p-2.5 rounded-xl bg-slate-800/80 hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 border border-white/5 transition-all duration-200"
            title="Close Game (Esc)"
            aria-label="Close Game"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Responsive Game IFrame Viewport */}
        <div
          ref={containerRef}
          className="relative w-full bg-black aspect-[4/3] sm:aspect-[16/9] max-h-[66vh] overflow-hidden flex items-center justify-center group"
        >
          {isLoading && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-950 text-slate-300 gap-3">
              <div className="w-10 h-10 border-4 border-cyan-400/20 border-t-cyan-400 rounded-full animate-spin" />
              <p className="text-xs sm:text-sm font-medium tracking-wide">
                Loading <span className="text-cyan-400 font-bold">{game.title}</span>...
              </p>
            </div>
          )}

          <iframe
            ref={iframeRef}
            src={game.embedUrl}
            title={game.title}
            onLoad={() => setIsLoading(false)}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
            className="w-full h-full border-0"
          />
        </div>

        {/* Control Bar Below the Player */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 sm:py-4 bg-slate-950/90 border-t border-white/10">
          <div className="flex items-center gap-2">
            {/* Like / Favorite Button */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all duration-200 ${
                isFavorite
                  ? "bg-rose-500 text-white shadow-lg shadow-rose-500/25"
                  : "bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/5"
              }`}
            >
              <Heart
                className={`w-4 h-4 transition-transform duration-200 ${
                  isFavorite ? "fill-white scale-110" : ""
                }`}
              />
              <span>{isFavorite ? "Liked" : "Like"}</span>
              <span className="text-[11px] opacity-75">({likeCount})</span>
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/5 transition-all duration-200"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Link Copied!</span>
                </>
              ) : (
                <>
                  <Share2 className="w-4 h-4" />
                  <span>Share</span>
                </>
              )}
            </button>

            {/* Reload Game Button */}
            <button
              onClick={handleReload}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-300 hover:text-white border border-white/5 transition-all duration-200"
              title="Restart Game"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            {/* Fullscreen Button */}
            <button
              onClick={toggleFullscreen}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white shadow-md shadow-cyan-500/20 transition-all duration-200"
            >
              {isFullscreen ? (
                <>
                  <Minimize className="w-4 h-4" />
                  <span>Exit Fullscreen</span>
                </>
              ) : (
                <>
                  <Maximize className="w-4 h-4" />
                  <span>Full Screen</span>
                </>
              )}
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              Close Game
            </button>
          </div>
        </div>

        {/* Tabs: About Game vs. Leaderboard */}
        <div className="flex items-center gap-3 px-4 sm:px-6 pt-3 bg-slate-900 border-t border-white/5">
          <button
            onClick={() => setActiveTab("about")}
            className={`flex items-center gap-2 pb-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
              activeTab === "about"
                ? "text-cyan-400 border-cyan-400"
                : "text-slate-400 border-transparent hover:text-white"
            }`}
          >
            <Info className="w-4 h-4" />
            About & Controls
          </button>
          <button
            onClick={() => setActiveTab("leaderboard")}
            className={`flex items-center gap-2 pb-2.5 text-xs sm:text-sm font-bold border-b-2 transition-colors ${
              activeTab === "leaderboard"
                ? "text-amber-400 border-amber-400"
                : "text-slate-400 border-transparent hover:text-white"
            }`}
          >
            <Trophy className="w-4 h-4" />
            Arena Leaderboard
            {leaderboard.length > 0 && (
              <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-400/20 text-amber-300 font-bold">
                {leaderboard.length}
              </span>
            )}
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-4 sm:p-6 bg-slate-900 text-slate-300 space-y-4 max-h-[30vh] overflow-y-auto">
          {activeTab === "about" ? (
            <>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <Info className="w-4 h-4 text-cyan-400" />
                  About {game.title}
                </h4>
                <p className="mt-1 text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {game.description}
                </p>
              </div>

              {game.instructions && (
                <div className="p-3.5 rounded-xl bg-slate-950/70 border border-white/5">
                  <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider block mb-1">
                    How to Play / Controls
                  </span>
                  <p className="text-xs sm:text-sm text-slate-300 font-mono">
                    {game.instructions}
                  </p>
                </div>
              )}
            </>
          ) : (
            /* Leaderboard Tab */
            <div className="space-y-4">
              {/* Submit Score Form */}
              <form
                onSubmit={handleSubmitScore}
                className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-slate-950/80 border border-white/5"
              >
                <span className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1">
                  <Trophy className="w-3.5 h-3.5" /> Submit Score:
                </span>
                <input
                  type="text"
                  placeholder="Player Name"
                  value={playerName}
                  onChange={(e) => setPlayerName(e.target.value)}
                  className="px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400"
                />
                <input
                  type="number"
                  placeholder="Score"
                  value={newScore}
                  onChange={(e) => setNewScore(e.target.value)}
                  required
                  className="w-24 px-3 py-1.5 rounded-lg bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-400"
                />
                <button
                  type="submit"
                  disabled={isSubmittingScore}
                  className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs transition-colors shadow-md disabled:opacity-50"
                >
                  <Send className="w-3 h-3" />
                  {isSubmittingScore ? "Saving..." : "Submit"}
                </button>
              </form>

              {/* Leaderboard Table */}
              {leaderboard.length > 0 ? (
                <div className="rounded-xl overflow-hidden border border-white/5 bg-slate-950/60">
                  <div className="grid grid-cols-12 px-3 py-2 text-[11px] font-bold text-slate-400 border-b border-white/5 uppercase">
                    <span className="col-span-2">Rank</span>
                    <span className="col-span-6">Player</span>
                    <span className="col-span-4 text-right">Score</span>
                  </div>
                  <div className="divide-y divide-white/5">
                    {leaderboard.map((item, idx) => (
                      <div
                        key={item.id || idx}
                        className="grid grid-cols-12 px-3 py-2 text-xs items-center hover:bg-white/5 transition-colors"
                      >
                        <span className="col-span-2 font-bold flex items-center gap-1">
                          {idx === 0 ? "🥇" : idx === 1 ? "🥈" : idx === 2 ? "🥉" : `#${idx + 1}`}
                        </span>
                        <span className="col-span-6 font-medium text-white truncate">
                          {item.playerName}
                        </span>
                        <span className="col-span-4 text-right font-mono font-bold text-amber-400">
                          {item.score.toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-400 text-center py-4">
                  No scores recorded yet. Be the first to set a high score in Game Arena!
                </p>
              )}
            </div>
          )}

          {/* Related Games Row */}
          {relatedGames.length > 0 && (
            <div className="pt-2 border-t border-white/5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                More Games in Game Arena
              </h4>
              <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">
                {relatedGames.slice(0, 6).map((rel) => (
                  <button
                    key={rel.id}
                    onClick={() => onSelectRelatedGame(rel)}
                    className="group relative rounded-xl overflow-hidden aspect-video bg-slate-950 border border-white/5 hover:border-cyan-400/50 hover:scale-105 transition-all duration-200 text-left"
                  >
                    <img
                      src={rel.thumbnail}
                      alt={rel.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-1.5 flex items-end">
                      <span className="text-[10px] font-semibold text-white truncate w-full group-hover:text-cyan-400">
                        {rel.title}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
