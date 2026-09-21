const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, '..', 'public', 'thumbnails');
if (!fs.existsSync(dir)) {
  fs.mkdirSync(dir, { recursive: true });
}

const pokiIcons = {
  'count-masters.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#e0f2fe"/>
      <stop offset="100%" stop-color="#bae6fd"/>
    </linearGradient>
    <filter id="drop" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="8" stdDeviation="10" flood-color="#000" flood-opacity="0.25"/>
    </filter>
  </defs>
  <rect width="600" height="600" fill="url(#bg)" rx="48"/>
  
  <!-- Math Gates -->
  <!-- Left Gate: +6 (Green) -->
  <g filter="url(#drop)">
    <rect x="50" y="80" width="220" height="150" rx="20" fill="#22c55e"/>
    <text x="160" y="185" font-family="system-ui, sans-serif" font-size="76" font-weight="900" fill="#ffffff" text-anchor="middle">+6</text>
  </g>
  <!-- Right Gate: -7 (Red) -->
  <g filter="url(#drop)">
    <rect x="330" y="80" width="220" height="150" rx="20" fill="#ef4444"/>
    <text x="440" y="185" font-family="system-ui, sans-serif" font-size="76" font-weight="900" fill="#ffffff" text-anchor="middle">-7</text>
  </g>

  <!-- Blue Stickman Character -->
  <g transform="translate(300, 360)" filter="url(#drop)">
    <!-- Head -->
    <circle cx="0" cy="-60" r="45" fill="#3b82f6"/>
    <!-- Body -->
    <rect x="-18" y="-15" width="36" height="90" rx="18" fill="#3b82f6"/>
    <!-- Left Arm Raised (Puzzled) -->
    <path d="M -18 0 Q -70 -20 -60 -70" stroke="#3b82f6" stroke-width="26" stroke-linecap="round" fill="none"/>
    <!-- Right Arm Raised (Puzzled) -->
    <path d="M 18 0 Q 70 -20 60 -70" stroke="#3b82f6" stroke-width="26" stroke-linecap="round" fill="none"/>
    <!-- Legs -->
    <line x1="-10" y1="75" x2="-25" y2="150" stroke="#3b82f6" stroke-width="26" stroke-linecap="round"/>
    <line x1="10" y1="75" x2="25" y2="150" stroke="#3b82f6" stroke-width="26" stroke-linecap="round"/>
    <!-- Question Mark -->
    <text x="60" y="-40" font-family="system-ui, sans-serif" font-size="64" font-weight="900" fill="#ffffff">?</text>
  </g>
</svg>`,

  'mr-racer.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="50%" stop-color="#1e293b"/>
      <stop offset="100%" stop-color="#ca8a04"/>
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="10" stdDeviation="15" flood-color="#eab308" flood-opacity="0.4"/>
    </filter>
  </defs>
  <rect width="600" height="600" fill="url(#bg)" rx="48"/>
  
  <!-- Yellow Supercar Front View -->
  <g transform="translate(300, 290)" filter="url(#glow)">
    <!-- Car Hood & Body -->
    <path d="M -180,60 L -140,-40 L -70,-80 L 70,-80 L 140,-40 L 180,60 L 160,90 L -160,90 Z" fill="#eab308"/>
    <!-- Windshield -->
    <polygon points="-60,-75 60,-75 110,-40 -110,-40" fill="#0f172a"/>
    <!-- Headlights -->
    <polygon points="-140,20 -100,20 -80,35 -145,35" fill="#f8fafc"/>
    <polygon points="140,20 100,20 80,35 145,35" fill="#f8fafc"/>
    <!-- Front Grill -->
    <polygon points="-80,50 80,50 60,85 -60,85" fill="#090d16"/>
    <!-- Wheels -->
    <rect x="-195" y="30" width="25" height="70" rx="10" fill="#0f172a"/>
    <rect x="170" y="30" width="25" height="70" rx="10" fill="#0f172a"/>
  </g>
  <rect x="120" y="490" width="360" height="60" rx="14" fill="#090d16"/>
  <text x="300" y="534" font-family="system-ui, sans-serif" font-size="30" font-weight="900" fill="#eab308" text-anchor="middle" letter-spacing="3">MR RACER</text>
</svg>`,

  'temple-run.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#14532d"/>
      <stop offset="100%" stop-color="#052e16"/>
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fde047"/>
      <stop offset="50%" stop-color="#eab308"/>
      <stop offset="100%" stop-color="#a16207"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bg)" rx="48"/>
  <!-- Golden Idol Mask -->
  <g transform="translate(300, 280)">
    <!-- Outer Mask Shape -->
    <rect x="-130" y="-160" width="260" height="320" rx="40" fill="url(#gold)"/>
    <!-- Headpiece carvings -->
    <rect x="-100" y="-190" width="200" height="40" rx="12" fill="#ca8a04"/>
    <circle cx="0" cy="-170" r="16" fill="#ef4444"/>
    <!-- Eyes -->
    <ellipse cx="-55" cy="-60" rx="32" ry="24" fill="#0f172a"/>
    <ellipse cx="55" cy="-60" rx="32" ry="24" fill="#0f172a"/>
    <circle cx="-55" cy="-60" r="14" fill="#ef4444"/>
    <circle cx="55" cy="-60" r="14" fill="#ef4444"/>
    <!-- Snout & Mouth -->
    <polygon points="0,-10 -30,40 30,40" fill="#854d0e"/>
    <rect x="-70" y="70" width="140" height="50" rx="14" fill="#0f172a"/>
    <!-- Teeth -->
    <rect x="-50" y="70" width="20" height="20" fill="#f8fafc"/>
    <rect x="-10" y="70" width="20" height="20" fill="#f8fafc"/>
    <rect x="30" y="70" width="20" height="20" fill="#f8fafc"/>
    <rect x="-30" y="100" width="20" height="20" fill="#f8fafc"/>
    <rect x="10" y="100" width="20" height="20" fill="#f8fafc"/>
  </g>
  <text x="300" y="550" font-family="system-ui, sans-serif" font-size="34" font-weight="900" fill="#fde047" text-anchor="middle" letter-spacing="4">TEMPLE RUN 2</text>
</svg>`,

  'kick-buddy.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <defs>
    <radialGradient id="bg" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#84cc16"/>
      <stop offset="100%" stop-color="#15803d"/>
    </radialGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bg)" rx="48"/>
  <!-- Buddy Ragdoll -->
  <g transform="translate(300, 310)">
    <!-- Body -->
    <ellipse cx="0" cy="80" rx="90" ry="120" fill="#d97706"/>
    <!-- Head -->
    <circle cx="0" cy="-80" r="100" fill="#f59e0b"/>
    <!-- Stitched Eyes -->
    <!-- Left Eye Button -->
    <circle cx="-40" cy="-90" r="24" fill="#1e293b"/>
    <circle cx="-40" cy="-90" r="18" fill="#475569"/>
    <!-- Right Eye Button -->
    <circle cx="40" cy="-90" r="24" fill="#1e293b"/>
    <circle cx="40" cy="-90" r="18" fill="#475569"/>
    <!-- Open Stitched Mouth -->
    <ellipse cx="0" cy="-30" rx="45" ry="32" fill="#78350f"/>
    <!-- Needle/Syringe -->
    <line x1="90" y1="-140" x2="40" y2="-70" stroke="#e2e8f0" stroke-width="12" stroke-linecap="round"/>
    <rect x="75" y="-160" width="25" height="40" rx="6" fill="#3b82f6" transform="rotate(35 85 -140)"/>
  </g>
  <text x="300" y="550" font-family="system-ui, sans-serif" font-size="34" font-weight="900" fill="#ffffff" text-anchor="middle" letter-spacing="3">KICK THE BUDDY</text>
</svg>`,

  'tomb-mask.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#eab308" rx="48"/>
  <rect x="60" y="60" width="480" height="480" fill="#090d16" rx="36"/>
  <!-- Yellow Pixel Mask Character -->
  <g fill="#eab308" transform="translate(190, 160) scale(1.4)">
    <rect x="30" y="0" width="90" height="150" rx="10"/>
    <!-- Big Eye Holes -->
    <rect x="40" y="30" width="30" height="50" rx="6" fill="#090d16"/>
    <rect x="80" y="30" width="30" height="50" rx="6" fill="#090d16"/>
    <rect x="50" y="45" width="12" height="20" rx="4" fill="#eab308"/>
    <rect x="88" y="45" width="12" height="20" rx="4" fill="#eab308"/>
    <!-- Mouth -->
    <rect x="55" y="105" width="40" height="15" rx="4" fill="#090d16"/>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="30" font-weight="900" fill="#eab308" text-anchor="middle" letter-spacing="3">TOMB OF THE MASK</text>
</svg>`,

  'slither.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#090d16" rx="48"/>
  <!-- Blue Glow Worm -->
  <g transform="translate(260, 310)">
    <circle cx="-130" cy="80" r="30" fill="#0284c7"/>
    <circle cx="-90" cy="50" r="34" fill="#0284c7"/>
    <circle cx="-50" cy="15" r="38" fill="#0284c7"/>
    <circle cx="-5" cy="-20" r="42" fill="#0369a1"/>
    <circle cx="45" cy="-55" r="48" fill="#0ea5e9"/>
    <!-- Head -->
    <circle cx="100" cy="-90" r="54" fill="#38bdf8"/>
    <!-- Big Eyes -->
    <circle cx="110" cy="-115" r="18" fill="#ffffff"/>
    <circle cx="115" cy="-118" r="9" fill="#090d16"/>
    <circle cx="130" cy="-85" r="18" fill="#ffffff"/>
    <circle cx="135" cy="-88" r="9" fill="#090d16"/>
  </g>
  <!-- Pink Glazed Donut -->
  <g transform="translate(420, 160)">
    <circle cx="0" cy="0" r="46" fill="#f43f5e"/>
    <circle cx="0" cy="0" r="18" fill="#090d16"/>
    <circle cx="-18" cy="-18" r="4" fill="#fde047"/>
    <circle cx="18" cy="-15" r="4" fill="#38bdf8"/>
    <circle cx="15" cy="18" r="4" fill="#a855f7"/>
    <circle cx="-18" cy="15" r="4" fill="#22c55e"/>
  </g>
  <text x="300" y="540" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#38bdf8" text-anchor="middle" letter-spacing="4">SLITHER.IO</text>
</svg>`,

  'ludo-king.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#090d16" rx="48"/>
  <rect x="70" y="70" width="460" height="460" rx="28" fill="#f8fafc"/>
  <!-- 4 Color Quadrants -->
  <rect x="80" y="80" width="190" height="190" rx="16" fill="#ef4444"/>
  <rect x="330" y="80" width="190" height="190" rx="16" fill="#22c55e"/>
  <rect x="80" y="330" width="190" height="190" rx="16" fill="#3b82f6"/>
  <rect x="330" y="330" width="190" height="190" rx="16" fill="#eab308"/>
  <!-- Center Dice / Star -->
  <rect x="250" y="250" width="100" height="100" rx="16" fill="#090d16"/>
  <circle cx="300" cy="300" r="22" fill="#f8fafc"/>
  <text x="300" y="565" font-family="system-ui, sans-serif" font-size="34" font-weight="900" fill="#f8fafc" text-anchor="middle" letter-spacing="4">LUDO KING</text>
</svg>`,

  'brain-test.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#f8fafc" rx="48"/>
  <!-- Doodle Brain -->
  <g transform="translate(300, 260) scale(1.5)" stroke="#090d16" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <!-- Left lobe -->
    <path d="M 0,-70 C -40,-80 -80,-40 -70,0 C -90,20 -80,60 -50,70 C -30,80 -10,75 0,60" fill="#fbcfe8"/>
    <!-- Right lobe -->
    <path d="M 0,-70 C 40,-80 80,-40 70,0 C 90,20 80,60 50,70 C 30,80 10,75 0,60" fill="#c7d2fe"/>
    <line x1="0" y1="-70" x2="0" y2="60"/>
    <!-- Brain wrinkles -->
    <path d="M -40,-30 C -20,-40 -30,10 -50,10"/>
    <path d="M 40,-30 C 20,-40 30,10 50,10"/>
  </g>
  <text x="300" y="520" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#090d16" text-anchor="middle" letter-spacing="3">BRAIN TEST</text>
</svg>`,

  'hotel.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="100%" stop-color="#0369a1"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bg)" rx="48"/>
  <!-- Bellboy Character -->
  <g transform="translate(300, 270)">
    <!-- Body Blue Suit -->
    <rect x="-40" y="20" width="80" height="110" rx="20" fill="#0f172a"/>
    <!-- Head -->
    <circle cx="0" cy="-40" r="50" fill="#fed7aa"/>
    <!-- Bellboy Pillbox Hat -->
    <rect x="-35" y="-95" width="70" height="30" rx="8" fill="#ef4444"/>
    <rect x="-35" y="-70" width="70" height="6" fill="#facc15"/>
    <!-- Golden Service Bell -->
    <ellipse cx="110" cy="60" rx="45" ry="12" fill="#a16207"/>
    <path d="M 75,60 C 75,10 145,10 145,60 Z" fill="#eab308"/>
    <circle cx="110" cy="10" r="8" fill="#fde047"/>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="32" font-weight="900" fill="#f8fafc" text-anchor="middle" letter-spacing="3">MY PERFECT HOTEL</text>
</svg>`,

  'moto-x3m.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#f97316"/>
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#bg)" rx="48"/>
  <!-- Stunt Dirtbike in Air -->
  <g transform="translate(300, 260) rotate(-28)">
    <!-- Bike Frame -->
    <polygon points="-70,20 0,-20 60,-10 10,20" fill="#eab308"/>
    <line x1="-70" y1="20" x2="10" y2="20" stroke="#090d16" stroke-width="8"/>
    <!-- Big Wheels -->
    <circle cx="-80" cy="30" r="38" fill="#0f172a" stroke="#475569" stroke-width="6"/>
    <circle cx="70" cy="30" r="38" fill="#0f172a" stroke="#475569" stroke-width="6"/>
    <!-- Rider -->
    <circle cx="-10" cy="-55" r="18" fill="#fed7aa"/>
    <circle cx="-10" cy="-60" r="22" fill="#ef4444"/>
    <line x1="-10" y1="-35" x2="30" y2="-20" stroke="#ef4444" stroke-width="12" stroke-linecap="round"/>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="38" font-weight="900" fill="#090d16" text-anchor="middle" letter-spacing="4">MOTO X3M</text>
</svg>`,

  'pool-club.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#065f46" rx="48"/>
  <!-- 8 Ball Pool Balls -->
  <g transform="translate(300, 260)">
    <!-- 8 Ball -->
    <circle cx="0" cy="0" r="75" fill="#0f172a"/>
    <circle cx="0" cy="0" r="34" fill="#ffffff"/>
    <text x="0" y="14" font-family="sans-serif" font-size="44" font-weight="900" fill="#0f172a" text-anchor="middle">8</text>
    <!-- Cue Ball -->
    <circle cx="-130" cy="90" r="48" fill="#f8fafc"/>
    <!-- Solid Yellow Ball -->
    <circle cx="130" cy="-80" r="50" fill="#eab308"/>
    <!-- Striped Red Ball -->
    <circle cx="110" cy="80" r="46" fill="#ef4444"/>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="36" font-weight="900" fill="#34d399" text-anchor="middle" letter-spacing="4">POOL CLUB</text>
</svg>`,

  'bubble-shooter.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#090d16" rx="48"/>
  <!-- Colorful Bubbles -->
  <g transform="translate(140, 100)">
    <circle cx="60" cy="60" r="44" fill="#ef4444"/>
    <circle cx="160" cy="60" r="44" fill="#3b82f6"/>
    <circle cx="260" cy="60" r="44" fill="#22c55e"/>
    <circle cx="110" cy="140" r="44" fill="#eab308"/>
    <circle cx="210" cy="140" r="44" fill="#a855f7"/>
    <circle cx="160" cy="220" r="44" fill="#06b6d4"/>
  </g>
  <!-- Arrow Pointer -->
  <polygon points="300,340 330,440 300,420 270,440" fill="#38bdf8"/>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="34" font-weight="900" fill="#f8fafc" text-anchor="middle" letter-spacing="4">BUBBLE SHOOTER</text>
</svg>`,

  'geometry-dash.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#3b0764" rx="48"/>
  <!-- Neon Purple Spikes -->
  <polygon points="120,400 160,280 200,400" fill="#d946ef" stroke="#f472b6" stroke-width="6"/>
  <polygon points="210,400 250,280 290,400" fill="#d946ef" stroke="#f472b6" stroke-width="6"/>
  <polygon points="300,400 340,280 380,400" fill="#d946ef" stroke="#f472b6" stroke-width="6"/>
  <!-- Flying Wave/Rocket -->
  <g transform="translate(250, 190)">
    <polygon points="60,0 -30,-40 -10,0 -30,40" fill="#06b6d4" stroke="#67e8f9" stroke-width="6"/>
    <circle cx="10" cy="0" r="10" fill="#ffffff"/>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="34" font-weight="900" fill="#f472b6" text-anchor="middle" letter-spacing="4">GEOMETRY WAVE</text>
</svg>`,

  'watermelon.svg': `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  <rect width="600" height="600" fill="#fef08a" rx="48"/>
  <!-- Giant Smiling Watermelon -->
  <g transform="translate(300, 270)">
    <!-- Watermelon Rind -->
    <circle cx="0" cy="0" r="160" fill="#15803d"/>
    <circle cx="0" cy="0" r="140" fill="#86efac"/>
    <circle cx="0" cy="0" r="130" fill="#ef4444"/>
    <!-- Cute Eyes -->
    <circle cx="-45" cy="-20" r="16" fill="#090d16"/>
    <circle cx="-40" cy="-24" r="6" fill="#ffffff"/>
    <circle cx="45" cy="-20" r="16" fill="#090d16"/>
    <circle cx="50" cy="-24" r="6" fill="#ffffff"/>
    <!-- Blush -->
    <ellipse cx="-65" cy="15" rx="16" ry="10" fill="#f43f5e" opacity="0.6"/>
    <ellipse cx="65" cy="15" rx="16" ry="10" fill="#f43f5e" opacity="0.6"/>
    <!-- Smile -->
    <path d="M -30 20 Q 0 55 30 20" stroke="#090d16" stroke-width="8" stroke-linecap="round" fill="none"/>
  </g>
  <text x="300" y="530" font-family="system-ui, sans-serif" font-size="34" font-weight="900" fill="#15803d" text-anchor="middle" letter-spacing="3">WATERMELON DROP</text>
</svg>`
};

for (const [name, content] of Object.entries(pokiIcons)) {
  fs.writeFileSync(path.join(dir, name), content.trim());
}

console.log('Successfully generated ' + Object.keys(pokiIcons).length + ' Poki icons!');
