import fs from 'fs';
import https from 'https';

const top500Path = './public/data/top500_stations.json';
const outPath = './public/data/station-images.json';

const stations = JSON.parse(fs.readFileSync(top500Path, 'utf8'));
const overrides = JSON.parse(fs.readFileSync(outPath, 'utf8'));
const imagesDb = {};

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

async function fetchCommonsImage(stationName) {
  return new Promise((resolve) => {
    const searchStr = encodeURIComponent(`${stationName} railway station India`);
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${searchStr}&gsrnamespace=6&prop=imageinfo&iiprop=url&format=json`;

    https.get(url, { headers: { 'User-Agent': 'StationSense/1.0 (digvijay@example.com)' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const parsed = JSON.parse(data);
          if (parsed.query && parsed.query.pages) {
            const pages = Object.values(parsed.query.pages);
            for (const page of pages) {
              if (page.imageinfo && page.imageinfo.length > 0 && page.imageinfo[0].url) {
                const imgUrl = page.imageinfo[0].url;
                if (imgUrl.toLowerCase().endsWith('.jpg') || imgUrl.toLowerCase().endsWith('.jpeg') || imgUrl.toLowerCase().endsWith('.png')) {
                  resolve(imgUrl);
                  return;
                }
              }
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
  ];
  let hash = 0;
  for (let i = 0; i < code.length; i++) hash = ((hash << 5) - hash + code.charCodeAt(i)) | 0;
  const id = pool[Math.abs(hash) % pool.length];
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&q=80&w=1200`;
}

async function main() {
  console.log(`Starting Advanced Commons Image Fetch for 500 stations...`);
  let wikiHits = 0;
  let commonsHits = 0;

  for (let i = 0; i < stations.length; i++) {
    const s = stations[i];

    // 1. Check if we already have a hand-curated or valid Wikimedia link in the overrides
    if (overrides[s.code] && overrides[s.code].hero.includes('wikimedia')) {
      imagesDb[s.code] = overrides[s.code];
      wikiHits++;
      continue;
    }

    // 2. Wikipedia Main Article Check
    let img = await fetchWikiImage(s.name);
    if (!img) img = await fetchWikiImage(s.city);

    if (img) {
      imagesDb[s.code] = { hero: img, exterior: img, platform: img, gallery: [] };
      wikiHits++;
    } else {
      // 3. ADVANCED COMMONS SEARCH
      let commonsImg = await fetchCommonsImage(s.name);
      if (!commonsImg) commonsImg = await fetchCommonsImage(s.city);

      if (commonsImg) {
        imagesDb[s.code] = { hero: commonsImg, exterior: commonsImg, platform: commonsImg, gallery: [] };
        commonsHits++;
      } else {
        // 4. Ultimate Unsplash Fallback (should be extremely rare now)
        const fallback = getFallbackUrl(s.code);
        imagesDb[s.code] = { hero: fallback, exterior: fallback, platform: fallback, gallery: [] };
      }
    }

    if (i % 25 === 0) console.log(`[${i}/500] Wiki: ${wikiHits} | Commons: ${commonsHits}`);
  }

  fs.writeFileSync(outPath, JSON.stringify(imagesDb, null, 2));
  console.log(`Done! Saved 500 stations. Wiki Hits: ${wikiHits}, Commons Hits: ${commonsHits}`);
}

main();
