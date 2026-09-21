const fs = require('fs');

const html = fs.readFileSync('scripts/poki_home.html', 'utf8');

// Poki game cards are inside <a> tags or have data-game-id / href
// Let's find all <a href="/en/g/..." or similar
const gameLinks = [];
const linkRegex = /<a[^>]+href="(\/(?:en\/)?g\/[^"]+)"[^>]*>([\s\S]*?)<\/a>/gi;
let match;

while ((match = linkRegex.exec(html)) !== null) {
  const href = match[1];
  const content = match[2];
  
  // Extract img src
  const imgMatch = content.match(/src="([^"]+)"/i);
  const titleMatch = content.match(/alt="([^"]+)"/i) || content.match(/title="([^"]+)"/i);
  
  if (imgMatch) {
    gameLinks.push({
      url: 'https://poki.com' + href,
      slug: href.replace(/^\/(?:en\/)?g\//, '').replace(/\/$/, ''),
      img: imgMatch[1],
      title: titleMatch ? titleMatch[1] : href.split('/').filter(Boolean).pop()
    });
  }
}

console.log('Total game cards found:', gameLinks.length);

// Also find all img tags with logos
const logoRegex = /src="(https:\/\/img\.poki-cdn\.com\/[^"]+)"/gi;
const allLogos = [];
while ((match = logoRegex.exec(html)) !== null) {
  allLogos.push(match[1]);
}
console.log('Total img.poki-cdn.com found:', allLogos.length);

// Save extracted game list
fs.writeFileSync('scripts/poki_games_list.json', JSON.stringify({ gameLinks, allLogos }, null, 2));

gameLinks.slice(0, 35).forEach((g, i) => {
  console.log(`${i + 1}. [${g.slug}] "${g.title}" -> ${g.img.slice(0, 80)}...`);
});
