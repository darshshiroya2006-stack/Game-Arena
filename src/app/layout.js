import "./globals.css";

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata = {
  title: "Game Arena - Play Free Online Games - Instant & Unblocked",
  description:
    "Game Arena is the ultimate destination for free online browser games. Play action, arcade, puzzle, racing, and 2-player games instantly with leaderboards and full screen mode.",
  keywords: ["game arena", "free games", "online games", "arcade games", "html5 games", "unblocked games"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark h-full">
      <body className="min-h-full flex flex-col bg-[#090d16] text-slate-100 antialiased selection:bg-cyan-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
