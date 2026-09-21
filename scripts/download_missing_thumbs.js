const https = require('https');
const fs = require('fs');
const path = require('path');

const thumbs = [
  { slug: 'crossy-road', file: 'crossy-road.png' },
  { slug: 'fruit-ninja', file: 'fruit-ninja.png' },
  { slug: 'tag', file: 'tag.png' },
  { slug: 'eggy-car', file: 'eggy-car.png' },
  { slug: 'vex-7', file: 'shadow-ninja.png' }
];

async function fetchPage(slug) {
  return new Promise((resolve) => {
    https.get(`https://poki.com/en/g/${slug}`, {
      headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)' }
    }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        const imgMatch = data.match(/https:\/\/img\.poki-cdn\.com\/[^\s"'<>]+\.(?:png|jpg|jpeg|jfif|webp)/i);
        resolve(imgMatch ? imgMatch[0] : null);
      });
    }).on('error', () => resolve(null));
  });
}

async function downloadFile(url, dest) {
  return new Promise((resolve, reject) => {
    let highResUrl = url.replace(/width=\d+/, 'width=400').replace(/height=\d+/, 'height=400');
    const file = fs.createWriteStream(dest);
    https.get(highResUrl, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        https.get(res.headers.location, (res2) => {
          res2.pipe(file);
          file.on('finish', () => file.close(resolve));
        }).on('error', reject);
      } else {
        response = res;
        res.pipe(file);
        file.on('finish', () => file.close(resolve));
      }
    }).on('error', err => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
}

async function run() {
  const destDir = path.join(__dirname, '../public/thumbnails');
  for (let t of thumbs) {
    let img = await fetchPage(t.slug);
    if (img) {
      await downloadFile(img, path.join(destDir, t.file));
      console.log(`[OK] Downloaded: ${t.slug} -> ${t.file}`);
    } else {
      console.log(`[NO IMG] ${t.slug}`);
    }
  }
}

run();
