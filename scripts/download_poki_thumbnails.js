const fs = require('fs');
const https = require('https');
const path = require('path');

const pokiData = JSON.parse(fs.readFileSync('scripts/poki_games_list.json', 'utf8'));

// Games from the user's screenshot
const targetGames = [
  { id: 'subway-surfers', slug: 'subway-surfers', name: 'Subway Surfers' },
  { id: 'hill-climb-racing', slug: 'hill-climb-racing-lite', name: 'Hill Climb Racing' },
  { id: 'count-masters', slug: 'count-control-legends', name: 'Count Masters' },
  { id: 'mr-racer', slug: 'mr-racer-car-racing', name: 'MR RACER' },
  { id: 'perfect-landing', slug: 'perfect-landing-plane-pilot', name: 'Plane Pilot' },
  { id: 'neon-wave', slug: 'neon-challenge-legends', name: 'Neon Wave' },
  { id: 'kawaii-fruits', slug: 'kawaii-fruits-3d', name: 'Suika Watermelon' },
  { id: 'fear-response', slug: 'fear-response', name: 'Fear Response' },
  { id: 'who-is', slug: 'who-is', name: 'Who Is?' },
  { id: 'deadrise', slug: 'deadrise-io', name: 'Dead Rise Zombie' },
  { id: 'scary-teacher-3d', slug: 'scary-teacher-3d', name: 'Scary Teacher 3D' },
  { id: 'temple-run-2', slug: 'temple-run-2', name: 'Temple Run 2' },
  { id: 'karate-fighter', slug: 'karate-fighter', name: 'Karate Fighter' },
  { id: 'kick-the-buddy', slug: 'kick-the-buddy', name: 'Kick The Buddy' },
  { id: 'tuning-car-racing', slug: 'tuning-car-racing', name: 'Tuning Car Racing' },
  { id: 'level-devil', slug: 'level-devil', name: 'Level Devil' },
  { id: 'stickman-hook', slug: 'stickman-hook', name: 'Stickman Hook' },
  { id: 'monkey-mart', slug: 'monkey-mart', name: 'Monkey Mart' },
  { id: 'drift-boss', slug: 'drift-boss', name: 'Drift Boss' },
  { id: 'retro-bowl', slug: 'retro-bowl', name: 'Retro Bowl' },
  { id: 'master-chess', slug: 'master-chess', name: 'Master Chess' },
  { id: 'brain-test-tricky-puzzles', slug: 'brain-test-tricky-puzzles', name: 'Brain Test' }
];

async function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    // Request higher resolution (width=400, height=400)
    let highResUrl = url.replace(/width=\d+/, 'width=400').replace(/height=\d+/, 'height=400');
    
    const file = fs.createWriteStream(dest);
    https.get(highResUrl, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        https.get(response.headers.location, (res2) => {
          res2.pipe(file);
          file.on('finish', () => { file.close(resolve); });
        }).on('error', reject);
      } else {
        response.pipe(file);
        file.on('finish', () => { file.close(resolve); });
      }
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function main() {
  const destDir = path.join(__dirname, '../public/thumbnails');
  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });

  for (const target of targetGames) {
    // Find best match in pokiData.gameLinks
    const match = pokiData.gameLinks.find(g => g.slug === target.slug || g.slug.includes(target.slug));
    if (match) {
      const ext = path.extname(match.img.split('?')[0]) || '.png';
      const outFilename = `${target.id}${ext}`;
      const outPath = path.join(destDir, outFilename);
      try {
        await downloadFile(match.img, outPath);
        console.log(`[OK] Downloaded: ${target.name} -> ${outFilename}`);
      } catch (err) {
        console.error(`[FAIL] ${target.name}:`, err.message);
      }
    } else {
      console.log(`[NOT FOUND] ${target.name} (${target.slug})`);
    }
  }
}

main();
