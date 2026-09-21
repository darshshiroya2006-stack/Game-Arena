const https = require('https');

https.get('https://jman1593.github.io/', { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
  let d = '';
  res.on('data', c => d += c);
  res.on('end', () => {
    console.log('jman1593 length:', d.length);
    const links = d.match(/href="([^"]+)"/g) || [];
    console.log('Sample links:', links.slice(0, 50));
  });
});
