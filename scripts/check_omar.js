const https = require('https');

https.get('https://omar-wacky-unblocked-games.github.io/', { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    console.log('omar length:', d.length);
    const links = d.match(/href="([^"]+)"/g) || [];
    console.log('Links found in omar:', links.length);
    links.slice(0, 50).forEach(l => console.log(l));
  });
}).on('error', e => console.error(e.message));
