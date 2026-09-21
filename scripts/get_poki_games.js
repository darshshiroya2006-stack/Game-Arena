const https = require('https');
const fs = require('fs');

const options = {
  hostname: 'poki.com',
  path: '/',
  method: 'GET',
  headers: {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
    'Accept-Language': 'en-US,en;q=0.9'
  }
};

const req = https.request(options, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    fs.writeFileSync('scripts/poki_home.html', data);
    console.log('Saved poki_home.html, size:', data.length);
    
    // Find image URLs
    const matches = data.match(/https:\/\/img\.poki\.com\/[^\s"']+/g) || [];
    const unique = [...new Set(matches)];
    console.log('Found images count:', unique.length);
    console.log('Sample images:', unique.slice(0, 20));
  });
});

req.on('error', (e) => {
  console.error('Error fetching poki.com:', e.message);
});

req.end();
