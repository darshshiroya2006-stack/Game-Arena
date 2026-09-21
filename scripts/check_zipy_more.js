const https = require('https');

const candidates = [
  'moto-x3m',
  'temple-run',
  'temple-run-2',
  'tomb-of-the-mask',
  'monkey-mart',
  'stickman-hook',
  'crossy-road',
  'brain-test',
  'fruit-ninja',
  'flappy-bird',
  'doodle-jump',
  'geometry-dash',
  'cut-the-rope',
  'drift-boss',
  'smash-karts',
  'basket-random',
  'soccer-random',
  'getaway-shootout',
  'rooftop-snipers',
  'tunnel-rush'
];

async function check(slug) {
  return new Promise((resolve) => {
    https.get(`https://zipygames.github.io/g/${slug}/main.html`, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      resolve({ slug, status: res.statusCode });
    }).on('error', () => resolve({ slug, status: 'ERR' }));
  });
}

async function run() {
  for (let c of candidates) {
    let r = await check(c);
    if (r.status === 200) {
      console.log(`[FOUND 200] https://zipygames.github.io/g/${c}/main.html`);
    } else {
      // try page.html
      let r2 = await new Promise((res) => {
        https.get(`https://zipygames.github.io/g/${c}/page.html`, (resp) => res(resp.statusCode)).on('error', () => res('ERR'));
      });
      if (r2 === 200) console.log(`[FOUND 200 page] https://zipygames.github.io/g/${c}/page.html`);
    }
  }
}

run();
