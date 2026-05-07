import fs from 'fs';
import https from 'https';

const outPath = './public/data/station-images.json';
const db = JSON.parse(fs.readFileSync(outPath, 'utf8'));

async function searchWikiText(query) {
  return new Promise((resolve) => {
    // Search Wikipedia for articles matching the query, get their pageimages
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=3&prop=pageimages&pithumbsize=1200&format=json`;

    https.get(searchUrl, { headers: { 'User-Agent': 'StationSense/1.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.query && parsed.query.pages) {
            const pages = Object.values(parsed.query.pages);
            for (const p of pages) {
              if (p.thumbnail && p.thumbnail.source) {
                resolve(p.thumbnail.source);
                return;
              }
            }
          }
        } catch (e) { }
        resolve(null);
      });
    }).on('error', () => resolve(null));
  });
}

async function fixStation(code, queries) {
  let img = null;
  for (const q of queries) {
    img = await searchWikiText(q);
    if (img) break;
  }

  if (img) {
    console.log(`Fixed ${code} -> ${img}`);
    db[code] = { hero: img, exterior: img, platform: img, gallery: [] };
  } else {
    console.log(`Failed to find image for ${code}`);
  }
}

async function main() {
  await fixStation('MAS', ['Puratchi Thalaivar Dr. M.G. Ramachandran Central Railway Station']);
  await fixStation('BCT', ['Mumbai Central railway station']);
  await fixStation('LTT', ['Lokmanya Tilak Terminus']);
  await fixStation('YPR', ['Yesvantpur Junction railway station']);
  await fixStation('NDLS', ['New Delhi railway station']);
  await fixStation('CSMT', ['Chhatrapati Shivaji Terminus']);
  await fixStation('HWH', ['Howrah railway station']);
  await fixStation('SBC', ['Krantivira Sangolli Rayanna Bengaluru Station']);

  await fixStation('DLI', ['Delhi Junction railway station']);
  await fixStation('NTL', ['Bhopal Junction railway station', 'Bhopal Habibganj']);
  await fixStation('AYMP', ['Indore Junction railway station']);

  // Also try to fix ALL stations that currently have unsplash (which means they failed before)
  let fixedCount = 0;
  for (const [code, data] of Object.entries(db)) {
    if (data.hero && data.hero.includes('unsplash')) {
      // We don't have the station name here easily without reading top500.json, let's just do it
    }
  }

  fs.writeFileSync(outPath, JSON.stringify(db, null, 2));
}

main();
