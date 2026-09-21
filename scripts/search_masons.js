const https = require('https');

https.get('https://masonsarcade.github.io/', { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    console.log('Masons length:', d.length);
    const links = d.match(/href="([^"]+)"/g) || [];
    console.log('Links found:', links.length);
    links.slice(0, 50).forEach(l => console.log(l));
  });
}).on('error', e => console.error(e.message));
