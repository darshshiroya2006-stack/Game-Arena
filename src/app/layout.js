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
  other: {
    monetag: "1ac3849120e2621f3f1b8e1ec1cf19da",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="h-full">
      <head>
        <meta name="monetag" content="1ac3849120e2621f3f1b8e1ec1cf19da" />
        <script
          src="https://quge5.com/88/tag.min.js"
          data-zone="283786"
          async
          data-cfasync="false"
        ></script>
      </head>
      <body className="min-h-full flex flex-col antialiased selection:bg-teal-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
