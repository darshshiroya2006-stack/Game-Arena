const https = require('https');

async function testUrl(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => resolve({ url, status: res.statusCode, len: d.length }));
    }).on('error', e => resolve({ url, status: 'ERR' }));
  });
}

async function run() {
  const urls = [
    'https://monkeymart3.github.io/',
    'https://safe731.github.io/MonkeyMart/',
    'https://safe731.github.io/MonkeyMart/index.html',
    'https://tomb-of-the-mask-online.github.io/',
    'https://tomb-of-the-mask-online.github.io/game.html',
    'https://stickman-unblocked.github.io/',
    'https://smashkarts.io/'
  ];

  for (let u of urls) {
    let r = await testUrl(u);
    console.log(`[${r.status}] len:${r.len} -> ${r.url}`);
  }
}

run();
