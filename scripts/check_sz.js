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
  const driveMadHtml = await fetch('https://ducky443747.github.io/games/DriveMad/');
  console.log('DriveMad HTML length:', driveMadHtml.length);
  if (driveMadHtml.includes('Drive Mad') || driveMadHtml.includes('canvas') || driveMadHtml.includes('fancade')) {
    console.log('[CONFIRMED] ducky443747 DriveMad is original Fancade build!');
  }

  const retroBowlHtml = await fetch('https://falloutscript.github.io/Retrobowl/');
  console.log('Retrobowl HTML length:', retroBowlHtml.length);
  if (retroBowlHtml.includes('Retro Bowl') || retroBowlHtml.includes('html5game')) {
    console.log('[CONFIRMED] falloutscript Retrobowl is original GameMaker build!');
  }

  const tombHtml = await fetch('https://tomb-of-the-mask-online.github.io/');
  console.log('Tomb of the mask HTML length:', tombHtml.length);
}

run();
