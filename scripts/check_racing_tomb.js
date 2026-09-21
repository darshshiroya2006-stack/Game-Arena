const https = require('https');

const candidates = [
  'https://digithub1.github.io/duckdb2-highway-racer-pro/',
  'https://digithub1.github.io/burnout-extreme-drift-2/',
  'https://digithub1.github.io/car-drift-racers-2/',
  'https://digithub1.github.io/3d-car-simulator/',
  'https://tomb-of-the-mask-online.github.io/',
  'https://digithub1.github.io/offline-fruit-ninja/',
  'https://digithub1.github.io/aqua-thrills/',
  'https://digithub1.github.io/aquapark-io/',
  'https://digithub1.github.io/blobby-clicker/'
];

async function check(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        resolve({
          url,
          status: res.statusCode,
          title: (d.match(/<title>([^<]+)<\/title>/i) || [])[1]
        });
      });
    }).on('error', () => resolve({ url, status: 'ERR' }));
  });
}

async function run() {
  for (let u of candidates) {
    let r = await check(u);
    console.log(`[${r.status}] "${r.title}" -> ${r.url}`);
  }
}

run();
