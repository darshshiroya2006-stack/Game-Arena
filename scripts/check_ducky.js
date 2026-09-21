const https = require('https');

https.get('https://ducky443747.github.io/games/', { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    console.log('ducky443747 length:', d.length);
    const links = d.match(/href="([^"]+)"/g) || [];
    console.log('Links in ducky443747/games/:', links);
  });
}).on('error', e => console.error(e.message));
