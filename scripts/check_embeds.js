const https = require('https');
const http = require('http');

const urls = [
  { name: 'Hill Climb Racing', url: 'https://zipygames.github.io/g/hill-climb-racing/main.html' },
  { name: 'Subway Surfers', url: 'https://staticquasar931.github.io/Subway-Surfers/' },
  { name: 'Drive Mad (frivez)', url: 'https://frivez.github.io/drive-mad/' },
  { name: 'Drive Mad (dmitry)', url: 'https://dmitry-k-drive-mad.github.io/' },
  { name: 'Moto X3M (tbg95)', url: 'https://tbg95.github.io/moto-x3m/' },
  { name: 'Moto X3M (github.io)', url: 'https://moto-x3m.github.io/' },
  { name: 'Level Devil', url: 'https://level-devil.github.io/' },
  { name: 'Monkey Mart', url: 'https://monkey-mart.github.io/' },
  { name: 'Stickman Hook', url: 'https://stickman-hook.github.io/' },
  { name: 'Retro Bowl (tbg95)', url: 'https://tbg95.github.io/retro-bowl/' },
  { name: 'Tomb of the Mask', url: 'https://tomb-of-the-mask.github.io/' },
  { name: 'Temple Run 2 (tbg95)', url: 'https://tbg95.github.io/temple-run-2/' },
  { name: '2048', url: 'https://gabrielecirulli.github.io/2048/' },
  { name: 'Hextris', url: 'https://hextris.io/' },
  { name: 'Tower Game', url: 'https://iamkun.github.io/tower_game/' }
];

async function checkUrl(item) {
  return new Promise((resolve) => {
    const client = item.url.startsWith('https') ? https : http;
    const req = client.get(item.url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    }, (res) => {
      const xFrame = res.headers['x-frame-options'];
      const csp = res.headers['content-security-policy'];
      const frameAncestorsBlocked = csp && csp.includes('frame-ancestors');
      resolve({
        name: item.name,
        url: item.url,
        status: res.statusCode,
        iframeAllowed: !xFrame && !frameAncestorsBlocked,
        xFrame: xFrame || 'none'
      });
    });
    req.on('error', (e) => resolve({ name: item.name, url: item.url, status: 'ERROR', error: e.message }));
    req.setTimeout(5000, () => {
      req.destroy();
      resolve({ name: item.name, url: item.url, status: 'TIMEOUT' });
    });
  });
}

async function testAll() {
  for (const item of urls) {
    const res = await checkUrl(item);
    console.log(`[${res.status}] iframe:${res.iframeAllowed ? 'YES' : 'NO'} | ${res.name} -> ${res.url}`);
  }
}

testAll();
