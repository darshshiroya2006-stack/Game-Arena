const https = require('https');
const fs = require('fs');
const path = require('path');

const extraGames = [
  'my-perfect-hotel',
  'drive-mad',
  'ludo-king',
  'pool-club',
  'bubble-storm',
  'happy-glass',
  'tomb-of-the-mask',
  'moto-x3m',
  'smash-karts',
  'bubble-shooter',
  'slither-io'
];

const pokiData = JSON.parse(fs.readFileSync('scripts/poki_games_list.json', 'utf8'));

async function fetchPage(slug) {
  return new Promise((resolve) => {
    https.get(`https://poki.com/en/g/${slug}`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        // find image
        const imgMatch = data.match(/https:\/\/img\.poki-cdn\.com\/[^\s"'<>]+\.(?:png|jpg|jpeg|jfif|webp)/i);
        resolve(imgMatch ? imgMatch[0] : null);
      });
    }).on('error', () => resolve(null));
  });
}

async function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    let highResUrl = url.replace(/width=\d+/, 'width=400').replace(/height=\d+/, 'height=400');
    const file = fs.createWriteStream(dest);
    https.get(highResUrl, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        https.get(res.headers.location, (res2) => {
          res2.pipe(file);
          file.on('finish', () => file.close(resolve));
        }).on('error', reject);
      } else {
        res.pipe(file);
        file.on('finish', () => file.close(resolve));
      }
    }).on('error', err => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function run() {
  const destDir = path.join(__dirname, '../public/thumbnails');
  for (const slug of extraGames) {
    // Check if in poki_games_list.json first
    const item = pokiData.gameLinks.find(g => g.slug === slug);
    let imgUrl = item ? item.img : null;
    if (!imgUrl) {
      imgUrl = await fetchPage(slug);
    }
    if (imgUrl) {
      const ext = path.extname(imgUrl.split('?')[0]) || '.png';
      const outName = `${slug}${ext}`;
      try {
        await downloadFile(imgUrl, path.join(destDir, outName));
        console.log(`[OK] ${slug} -> ${outName}`);
      } catch (e) {
        console.error(`[FAIL] ${slug}:`, e.message);
      }
    } else {
      console.log(`[NO IMG] ${slug}`);
    }
  }
}

run();
