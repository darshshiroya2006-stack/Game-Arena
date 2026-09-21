const fs = require('fs');

const html = fs.readFileSync('scripts/poki_home.html', 'utf8');

// Look for image tags, picture tags, or JSON-LD
const imgTags = html.match(/<img[^>]+src="([^">]+)"/g) || [];
console.log('Total img tags:', imgTags.length);
imgTags.slice(0, 25).forEach(t => console.log(t));

// Look for game objects in scripts
const jsonMatches = html.match(/\{"id":[^}]+\}/g) || [];
console.log('JSON matches:', jsonMatches.length);
if (jsonMatches.length > 0) {
  console.log(jsonMatches.slice(0, 10));
}

// Find any image urls inside script tags or attributes
const allImgUrls = html.match(/https?:\/\/[^\s"'<>]+\.(png|jpg|jpeg|webp)/gi) || [];
const uniqueImgs = [...new Set(allImgUrls)];
console.log('Unique image URLs found:', uniqueImgs.length);
uniqueImgs.slice(0, 40).forEach(u => console.log(u));
