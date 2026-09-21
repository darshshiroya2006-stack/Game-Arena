const https = require('https');

const candidateMirrors = [
  'https://nailington.github.io/3kh0-assets/',
  'https://3kh0-assets.pages.dev/',
  'https://sz-games.github.io/',
  'https://selenite.pages.dev/',
  'https://ducky443747.github.io/games/DriveMad/',
  'https://falloutscript.github.io/Retrobowl/',
  'https://goflogames.github.io/',
  'https://stickman-unblocked.github.io/',
  'https://tomb-of-the-mask-online.github.io/',
  'https://raw.githack.com/3kh0/3kh0-Assets/main/',
  'https://raw.githack.com/Nailington/3kh0-assets/main/'
];

async function check(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      resolve({ url, status: res.statusCode, xFrame: res.headers['x-frame-options'] || 'none' });
    }).on('error', (e) => resolve({ url, status: 'ERR: ' + e.message }));
  });
}

async function run() {
  for (let u of candidateMirrors) {
    let r = await check(u);
    console.log(`[${r.status}] (xFrame: ${r.xFrame}) -> ${r.url}`);
  }
}

run();
