import fs from 'fs';
import https from 'https';

const top500Path = './public/data/top500_stations.json';
const outPath = './public/data/station-images.json';

const stations = JSON.parse(fs.readFileSync(top500Path, 'utf8'));
const imagesDb = {}; // start fresh to ensure all top 500 get generated

async function fetchWikiImage(stationName) {
  return new Promise((resolve) => {
    const query = encodeURIComponent(`${stationName} railway station`);
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${query}&prop=pageimages&format=json&pithumbsize=1200`;

    https.get(url, { headers: { 'User-Agent': 'StationSense/1.0 (digvijay@example.com)' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.query && parsed.query.pages) {
            const pages = Object.values(parsed.query.pages);
            if (pages.length > 0 && pages[0].thumbnail && pages[0].thumbnail.source) {
              resolve(pages[0].thumbnail.source);
              return;
            }
          }
        } catch (e) { }
        resolve(null);
      });
    }).on('error', () => resolve(null));
  });
}

function getFallbackUrl(code) {
  const pool = [
    'photo-1555854877-bab0e564b8d5',
    'photo-1474487548417-781cb71495f3',
    'photo-1532105956626-9569c03602f6',
    'photo-1515165562839-978bbcf18277',
    'photo-1580674684081-7617fbf3d745',
    'photo-1449824913935-59a10b8d2000',
    'photo-1477959858617-67f85cf4f1df',
    'photo-1480714378408-67cf0d13bc1b',
    'photo-1496568816309-51d7c20e3b21',
    'photo-1518391846015-55a9cc003b25'
  ];
  let hash = 0;
  for (let i = 0; i < code.length; i++) hash = ((hash << 5) - hash + code.charCodeAt(i)) | 0;
  const id = pool[Math.abs(hash) % pool.length];
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=1200`;
}

// Preserve my existing 10 handcrafted ones as priority overrides
const overrides = JSON.parse(fs.readFileSync(outPath, 'utf8'));

async function main() {
  console.log(`Fetching real images for ${stations.length} stations... this will take a minute.`);
  let foundCount = 0;

  // We do it in batches to avoid Wikipedia rate limits (they are generous but still)
  for (let i = 0; i < stations.length; i++) {
    const s = stations[i];

    // If we already hand-coded a perfect one, keep it
    if (overrides[s.code] && overrides[s.code].hero.includes('wikimedia')) {
      imagesDb[s.code] = overrides[s.code];
      foundCount++;
      continue;
    }

    let img = await fetchWikiImage(s.name);

    // Try city name as fallback if station name fails
    if (!img) {
      img = await fetchWikiImage(s.city);
    }

    if (img) {
      imagesDb[s.code] = { hero: img, exterior: img, platform: img, gallery: [] };
      foundCount++;
    } else {
      const fallback = getFallbackUrl(s.code);
      imagesDb[s.code] = { hero: fallback, exterior: fallback, platform: fallback, gallery: [] };
    }

    if (i % 50 === 0) console.log(`Processed ${i}/${stations.length}... Found real images: ${foundCount}`);
  }

  fs.writeFileSync(outPath, JSON.stringify(imagesDb, null, 2));
  console.log(`Done! Saved ${stations.length} stations. Real Wikipedia images found: ${foundCount}`);
}

main();
