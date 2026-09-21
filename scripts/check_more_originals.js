const https = require('https');

const candidates = [
  { name: 'Moto X3M (topvaz)', url: 'https://topvaz.github.io/g/moto-x3m' },
  { name: 'Moto X3M (77pen)', url: 'https://77pen.github.io/moto-x3m/' },
  { name: 'Moto X3M (sz)', url: 'https://sz-games.github.io/games/moto-x3m/' },
  { name: 'Monkey Mart (goflo)', url: 'https://goflogames.github.io/monkey-mart/' },
  { name: 'Monkey Mart (topvaz)', url: 'https://topvaz.github.io/g/monkey-mart' },
  { name: 'Stickman Hook (stickman-unblocked)', url: 'https://stickman-unblocked.github.io/stickman-hook/' },
  { name: 'Stickman Hook (topvaz)', url: 'https://topvaz.github.io/g/stickman-hook' },
  { name: 'Temple Run 2 (topvaz)', url: 'https://topvaz.github.io/g/temple-run-2' },
  { name: 'Temple Run 2 (sz)', url: 'https://sz-games.github.io/games/temple-run-2/' },
  { name: 'Tomb of the Mask (sz)', url: 'https://sz-games.github.io/games/tomb-of-the-mask/' }
];

async function check(item) {
  return new Promise((resolve) => {
    https.get(item.url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        resolve({
          name: item.name,
          url: item.url,
          status: res.statusCode,
          len: d.length,
          xFrame: res.headers['x-frame-options'] || 'none'
        });
      });
    }).on('error', (e) => resolve({ name: item.name, url: item.url, status: 'ERR' }));
  });
}

async function run() {
  for (let c of candidates) {
    let r = await check(c);
    console.log(`[${r.status}] (len:${r.len}) ${r.name} -> ${r.url}`);
  }
}

run();
