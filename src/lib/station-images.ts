// Real Station Image Pipeline
// Fetches from curated DB or dynamically queries Wikipedia for real imagery.

import fs from 'fs';
import path from 'path';
import { verifiedStationImages } from '@/data/stationImages';

export interface StationImageSet {
  hero: string;
  exterior: string;
  platform: string;
  gallery: string[];
  verified: boolean;
  source: string;
}

// Simulated Redis Cache to prevent rate limiting
const imageSetCache = new Map<string, StationImageSet>();

// Helper to get curated DB
function getCuratedDatabase() {
  try {
    const dataPath = path.join(process.cwd(), 'public', 'data', 'station-images.json');
    if (fs.existsSync(dataPath)) {
      const fileData = fs.readFileSync(dataPath, 'utf-8');
      return JSON.parse(fileData);
    }
  } catch (e) {
    console.error('Failed to read curated station images DB', e);
  }
  return {};
}

export async function getStationImagesSet(code: string, name: string): Promise<StationImageSet> {
  const upperCode = code.toUpperCase();

  if (imageSetCache.has(upperCode)) {
    return imageSetCache.get(upperCode)!;
  }

  // 1. Check Verified Static Database (Highest Priority)
  if (verifiedStationImages[upperCode]) {
    const data = verifiedStationImages[upperCode];
    const imageSet: StationImageSet = {
      hero: data.hero,
      exterior: data.exterior,
      platform: data.platform,
      gallery: data.gallery || [],
      verified: true,
      source: 'verified_static'
    };
    imageSetCache.set(upperCode, imageSet);
    return imageSet;
  }

  // 2. Check Curated JSON Database
  const db = getCuratedDatabase();
  if (db[upperCode]) {
    const curatedData = db[upperCode];
    const imageSet: StationImageSet = {
      hero: curatedData.hero,
      exterior: curatedData.exterior,
      platform: curatedData.platform,
      gallery: curatedData.gallery || [],
      verified: true,
      source: 'curated_wikimedia'
    };
    imageSetCache.set(upperCode, imageSet);
    return imageSet;
  }

  // 2. Dynamic Wikipedia Query Fallback (Direct Article)
  try {
    const searchQuery = encodeURIComponent(`${name} railway station`);
    const wikiRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&titles=${searchQuery}&prop=pageimages&format=json&pithumbsize=1280`);
    const wikiData = await wikiRes.json();

    let wikiImageUrl = null;
    if (wikiData.query && wikiData.query.pages) {
      const pages = Object.values(wikiData.query.pages) as any[];
      if (pages.length > 0 && pages[0].thumbnail?.source) {
        wikiImageUrl = pages[0].thumbnail.source;
      }
    }

    if (wikiImageUrl) {
      const imageSet: StationImageSet = {
        hero: wikiImageUrl,
        exterior: wikiImageUrl,
        platform: wikiImageUrl,
        gallery: [],
        verified: true,
        source: 'wikipedia_dynamic'
      };
      imageSetCache.set(upperCode, imageSet);
      return imageSet;
    }
  } catch (error) {
    console.error(`[ImagePipeline] Failed dynamic wiki fetch for ${code}`, error);
  }

  // 3. Wikimedia Commons Search API Fallback
  // If the direct article has no image, search the entire Wikimedia Commons for the station name
  try {
    const searchStr = encodeURIComponent(`${name} railway station India`);
    const commonsRes = await fetch(`https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${searchStr}&gsrnamespace=6&prop=imageinfo&iiprop=url&format=json`);
    const commonsData = await commonsRes.json();

    if (commonsData.query && commonsData.query.pages) {
      const pages = Object.values(commonsData.query.pages) as any[];
      // Find the first valid image URL
      for (const page of pages) {
        if (page.imageinfo && page.imageinfo.length > 0 && page.imageinfo[0].url) {
          const imgUrl = page.imageinfo[0].url;
          // Filter out svg, pdf etc.
          if (imgUrl.toLowerCase().endsWith('.jpg') || imgUrl.toLowerCase().endsWith('.jpeg') || imgUrl.toLowerCase().endsWith('.png')) {
            const imageSet: StationImageSet = {
              hero: imgUrl,
              exterior: imgUrl,
              platform: imgUrl,
              gallery: [],
              verified: true,
              source: 'wikimedia_commons_search'
            };
            imageSetCache.set(upperCode, imageSet);
            return imageSet;
          }
        }
      }
    }
  } catch (error) {
    console.error(`[ImagePipeline] Failed commons search fetch for ${code}`, error);
  }

  // 4. Ultra-Safe Fallback using a deterministic pool
  const pool = [
    'photo-1515165562839-978bbcf18277',
    'photo-1555854877-bab0e564b8d5',
    'photo-1532105956626-9569c03602f6',
    'photo-1474487548417-781cb71495f3',
    'photo-1580674684081-7617fbf3d745',
    'photo-1449824913935-59a10b8d2000'
  ];
  const seed = upperCode.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
  const getUrl = (offset: number) => `https://images.unsplash.com/${pool[(seed + offset) % pool.length]}?auto=format&fit=crop&q=80&w=1280`;

  const imageSet: StationImageSet = {
    hero: getUrl(0),
    exterior: getUrl(1),
    platform: getUrl(2),
    gallery: [],
    verified: false,
    source: 'unsplash_unique_fallback'
  };

  imageSetCache.set(upperCode, imageSet);
  return imageSet;
}

// Legacy wrapper to keep other components from breaking if they only ask for a single image type
export async function getStationImage(query: string, cacheKey: string): Promise<string> {
  const images = await getStationImagesSet(cacheKey, query.replace(/ railway station.*/i, ''));
  if (query.toLowerCase().includes('platform')) return images.platform;
  if (query.toLowerCase().includes('hero') || query.toLowerCase().includes('aerial')) return images.hero;
  return images.exterior;
}
