const https = require('https');

const list = [
  'https://zipygames.github.io/g/level-devil/main.html',
  'https://zipygames.github.io/g/level-devil/page.html',
  'https://zipygames.github.io/g/level-devil/',
  'https://zipygames.github.io/g/slither-io/main.html',
  'https://zipygames.github.io/g/slither-io/page.html',
  'https://zipygames.github.io/g/slither-io/',
  'https://zipygames.github.io/g/stickman-fighter-epic-battle/main.html',
  'https://zipygames.github.io/g/stickman-fighter-epic-battle/page.html',
  'https://zipygames.github.io/g/eggy-car/main.html',
  'https://zipygames.github.io/g/eggy-car/page.html',
  'https://zipygames.github.io/g/subway-surfers-tokyo/main.html',
  'https://zipygames.github.io/g/subway-surfers-tokyo/page.html'
];

async function check(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      resolve({ url, status: res.statusCode, xFrame: res.headers['x-frame-options'] || 'none' });
    }).on('error', e => resolve({ url, status: 'ERR' }));
  });
}

async function run() {
  for (let u of list) {
    let r = await check(u);
    console.log(`[${r.status}] -> ${r.url}`);
  }
}

run();
