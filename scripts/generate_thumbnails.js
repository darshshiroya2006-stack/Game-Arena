const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'public', 'thumbnails');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const thumbnails = {
  'hextris.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#090d16"/>
      <stop offset="100%" stop-color="#1e1b4b"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bg)" rx="48"/>
  <g transform="translate(300, 270)">
    <!-- Hexagon Outer layers -->
    <polygon points="0,-160 138,-80 138,80 0,160 -138,80 -138,-80" fill="none" stroke="#06b6d4" stroke-width="16"/>
    <polygon points="0,-115 100,-58 100,58 0,115 -100,58 -100,-58" fill="none" stroke="#ec4899" stroke-width="16"/>
    <polygon points="0,-70 60,-35 60,35 0,70 -60,35 -60,-35" fill="none" stroke="#eab308" stroke-width="16"/>
    <polygon points="0,-30 26,-15 26,15 0,30 -26,15 -26,-15" fill="#38bdf8"/>
  </g>
  <text x="300" y="520" font-family="system-ui, sans-serif" font-size="40" font-weight="900" fill="#38bdf8" text-anchor="middle" letter-spacing="6">HEXTRIS</text>
</svg>`,

  'tower.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#180b29"/>
      <stop offset="100%" stop-color="#090d16"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bg)" rx="48"/>
  <!-- Crane & swinging block -->
  <line x1="300" y1="50" x2="300" y2="130" stroke="#f43f5e" stroke-width="6"/>
  <rect x="230" y="130" width="140" height="50" rx="10" fill="#f43f5e"/>
  <!-- Tower stack -->
  <rect x="220" y="240" width="160" height="55" rx="8" fill="#fb7185"/>
  <rect x="210" y="295" width="180" height="55" rx="8" fill="#e11d48"/>
  <rect x="190" y="350" width="220" height="55" rx="8" fill="#be123c"/>
  <rect x="170" y="405" width="260" height="55" rx="8" fill="#9f1239"/>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#fda4af" text-anchor="middle" letter-spacing="4">TOWER MASTER</text>
</svg>`,

  'clumsy-bird.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#042f2e"/>
      <stop offset="100%" stop-color="#022c22"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bg)" rx="48"/>
  <!-- Pipes -->
  <rect x="120" y="60" width="80" height="150" fill="#10b981" rx="8"/>
  <rect x="110" y="210" width="100" height="40" fill="#059669" rx="6"/>
  <rect x="120" y="380" width="80" height="150" fill="#10b981" rx="8"/>
  <rect x="110" y="340" width="100" height="40" fill="#059669" rx="6"/>
  <!-- Bird -->
  <circle cx="380" cy="280" r="50" fill="#fbbf24"/>
  <circle cx="405" cy="265" r="14" fill="#ffffff"/>
  <circle cx="410" cy="265" r="6" fill="#0f172a"/>
  <polygon points="415,275 455,290 415,305" fill="#f97316"/>
  <ellipse cx="345" cy="285" rx="25" ry="15" fill="#f59e0b"/>
  <text x="300" y="540" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#6ee7b7" text-anchor="middle" letter-spacing="4">CLUMSY BIRD</text>
</svg>`,

  'dino.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#090d16" rx="48"/>
  <!-- Ground -->
  <line x1="60" y1="420" x2="540" y2="420" stroke="#334155" stroke-width="8"/>
  <!-- Dino Pixel silhouette -->
  <g fill="#38bdf8" transform="translate(140, 160) scale(1.8)">
    <rect x="30" y="10" width="40" height="40"/>
    <rect x="40" y="20" width="8" height="8" fill="#090d16"/>
    <rect x="20" y="40" width="45" height="50"/>
    <rect x="10" y="50" width="15" height="30"/>
    <rect x="25" y="90" width="10" height="25"/>
    <rect x="45" y="90" width="10" height="25"/>
  </g>
  <!-- Cactus -->
  <g fill="#f43f5e" transform="translate(380, 270) scale(1.6)">
    <rect x="20" y="10" width="16" height="80" rx="4"/>
    <rect x="6" y="30" width="14" height="12" rx="3"/>
    <rect x="6" y="20" width="10" height="20" rx="3"/>
    <rect x="36" y="40" width="14" height="12" rx="3"/>
    <rect x="40" y="30" width="10" height="20" rx="3"/>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#38bdf8" text-anchor="middle" letter-spacing="4">T-REX RUNNER</text>
</svg>`,

  'pong.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#090d16" rx="48"/>
  <!-- Center dotted line -->
  <line x1="300" y1="80" x2="300" y2="440" stroke="#334155" stroke-width="8" stroke-dasharray="16,16"/>
  <!-- Paddle 1 (Blue) -->
  <rect x="80" y="180" width="24" height="160" rx="12" fill="#38bdf8"/>
  <!-- Paddle 2 (Pink) -->
  <rect x="496" y="220" width="24" height="160" rx="12" fill="#ec4899"/>
  <!-- Ball with motion blur -->
  <circle cx="340" cy="270" r="22" fill="#f8fafc"/>
  <circle cx="300" cy="260" r="14" fill="#38bdf8" opacity="0.4"/>
  <circle cx="260" cy="250" r="8" fill="#38bdf8" opacity="0.2"/>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#f8fafc" text-anchor="middle" letter-spacing="4">NEON PONG 2P</text>
</svg>`,

  'snake.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#022c22" rx="48"/>
  <g fill="#10b981">
    <rect x="120" y="320" width="50" height="50" rx="10"/>
    <rect x="180" y="320" width="50" height="50" rx="10"/>
    <rect x="240" y="320" width="50" height="50" rx="10"/>
    <rect x="240" y="260" width="50" height="50" rx="10"/>
    <rect x="240" y="200" width="50" height="50" rx="10"/>
    <rect x="300" y="200" width="50" height="50" rx="10"/>
    <rect x="360" y="200" width="50" height="50" rx="10" fill="#34d399"/>
    <!-- Eyes -->
    <circle cx="395" cy="215" r="5" fill="#064e3b"/>
    <circle cx="395" cy="235" r="5" fill="#064e3b"/>
  </g>
  <!-- Apple Food -->
  <circle cx="480" cy="225" r="24" fill="#ef4444"/>
  <path d="M480 201 Q490 185 500 190" stroke="#10b981" stroke-width="6" fill="none"/>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#34d399" text-anchor="middle" letter-spacing="4">CYBER SNAKE</text>
</svg>`,

  'space-invaders.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#050515" rx="48"/>
  <!-- Alien pixel sprite -->
  <g fill="#a855f7" transform="translate(180, 120) scale(1.6)">
    <rect x="30" y="10" width="90" height="20"/>
    <rect x="10" y="30" width="130" height="30"/>
    <rect x="10" y="60" width="30" height="40"/>
    <rect x="110" y="60" width="30" height="40"/>
    <rect x="40" y="40" width="20" height="20" fill="#050515"/>
    <rect x="90" y="40" width="20" height="20" fill="#050515"/>
    <rect x="50" y="80" width="50" height="20"/>
  </g>
  <!-- Player Cannon -->
  <g fill="#06b6d4" transform="translate(250, 370)">
    <polygon points="50,0 30,30 70,30"/>
    <rect x="10" y="30" width="80" height="30" rx="6"/>
  </g>
  <!-- Laser -->
  <line x1="300" y1="310" x2="300" y2="350" stroke="#38bdf8" stroke-width="8"/>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="34" font-weight="900" fill="#c084fc" text-anchor="middle" letter-spacing="4">GALAXY INVADERS</text>
</svg>`,

  'breakout.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#0f172a" rx="48"/>
  <!-- Bricks -->
  <g transform="translate(70, 90)">
    <rect x="0" y="0" width="105" height="36" rx="6" fill="#ef4444"/>
    <rect x="120" y="0" width="105" height="36" rx="6" fill="#f97316"/>
    <rect x="240" y="0" width="105" height="36" rx="6" fill="#eab308"/>
    <rect x="360" y="0" width="105" height="36" rx="6" fill="#10b981"/>
    <rect x="0" y="48" width="105" height="36" rx="6" fill="#06b6d4"/>
    <rect x="120" y="48" width="105" height="36" rx="6" fill="#3b82f6"/>
    <rect x="240" y="48" width="105" height="36" rx="6" fill="#8b5cf6"/>
    <rect x="360" y="48" width="105" height="36" rx="6" fill="#ec4899"/>
  </g>
  <!-- Ball -->
  <circle cx="280" cy="270" r="16" fill="#f8fafc"/>
  <!-- Paddle -->
  <rect x="210" y="380" width="180" height="28" rx="14" fill="#38bdf8"/>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#38bdf8" text-anchor="middle" letter-spacing="4">BRICK BREAKER</text>
</svg>`,

  'pacman.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#090d16" rx="48"/>
  <!-- Pacman -->
  <g transform="translate(180, 260)">
    <path d="M 0,0 L 80,-80 A 110,110 0 1,0 80,80 Z" fill="#eab308"/>
    <circle cx="10" cy="-60" r="12" fill="#090d16"/>
  </g>
  <!-- Dots -->
  <circle cx="350" cy="260" r="16" fill="#fde047"/>
  <circle cx="430" cy="260" r="16" fill="#fde047"/>
  <circle cx="510" cy="260" r="26" fill="#f59e0b"/>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#fde047" text-anchor="middle" letter-spacing="6">PACMAN RETRO</text>
</svg>`,

  'tetris.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#090d16" rx="48"/>
  <g transform="translate(150, 100)">
    <!-- T piece -->
    <rect x="100" y="40" width="50" height="50" rx="8" fill="#a855f7"/>
    <rect x="50" y="90" width="50" height="50" rx="8" fill="#a855f7"/>
    <rect x="100" y="90" width="50" height="50" rx="8" fill="#a855f7"/>
    <rect x="150" y="90" width="50" height="50" rx="8" fill="#a855f7"/>
    <!-- L piece -->
    <rect x="200" y="150" width="50" height="50" rx="8" fill="#f97316"/>
    <rect x="200" y="200" width="50" height="50" rx="8" fill="#f97316"/>
    <rect x="200" y="250" width="50" height="50" rx="8" fill="#f97316"/>
    <rect x="250" y="250" width="50" height="50" rx="8" fill="#f97316"/>
    <!-- Line piece -->
    <rect x="0" y="250" width="50" height="50" rx="8" fill="#06b6d4"/>
    <rect x="50" y="250" width="50" height="50" rx="8" fill="#06b6d4"/>
    <rect x="100" y="250" width="50" height="50" rx="8" fill="#06b6d4"/>
    <rect x="150" y="250" width="50" height="50" rx="8" fill="#06b6d4"/>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#06b6d4" text-anchor="middle" letter-spacing="6">NEON TETRIS</text>
</svg>`,

  'tictactoe.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#090d16" rx="48"/>
  <g stroke="#334155" stroke-width="12" stroke-linecap="round" transform="translate(130, 90)">
    <line x1="120" y1="20" x2="120" y2="340"/>
    <line x1="230" y1="20" x2="230" y2="340"/>
    <line x1="20" y1="120" x2="330" y2="120"/>
    <line x1="20" y1="230" x2="330" y2="230"/>
    <!-- X -->
    <g stroke="#06b6d4" stroke-width="14">
      <line x1="35" y1="35" x2="95" y2="95"/>
      <line x1="95" y1="35" x2="35" y2="95"/>
      <line x1="255" y1="255" x2="315" y2="315"/>
      <line x1="315" y1="255" x2="255" y2="315"/>
    </g>
    <!-- O -->
    <circle cx="175" cy="175" r="35" stroke="#f43f5e" stroke-width="14" fill="none"/>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#38bdf8" text-anchor="middle" letter-spacing="4">TIC TAC TOE 2P</text>
</svg>`,

  'minesweeper.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#0f172a" rx="48"/>
  <!-- Grid -->
  <g transform="translate(130, 90)">
    <rect x="0" y="0" width="100" height="100" rx="12" fill="#1e293b"/>
    <text x="50" y="68" font-family="sans-serif" font-size="50" font-weight="900" fill="#38bdf8" text-anchor="middle">1</text>
    <rect x="120" y="0" width="100" height="100" rx="12" fill="#1e293b"/>
    <text x="170" y="68" font-family="sans-serif" font-size="50" font-weight="900" fill="#10b981" text-anchor="middle">2</text>
    <rect x="240" y="0" width="100" height="100" rx="12" fill="#1e293b"/>
    <!-- Flag -->
    <polygon points="280,30 310,45 280,60" fill="#ef4444"/>
    <line x1="280" y1="30" x2="280" y2="80" stroke="#f8fafc" stroke-width="6"/>

    <rect x="0" y="120" width="100" height="100" rx="12" fill="#1e293b"/>
    <text x="50" y="188" font-family="sans-serif" font-size="50" font-weight="900" fill="#f43f5e" text-anchor="middle">3</text>
    <rect x="120" y="120" width="100" height="100" rx="12" fill="#ef4444" opacity="0.2"/>
    <!-- Mine -->
    <circle cx="170" cy="170" r="28" fill="#ef4444"/>
    <line x1="170" y1="130" x2="170" y2="210" stroke="#ef4444" stroke-width="8"/>
    <line x1="130" y1="170" x2="210" y2="170" stroke="#ef4444" stroke-width="8"/>
    <rect x="240" y="120" width="100" height="100" rx="12" fill="#334155"/>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#ef4444" text-anchor="middle" letter-spacing="4">MINESWEEPER</text>
</svg>`,

  'racing.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#090d16" rx="48"/>
  <!-- Road -->
  <rect x="160" y="40" width="280" height="420" fill="#1e293b" rx="16"/>
  <line x1="300" y1="50" x2="300" y2="450" stroke="#e2e8f0" stroke-width="10" stroke-dasharray="24,24"/>
  <!-- Player Car (Red) -->
  <g transform="translate(260, 240)">
    <rect x="15" y="10" width="50" height="90" rx="16" fill="#ef4444"/>
    <rect x="22" y="30" width="36" height="25" rx="6" fill="#090d16"/>
    <rect x="5" y="20" width="10" height="20" rx="4" fill="#0f172a"/>
    <rect x="65" y="20" width="10" height="20" rx="4" fill="#0f172a"/>
    <rect x="5" y="65" width="10" height="20" rx="4" fill="#0f172a"/>
    <rect x="65" y="65" width="10" height="20" rx="4" fill="#0f172a"/>
  </g>
  <!-- Other Car (Blue) -->
  <g transform="translate(330, 80)">
    <rect x="15" y="10" width="50" height="80" rx="16" fill="#0284c7"/>
    <rect x="22" y="45" width="36" height="20" rx="6" fill="#090d16"/>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#ef4444" text-anchor="middle" letter-spacing="4">CYBER RACER</text>
</svg>`,

  'memory.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#1e1b4b" rx="48"/>
  <g transform="translate(130, 100)">
    <!-- Card 1 -->
    <rect x="0" y="0" width="150" height="150" rx="20" fill="#4338ca"/>
    <text x="75" y="95" font-size="64" text-anchor="middle">💎</text>
    <!-- Card 2 -->
    <rect x="180" y="0" width="150" height="150" rx="20" fill="#4338ca"/>
    <text x="255" y="95" font-size="64" text-anchor="middle">💎</text>
    <!-- Card 3 -->
    <rect x="0" y="180" width="150" height="150" rx="20" fill="#312e81"/>
    <text x="75" y="275" font-size="60" text-anchor="middle">❓</text>
    <!-- Card 4 -->
    <rect x="180" y="180" width="150" height="150" rx="20" fill="#312e81"/>
    <text x="255" y="275" font-size="60" text-anchor="middle">❓</text>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#a5b4fc" text-anchor="middle" letter-spacing="4">MEMORY MATCH</text>
</svg>`,

  'sudoku.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#0f172a" rx="48"/>
  <g transform="translate(140, 90)">
    <rect width="320" height="320" rx="16" fill="#1e293b" stroke="#38bdf8" stroke-width="4"/>
    <line x1="106" y1="0" x2="106" y2="320" stroke="#38bdf8" stroke-width="3"/>
    <line x1="213" y1="0" x2="213" y2="320" stroke="#38bdf8" stroke-width="3"/>
    <line x1="0" y1="106" x2="320" y2="106" stroke="#38bdf8" stroke-width="3"/>
    <line x1="0" y1="213" x2="320" y2="213" stroke="#38bdf8" stroke-width="3"/>
    <text x="53" y="72" font-family="sans-serif" font-size="48" font-weight="bold" fill="#f8fafc" text-anchor="middle">5</text>
    <text x="160" y="72" font-family="sans-serif" font-size="48" font-weight="bold" fill="#38bdf8" text-anchor="middle">3</text>
    <text x="267" y="178" font-family="sans-serif" font-size="48" font-weight="bold" fill="#f8fafc" text-anchor="middle">7</text>
    <text x="53" y="285" font-family="sans-serif" font-size="48" font-weight="bold" fill="#f8fafc" text-anchor="middle">6</text>
    <text x="160" y="285" font-family="sans-serif" font-size="48" font-weight="bold" fill="#38bdf8" text-anchor="middle">9</text>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#38bdf8" text-anchor="middle" letter-spacing="4">SUDOKU ZEN</text>
</svg>`,

  'connect4.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#090d16" rx="48"/>
  <rect x="100" y="100" width="400" height="320" rx="24" fill="#2563eb"/>
  <g transform="translate(130, 130)">
    <circle cx="40" cy="40" r="30" fill="#ef4444"/>
    <circle cx="120" cy="40" r="30" fill="#eab308"/>
    <circle cx="200" cy="40" r="30" fill="#1e293b"/>
    <circle cx="280" cy="40" r="30" fill="#1e293b"/>

    <circle cx="40" cy="120" r="30" fill="#eab308"/>
    <circle cx="120" cy="120" r="30" fill="#ef4444"/>
    <circle cx="200" cy="120" r="30" fill="#ef4444"/>
    <circle cx="280" cy="120" r="30" fill="#1e293b"/>

    <circle cx="40" cy="200" r="30" fill="#ef4444"/>
    <circle cx="120" cy="200" r="30" fill="#eab308"/>
    <circle cx="200" cy="200" r="30" fill="#ef4444"/>
    <circle cx="280" cy="200" r="30" fill="#eab308"/>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#60a5fa" text-anchor="middle" letter-spacing="4">CONNECT FOUR 2P</text>
</svg>`,

  'asteroids.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#050510" rx="48"/>
  <!-- Vector Ship -->
  <g transform="translate(300, 270) rotate(-45)">
    <polygon points="0,-40 25,30 0,18 -25,30" fill="none" stroke="#38bdf8" stroke-width="6"/>
  </g>
  <!-- Rocks -->
  <polygon points="120,120 170,90 210,130 190,190 140,210 90,170" fill="none" stroke="#94a3b8" stroke-width="6"/>
  <polygon points="420,280 470,250 510,290 480,350 430,340 400,310" fill="none" stroke="#94a3b8" stroke-width="6"/>
  <polygon points="200,370 240,350 260,390 230,420 190,410" fill="none" stroke="#94a3b8" stroke-width="5"/>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#38bdf8" text-anchor="middle" letter-spacing="4">ASTEROIDS BLASТ</text>
</svg>`,

  'speedtyper.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#090d16" rx="48"/>
  <g transform="translate(100, 120)">
    <!-- Terminal window -->
    <rect width="400" height="280" rx="20" fill="#0f172a" stroke="#10b981" stroke-width="4"/>
    <circle cx="30" cy="30" r="8" fill="#ef4444"/>
    <circle cx="55" cy="30" r="8" fill="#eab308"/>
    <circle cx="80" cy="30" r="8" fill="#10b981"/>
    <text x="30" y="110" font-family="monospace" font-size="32" font-weight="bold" fill="#10b981">&gt; FAST_TYPE</text>
    <text x="30" y="170" font-family="monospace" font-size="28" font-weight="bold" fill="#f8fafc">WPM: 112</text>
    <text x="30" y="230" font-family="monospace" font-size="28" font-weight="bold" fill="#38bdf8">ACCURACY: 99%</text>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#10b981" text-anchor="middle" letter-spacing="4">SPEED TYPER</text>
</svg>`,

  'flappy.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#022c22" rx="48"/>
  <rect x="340" y="40" width="90" height="180" rx="10" fill="#10b981"/>
  <rect x="340" y="320" width="90" height="180" rx="10" fill="#10b981"/>
  <!-- Neon Bird -->
  <g transform="translate(180, 240)">
    <ellipse cx="40" cy="30" rx="35" ry="25" fill="#facc15"/>
    <circle cx="60" cy="20" r="10" fill="#ffffff"/>
    <circle cx="64" cy="20" r="5" fill="#0f172a"/>
    <polygon points="68,28 95,35 68,45" fill="#f97316"/>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#facc15" text-anchor="middle" letter-spacing="4">FLAPPY NEON</text>
</svg>`
};

for (const [name, content] of Object.entries(thumbnails)) {
  fs.writeFileSync(path.join(dir, name), content.trim());
}

console.log('Successfully generated ' + Object.keys(thumbnails).length + ' thumbnails!');
