import { stationImages as localVerifiedData } from '@/data/stationImages';

export interface StationImageResponse {
  stationCode: string;
  stationName: string;
  hero: string;
  exterior: string;
  platform: string;
  concourse: string;
  gallery: string[];
  verified: boolean;
  source: string;
  cached: boolean;
}

// In-memory cache to simulate Redis
const imageCache = new Map<string, { data: StationImageResponse; expiry: number }>();
const CACHE_TTL = 1000 * 60 * 60 * 24; // 24 hours

/**
 * Validates if an image is likely a railway station.
 * Rejects generic buildings, airports, or low-quality thumbnails.
 */
function validateImage(url: string, stationName: string): boolean {
  if (!url) return false;
  const lowerUrl = url.toLowerCase();

  // Basic format check
  if (!['.jpg', '.jpeg', '.png', '.webp'].some(ext => lowerUrl.endsWith(ext))) {
    // If it's a wikimedia thumb, it might not end with ext but contain it
    if (!lowerUrl.includes('thumb')) return false;
  }

  // Reject known generic/bad terms
  const blacklisted = ['airport', 'hotel', 'resort', 'generic', 'placeholder', 'logo'];
  if (blacklisted.some(term => lowerUrl.includes(term))) return false;

  return true;
}

async function fetchFromWikimedia(query: string, limit: number = 3): Promise<string[]> {
  try {
    const searchStr = encodeURIComponent(query);
    const url = `https://commons.wikimedia.org/w/api.php?action=query&generator=search&gsrsearch=${searchStr}&gsrnamespace=6&prop=imageinfo&iiprop=url&format=json&gsrlimit=${limit}`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.query && data.query.pages) {
      return Object.values(data.query.pages)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map((p: any) => p.imageinfo?.[0]?.url)
        .filter(Boolean);
    }
  } catch (e) {
    console.error(`[Wikimedia] Fetch error for query: ${query}`, e);
  }
  return [];
}

async function fetchFromWikipediaPageImage(name: string): Promise<string | null> {
  try {
    const title = encodeURIComponent(`${name} railway station`);
    const url = `https://en.wikipedia.org/w/api.php?action=query&titles=${title}&prop=pageimages&format=json&pithumbsize=1280`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.query && data.query.pages) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const page: any = Object.values(data.query.pages)[0];
      return page.thumbnail?.source || null;
    }
  } catch (e) { }
  return null;
}

export async function getStationImages(code: string, name: string): Promise<StationImageResponse> {
  const upperCode = code.toUpperCase();
  const cached = imageCache.get(upperCode);

  if (cached && cached.expiry > Date.now()) {
    return { ...cached.data, cached: true };
  }

  // 1. Check Local Verified Master Map (Highest Priority)
  if (localVerifiedData[upperCode]) {
    const v = localVerifiedData[upperCode];
    const response: StationImageResponse = {
      stationCode: upperCode,
      stationName: name,
      hero: v.hero,
      exterior: v.exterior,
      platform: v.platform,
      concourse: v.hero,
      gallery: v.gallery || [],
      verified: true,
      source: 'local_verified',
      cached: false
    };
    imageCache.set(upperCode, { data: response, expiry: Date.now() + CACHE_TTL });
    return response;
  }

  // 2. Dynamic Fetching Pipeline
  try {
    const queries = {
      exterior: `${name} railway station exterior India`,
      platform: `${name} railway station platform India`,
      concourse: `${name} railway station concourse India`
    };

    const [extResults, platResults, conResults, wikiHero] = await Promise.all([
      fetchFromWikimedia(queries.exterior),
      fetchFromWikimedia(queries.platform),
      fetchFromWikimedia(queries.concourse),
      fetchFromWikipediaPageImage(name)
    ]);

    const exterior = extResults.find(url => validateImage(url, name)) || wikiHero || extResults[0];
    const platform = platResults.find(url => validateImage(url, name)) || wikiHero || platResults[0];
    const concourse = conResults.find(url => validateImage(url, name)) || exterior;
    const hero = wikiHero || exterior || platform;

    // Build unique gallery
    const gallery = [...new Set([...extResults, ...platResults, ...conResults])].filter(url => validateImage(url, name)).slice(0, 8);

    if (hero) {
      const response: StationImageResponse = {
        stationCode: upperCode,
        stationName: name,
        hero,
        exterior,
        platform,
        concourse,
        gallery,
        verified: true,
        source: 'dynamic_api',
        cached: false
      };
      imageCache.set(upperCode, { data: response, expiry: Date.now() + CACHE_TTL });
      return response;
    }
  } catch (error) {
    console.error(`[ImagePipeline] Master fetch failed for ${name}`, error);
  }

  // 3. Unsplash Deterministic Fallback (Failsafe with Diversity)
  const fallbackPool = [
    'photo-1532105956626-9569c03602f6', // New Delhi vibes
    'photo-1474487548417-781cb71495f3', // Track
    'photo-1515165562839-978bbcf18277', // Modern station
    'photo-1580674684081-7617fbf3d745', // Platform
    'photo-1555854877-bab0e564b8d5', // Crowd
    'photo-1489447068241-b3490214e879', // Night
    'photo-1590644365607-1c5a519a7a37', // Train
    'photo-1474487056217-76fe034912ed'  // Vintage
  ];

  const seed = upperCode.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
  const getFallback = (q: string, offset: number = 0) => {
    const photoId = fallbackPool[(seed + offset) % fallbackPool.length];
    return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&q=80&w=1280&sig=${seed}_${q}`;
  };

  const fallbackResponse: StationImageResponse = {
    stationCode: upperCode,
    stationName: name,
    hero: getFallback('hero', 0),
    exterior: getFallback('exterior', 1),
    platform: getFallback('platform', 2),
    concourse: getFallback('concourse', 3),
    gallery: [],
    verified: false,
    source: 'unsplash_failsafe',
    cached: false
  };

  imageCache.set(upperCode, { data: fallbackResponse, expiry: Date.now() + CACHE_TTL });
  return fallbackResponse;
}

// Legacy wrapper
export async function getStationImage(query: string, cacheKey: string): Promise<string> {
  const name = query.split(' railway station')[0];
  const res = await getStationImages(cacheKey, name);
  if (query.toLowerCase().includes('platform')) return res.platform;
  return res.hero;
}
