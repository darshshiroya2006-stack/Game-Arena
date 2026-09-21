const https = require('https');

const candidates = [
  'https://silvereengames.github.io/moto-x3m/',
  'https://broplsss.github.io/Moto-X3M-Winter/',
  'https://ubg98.github.io/StickmanHook/',
  'https://stickmanhook.github.io/StickmanHook.github.io/',
  'https://safe731.github.io/MonkeyMart/',
  'https://safe731.github.io/Bubble-Shooter-Arcade-2/'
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
  for (let c of candidates) {
    let r = await check(c);
    console.log(`[${r.status}] len:${r.len} | "${r.title}" -> ${r.url}`);
  }
}

run();
