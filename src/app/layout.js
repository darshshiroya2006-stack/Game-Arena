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
        {/* Google Analytics for Firebase */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-FS29LQDK6Y"
        ></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-FS29LQDK6Y');
            `,
          }}
        ></script>
      </head>
      <body className="min-h-full flex flex-col antialiased selection:bg-teal-500 selection:text-white">
        {children}

        {/* Firebase SDK Module */}
        <script
          type="module"
          dangerouslySetInnerHTML={{
            __html: `
              import { initializeApp } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-app.js";
              import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.19.0/firebase-analytics.js";

              const firebaseConfig = {
                apiKey: "AIzaSyAPMsrw0xj06Jzd9TR5-qUW3XJolKfOgrk",
                authDomain: "game-arena-ed9e1.firebaseapp.com",
                projectId: "game-arena-ed9e1",
                storageBucket: "game-arena-ed9e1.firebasestorage.app",
                messagingSenderId: "843337496204",
                appId: "1:843337496204:web:dac878156afd5aafbeada9",
                measurementId: "G-FS29LQDK6Y"
              };

              const app = initializeApp(firebaseConfig);
              if (typeof window !== "undefined") {
                try {
                  const analytics = getAnalytics(app);
                } catch (err) {
                  console.warn("Firebase Analytics error:", err);
                }
              }
            `,
          }}
        ></script>
      </body>
    </html>
  );
}
