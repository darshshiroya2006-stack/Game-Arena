const https = require('https');

function fetch(url) {
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => resolve(d));
    }).on('error', () => resolve(''));
  });
}

async function run() {
  const home = await fetch('https://zipygames.github.io/');
  console.log('Zipy home length:', home.length);
  const links = home.match(/href="([^"]+)"/g) || [];
  console.log('Zipy links count:', links.length);
  console.log('All Zipy links:', links);
}

run();
