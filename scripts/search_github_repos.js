const https = require('https');

async function search(q) {
  return new Promise((resolve) => {
    https.get(`https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars`, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    }, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        try {
          const json = JSON.parse(d);
          resolve(json.items || []);
        } catch (e) {
          resolve([]);
        }
      });
    }).on('error', () => resolve([]));
  });
}

async function run() {
  const queries = ['moto-x3m in:name', 'temple-run in:name', 'tomb-of-the-mask in:name', 'stickman-hook in:name'];
  for (let q of queries) {
    const items = await search(q);
    console.log(`=== Query: ${q} ===`);
    items.slice(0, 5).forEach(it => {
      console.log(`${it.full_name} -> https://${it.owner.login}.github.io/${it.name}/`);
    });
  }
}

run();
