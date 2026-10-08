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
  Smartphone,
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

  // Landscape & Rotation detection
  const isLandscapeGame =
    game?.orientation === "landscape" ||
    game?.category === "Racing" ||
    [
      "hill-climb-racing",
      "drive-mad",
      "moto-x3m",
      "mr-racer",
      "drift-boss",
      "level-devil",
      "retro-bowl",
      "pool-club",
      "slither-io",
      "geometry-dash",
      "stickman-hook",
      "going-up-rooftop",
      "scary-teacher-3d",
      "hide-and-paint",
      "hole-io",
    ].includes(game?.id);

  const [isDeviceLandscape, setIsDeviceLandscape] = useState(false);
  const [forceRotate, setForceRotate] = useState(false);

  useEffect(() => {
    const checkOrientation = () => {
      setIsDeviceLandscape(window.innerWidth > window.innerHeight);
    };
    checkOrientation();
    window.addEventListener("resize", checkOrientation);
    window.addEventListener("orientationchange", checkOrientation);
    return () => {
      window.removeEventListener("resize", checkOrientation);
      window.removeEventListener("orientationchange", checkOrientation);
    };
  }, []);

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
        if (isLandscapeGame && screen.orientation && screen.orientation.lock) {
          try {
            await screen.orientation.lock("landscape");
          } catch (e) {}
        }
      } catch (err) {
        console.error("Fullscreen error:", err);
      }
    } else {
      if (document.exitFullscreen) {
        await document.exitFullscreen();
        setIsFullscreen(false);
        if (screen.orientation && screen.orientation.unlock) {
          try {
            screen.orientation.unlock();
          } catch (e) {}
        }
      }
    }
  };

  const toggleRotate = async () => {
    if (screen.orientation && screen.orientation.lock) {
      try {
        if (!document.fullscreenElement && containerRef.current) {
          await containerRef.current.requestFullscreen();
          setIsFullscreen(true);
        }
        await screen.orientation.lock("landscape");
        return;
      } catch (e) {}
    }
    setForceRotate((prev) => !prev);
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
          particleCount: 60,
          spread: 60,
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
      className={
        forceRotate
          ? "fixed inset-0 z-50 bg-black flex flex-col items-center justify-center w-[100vh] h-[100vw] -translate-x-1/2 -translate-y-1/2 left-1/2 top-1/2 rotate-90 overflow-hidden"
          : "fixed inset-0 z-50 flex items-center justify-center p-0 sm:p-4 md:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200 overflow-y-auto"
      }
      onClick={forceRotate ? undefined : onClose}
    >
      <div
        className={`relative w-full ${
          forceRotate
            ? "h-full bg-slate-900 border-0 flex flex-col"
            : "h-full sm:h-auto sm:max-w-5xl my-auto bg-slate-900 border-0 sm:border border-white/10 rounded-none sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[100dvh] sm:max-h-[95vh]"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header Bar inside Modal */}
        <div className="flex items-center justify-between px-3 sm:px-6 py-2 sm:py-3.5 bg-slate-950 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span className="p-1.5 sm:p-2 rounded-xl bg-teal-500/20 text-teal-400 border border-teal-500/30 shrink-0">
              <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-lg font-black text-white truncate">
                {game.title}
              </h2>
              <div className="flex items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs text-slate-400">
                <span className="text-teal-400 font-bold">{game.category}</span>
                <span>•</span>
                <span className="flex items-center gap-1 text-amber-400 font-bold">
                  <Star className="w-3 h-3 fill-amber-400" />
                  {game.rating}
                </span>
                <span className="hidden xs:inline">•</span>
                <span className="hidden xs:inline">{playsCount.toLocaleString()} plays</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2">
            {/* Quick Rotate to Landscape Button on Mobile */}
            <button
              onClick={toggleRotate}
              className={`p-1.5 sm:p-2 rounded-xl transition-all sm:hidden ${
                forceRotate
                  ? "bg-teal-500 text-white shadow-md shadow-teal-500/25"
                  : "bg-slate-800 text-slate-300 hover:text-white"
              }`}
              title="Rotate to Landscape"
              aria-label="Rotate Screen"
            >
              <Smartphone className={`w-4 h-4 transition-transform ${forceRotate ? "rotate-0" : "rotate-90 text-teal-400"}`} />
            </button>

            {/* Quick Fullscreen button on header */}
            <button
              onClick={toggleFullscreen}
              className="p-1.5 sm:p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white transition-colors"
              title="Fullscreen"
              aria-label="Toggle Fullscreen"
            >
              {isFullscreen ? (
                <Minimize className="w-4 h-4 sm:w-5 sm:h-5" />
              ) : (
                <Maximize className="w-4 h-4 sm:w-5 sm:h-5" />
              )}
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1.5 sm:p-2.5 rounded-xl bg-slate-800 hover:bg-rose-500/20 text-slate-300 hover:text-rose-400 border border-white/5 transition-colors"
              title="Close Game (Esc)"
              aria-label="Close Game"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Landscape Game Mobile Rotation Suggestion */}
        {isLandscapeGame && !isDeviceLandscape && !forceRotate && (
          <div className="flex sm:hidden items-center justify-between px-3 py-1.5 bg-gradient-to-r from-teal-500/20 via-cyan-500/20 to-teal-500/20 border-b border-teal-500/30 text-teal-300 text-xs shrink-0">
            <span className="flex items-center gap-1.5 font-bold">
              <Smartphone className="w-3.5 h-3.5 rotate-90 text-teal-400 animate-pulse" />
              <span>Play in Landscape Mode</span>
            </span>
            <button
              onClick={toggleRotate}
              className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-teal-500 text-white font-black text-[11px] shadow-sm active:scale-95 transition-all"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Rotate 90°</span>
            </button>
          </div>
        )}

        {/* Responsive Game IFrame Viewport */}
        <div
          ref={containerRef}
          className={`relative w-full bg-black flex-1 overflow-hidden flex items-center justify-center group ${
            forceRotate
              ? "h-full min-h-0"
              : "min-h-[50vh] landscape:min-h-[70vh] sm:min-h-0 sm:aspect-[16/9] sm:max-h-[64vh]"
          }`}
        >
          {isLoading && (
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-slate-950 text-slate-300 gap-3">
              <div className="w-8 h-8 sm:w-10 sm:h-10 border-4 border-teal-400/20 border-t-teal-400 rounded-full animate-spin" />
              <p className="text-xs sm:text-sm font-medium tracking-wide">
                Loading <span className="text-teal-400 font-bold">{game.title}</span>...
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

        {/* Compact Mobile-Friendly Control Bar */}
        <div className="flex items-center justify-between gap-2 px-3 sm:px-6 py-2 sm:py-3 bg-slate-950 border-t border-white/10 shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Like Button */}
            <button
              onClick={handleLike}
              className={`flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold transition-all duration-200 active:scale-95 ${
                isFavorite
                  ? "bg-rose-500 text-white shadow-md shadow-rose-500/25"
                  : "bg-slate-800 text-slate-300 hover:text-white border border-white/5"
              }`}
            >
              <Heart
                className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                  isFavorite ? "fill-white" : ""
                }`}
              />
              <span>{isFavorite ? "Liked" : "Like"}</span>
              <span className="text-[10px] sm:text-[11px] opacity-75">
                ({likeCount})
              </span>
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="flex items-center gap-1 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-800 text-slate-300 hover:text-white border border-white/5 transition-colors active:scale-95"
            >
              {copied ? (
                <Check className="w-3.5 h-3.5 text-teal-400" />
              ) : (
                <Share2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              )}
              <span className="hidden xs:inline">{copied ? "Copied!" : "Share"}</span>
            </button>

            {/* Reload Button */}
            <button
              onClick={handleReload}
              className="p-1.5 sm:p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors"
              title="Restart Game"
              aria-label="Restart Game"
            >
              <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </div>

          {/* Tab Switcher (About / Leaderboard) */}
          <div className="flex items-center gap-1 bg-slate-900 p-1 rounded-xl border border-white/5">
            <button
              onClick={() => setActiveTab("about")}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                activeTab === "about"
                  ? "bg-teal-500 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              About
            </button>
            <button
              onClick={() => setActiveTab("leaderboard")}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold transition-colors ${
                activeTab === "leaderboard"
                  ? "bg-teal-500 text-white shadow-sm"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <Trophy className="w-3 h-3" />
              <span>Rankings</span>
            </button>
          </div>
        </div>

        {/* Scrollable Information / Leaderboard Section */}
        <div className="p-3 sm:p-6 bg-slate-900/95 overflow-y-auto max-h-[35vh] border-t border-white/5">
          {activeTab === "about" ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-2 space-y-2 sm:space-y-3">
                <h4 className="text-xs sm:text-sm font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Info className="w-4 h-4 text-teal-400" />
                  How to Play
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3 rounded-xl border border-white/5">
                  {game.instructions ||
                    "Use Arrow keys, WASD, or your touchscreen to interact and play."}
                </p>

                <h4 className="text-xs sm:text-sm font-bold text-slate-300 uppercase tracking-wider pt-1">
                  Description
                </h4>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {game.description}
                </p>
              </div>

              {/* Related Games */}
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  More Games Like This
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {relatedGames.slice(0, 4).map((rel) => (
                    <button
                      key={rel.id}
                      onClick={() => onSelectRelatedGame(rel)}
                      className="group flex flex-col text-left p-1.5 rounded-xl bg-slate-950/60 hover:bg-slate-800/80 border border-white/5 transition-all"
                    >
                      <div className="aspect-[16/10] w-full rounded-lg overflow-hidden mb-1.5 bg-slate-800">
                        <img
                          src={rel.thumbnail}
                          alt={rel.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <span className="text-[11px] font-bold text-white truncate">
                        {rel.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Leaderboard Tab */
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-950/70 p-3 rounded-2xl border border-white/5">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-amber-400" />
                    Top Arena Champions
                  </h4>
                  <p className="text-xs text-slate-400">
                    Highest scores recorded for {game.title}
                  </p>
                </div>

                {/* Score Submission Form */}
                <form onSubmit={handleSubmitScore} className="flex items-center gap-2">
                  <input
                    type="text"
                    placeholder="Your Name"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 w-28 sm:w-32"
                  />
                  <input
                    type="number"
                    placeholder="Score"
                    value={newScore}
                    onChange={(e) => setNewScore(e.target.value)}
                    className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-400 w-20 sm:w-24"
                  />
                  <button
                    type="submit"
                    disabled={isSubmittingScore || !newScore}
                    className="p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-teal-500 hover:bg-teal-600 text-white font-bold text-xs flex items-center gap-1 transition-colors disabled:opacity-50"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Submit</span>
                  </button>
                </form>
              </div>

              {/* Leaderboard Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] font-bold">
                    <tr>
                      <th className="px-3 py-2 rounded-l-lg">Rank</th>
                      <th className="px-3 py-2">Player</th>
                      <th className="px-3 py-2">Score</th>
                      <th className="px-3 py-2 rounded-r-lg">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {leaderboard.length > 0 ? (
                      leaderboard.map((item, idx) => (
                        <tr key={item.id || idx} className="hover:bg-slate-800/40">
                          <td className="px-3 py-2 font-black">
                            {idx === 0
                              ? "🥇 1st"
                              : idx === 1
                              ? "🥈 2nd"
                              : idx === 2
                              ? "🥉 3rd"
                              : `#${idx + 1}`}
                          </td>
                          <td className="px-3 py-2 font-bold text-white">
                            {item.playerName}
                          </td>
                          <td className="px-3 py-2 font-mono font-bold text-teal-400">
                            {item.score.toLocaleString()}
                          </td>
                          <td className="px-3 py-2 text-slate-500 text-[11px]">
                            {item.date || "Today"}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan={4} className="text-center py-6 text-slate-500">
                          No scores yet! Be the first to submit your score above!
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
