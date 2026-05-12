import { cacheHelpers as cache } from './redis';
import fs from 'fs';
import path from 'path';

const WIKIMEDIA_ENDPOINT = 'https://commons.wikimedia.org/w/api.php';

export async function resolveStationImage(code: string, name: string): Promise<string> {
  const cacheKey = `img:${code}`;
  const cached = await cache.get<string>(cacheKey);
  if (cached) return cached;

  try {
    // 1. Check local station-images.json first
    const dbPath = path.join(process.cwd(), 'public', 'data', 'station-images.json');
    if (fs.existsSync(dbPath)) {
      const db = JSON.parse(fs.readFileSync(dbPath, 'utf-8'));
      if (db[code.toUpperCase()]?.hero) {
        return db[code.toUpperCase()].hero;
      }
    }

    // 2. Try Wikimedia Commons
    const wikiUrl = await fetchWikimediaImage(`${name} railway station`);
    if (wikiUrl) {
      await cache.set(cacheKey, wikiUrl, 60 * 60 * 24 * 7); // 7 days
      return wikiUrl;
    }

    // 3. Fallback to high-quality Unsplash
    const fallbacks = [
      'https://images.unsplash.com/photo-1532105956626-9569c03602f6',
      'https://images.unsplash.com/photo-1474487548417-781cb71495f3',
      'https://images.unsplash.com/photo-1515165562839-978bbcf18277'
    ];
    const fallback = `${fallbacks[code.length % 3]}?auto=format&fit=crop&q=80&w=1200`;
    return fallback;
  } catch (e) {
    return `https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?auto=format&fit=crop&q=80&w=1200`;
  }
}

async function fetchWikimediaImage(query: string): Promise<string | null> {
  const url = `${WIKIMEDIA_ENDPOINT}?action=query&format=json&prop=pageimages&generator=search&piprop=original&gsrsearch=${encodeURIComponent(query)}&gsrlimit=1&origin=*`;
  const res = await fetch(url);
  const data = await res.json();

  if (data.query && data.query.pages) {
    const pageId = Object.keys(data.query.pages)[0];
    const original = data.query.pages[pageId].original;
    return original ? original.source : null;
  }
  return null;
}
