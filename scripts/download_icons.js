const fs = require('fs');
const path = require('path');
const https = require('https');

const outDir = path.join(__dirname, '..', 'public', 'thumbnails');

function download(url, filename) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(outDir, filename);
    const file = fs.createWriteStream(filePath);
    https.get(url, (response) => {
      if (response.statusCode >= 300 && response.statusCode < 400 && response.headers.location) {
        // follow redirect
        return download(response.headers.location, filename).then(resolve).catch(reject);
      }
      if (response.statusCode !== 200) {
        return reject(new Error(`Status ${response.statusCode} for ${url}`));
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        const size = fs.statSync(filePath).size;
        console.log(`Downloaded ${filename} (${size} bytes)`);
        resolve(filePath);
      });
    }).on('error', (err) => {
      fs.unlink(filePath, () => {});
      reject(err);
    });
  });
}

// Official icons
const icons = [
  {
    name: '2048.png',
    url: 'https://raw.githubusercontent.com/gabrielecirulli/2048/master/meta/apple-touch-icon.png'
  },
  {
    name: 'hextris.png',
    url: 'https://raw.githubusercontent.com/Hextris/hextris/gh-pages/images/icons/apple-touch-icon-180x180.png'
  },
  {
    name: 'tower.png',
    url: 'https://raw.githubusercontent.com/iamkun/tower_game/master/assets/icon.png'
  },
  {
    name: 'clumsy-bird.png',
    url: 'https://raw.githubusercontent.com/ellisonleao/clumsy-bird/master/data/img/clumsy.png'
  }
];

async function run() {
  for (const item of icons) {
    try {
      await download(item.url, item.name);
    } catch (e) {
      console.error(`Failed to download ${item.name}:`, e.message);
    }
  }
}

run();
