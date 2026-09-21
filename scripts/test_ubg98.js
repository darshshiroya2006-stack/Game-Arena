const https = require('https');

const list = [
  'https://ubg98.github.io/DriveMad/',
  'https://ubg98.github.io/DriftBoss/',
  'https://ubg98.github.io/GeometryDash/',
  'https://ubg98.github.io/8BallPool/',
  'https://ubg98.github.io/8BallBilliardsClassic/',
  'https://ubg98.github.io/MonkeyMart/',
  'https://ubg98.github.io/StickmanHook/',
  'https://ubg98.github.io/RetroBowl/',
  'https://ubg98.github.io/Vex7/',
  'https://ubg98.github.io/CrossyRoad/',
  'https://ubg98.github.io/FruitNinja/',
  'https://ubg98.github.io/Tag/',
  'https://ubg98.github.io/CrazyCars/',
  'https://ubg98.github.io/BasketRandom/',
  'https://ubg98.github.io/SoccerRandom/',
  'https://ubg98.github.io/PenaltyShooters3/'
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
          len: d.length,
          title: (d.match(/<title>([^<]+)<\/title>/i) || [])[1]
        });
      });
    }).on('error', () => resolve({ url, status: 'ERR' }));
  });
}

async function run() {
  for (let u of list) {
    let r = await check(u);
    console.log(`[${r.status}] len:${r.len} | "${r.title}" -> ${r.url}`);
  }
}

run();
