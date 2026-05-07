import fs from 'fs';
import https from 'https';

const top500Path = './public/data/top500_stations.json';
const outPath = './public/data/station-images.json';

const stations = JSON.parse(fs.readFileSync(top500Path, 'utf8'));
const db = JSON.parse(fs.readFileSync(outPath, 'utf8'));

async function fetchInfoboxImage(title) {
  return new Promise((resolve) => {
    const url = `https://en.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`;
    
    https.get(url, { headers: { 'User-Agent': 'StationSense/1.0' } }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
         // Handle redirects
         const redirectUrl = res.headers.location.startsWith('http') ? res.headers.location : `https://en.wikipedia.org${res.headers.location}`;
         https.get(redirectUrl, { headers: { 'User-Agent': 'StationSense/1.0' } }, processHtml).on('error', () => resolve(null));
      } else {
         processHtml(res);
      }
      
      function processHtml(response) {
        let data = '';
        response.on('data', chunk => data += chunk);
        response.on('end', () => {
          // simple regex to find infobox image
          const infoboxMatch = data.match(/<td[^>]*class="[^"]*infobox-image[^"]*"[^>]*>.*?<img[^>]*src="\/\/upload\.wikimedia\.org\/wikipedia\/commons\/thumb\/([^"]+)"/i);
          if (infoboxMatch && infoboxMatch[1]) {
             let path = infoboxMatch[1];
             // The path looks like: a/ab/Filename.jpg/220px-Filename.jpg
             // We want to replace the 220px with 1200px
             path = path.replace(/\/\d+px-/, '/1200px-');
             resolve(`https://upload.wikimedia.org/wikipedia/commons/thumb/${path}`);
          } else {
             // Try any image inside infobox
             const anyImgMatch = data.match(/<table[^>]*infobox[^>]*>.*?<img[^>]*src="\/\/upload\.wikimedia\.org\/wikipedia\/commons\/thumb\/([^"]+)"/is);
             if (anyImgMatch && anyImgMatch[1]) {
                let path = anyImgMatch[1];
                path = path.replace(/\/\d+px-/, '/1200px-');
                resolve(`https://upload.wikimedia.org/wikipedia/commons/thumb/${path}`);
             } else {
                resolve(null);
             }
          }
        });
      }
    }).on('error', () => resolve(null));
  });
}

async function main() {
  console.log('Starting Infobox Scrape for all 500 stations...');
  let fixed = 0;
  
  for (let i = 0; i < stations.length; i++) {
    const s = stations[i];
    
    // We will re-scrape everything to be absolutely sure we get the building, not a stamp or portrait
    let img = await fetchInfoboxImage(`${s.name} railway station`);
    if (!img) img = await fetchInfoboxImage(`${s.city} railway station`);
    if (!img && s.name.includes('Junction')) img = await fetchInfoboxImage(`${s.name.replace('Junction', '')} railway station`);
    
    if (img) {
      db[s.code] = { hero: img, exterior: img, platform: img, gallery: [] };
      fixed++;
    } else if (!db[s.code] || db[s.code].hero.includes('unsplash')) {
       // Only if it doesn't exist or is unsplash
    }
    
    if (i % 50 === 0) console.log(`Processed ${i}/500... Infobox images found: ${fixed}`);
  }
  
  fs.writeFileSync(outPath, JSON.stringify(db, null, 2));
  console.log(`Done! Found ${fixed} highly accurate infobox images out of 500.`);
}

main();
