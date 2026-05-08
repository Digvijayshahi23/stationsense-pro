import fs from 'fs';
import path from 'path';
import Fuse from 'fuse.js';

export interface Station {
  code: string;
  name: string;
  city: string;
  state: string;
  zone: string;
  coordinates: number[];
  platforms: number;
  isPremium: boolean;
  aliases: string[];
}

export interface PremiumStation extends Station {
  featured: boolean;
  popularity: number;
}

// Common Indian city name aliases
const CITY_ALIASES: Record<string, string[]> = {
  'bangalore': ['bengaluru', 'blr', 'blore'],
  'bengaluru': ['bangalore', 'blr', 'blore'],
  'mumbai': ['bombay', 'bom'],
  'bombay': ['mumbai', 'bom'],
  'kolkata': ['calcutta', 'cal'],
  'calcutta': ['kolkata', 'cal'],
  'chennai': ['madras', 'mas'],
  'madras': ['chennai', 'mas'],
  'delhi': ['dilli', 'new delhi', 'ndls'],
  'dilli': ['delhi', 'new delhi'],
  'varanasi': ['banaras', 'kashi', 'bsb'],
  'banaras': ['varanasi', 'kashi'],
  'kashi': ['varanasi', 'banaras'],
  'thiruvananthapuram': ['trivandrum'],
  'trivandrum': ['thiruvananthapuram'],
  'pune': ['poona'],
  'poona': ['pune'],
  'kochi': ['cochin'],
  'cochin': ['kochi'],
  'shimla': ['simla'],
  'simla': ['shimla'],
  'vizag': ['visakhapatnam'],
  'visakhapatnam': ['vizag'],
  'patna': ['pataliputra'],
  'allahabad': ['prayagraj'],
  'prayagraj': ['allahabad'],
  'guwahati': ['gauhati'],
  'gauhati': ['guwahati'],
};

// Simple phonetic normalization for Indian languages
function phoneticNormalize(str: string): string {
  return str
    .toLowerCase()
    .replace(/ph/g, 'f')
    .replace(/bh/g, 'b')
    .replace(/dh/g, 'd')
    .replace(/th/g, 't')
    .replace(/gh/g, 'g')
    .replace(/kh/g, 'k')
    .replace(/sh/g, 's')
    .replace(/ch/g, 'c')
    .replace(/ee/g, 'i')
    .replace(/oo/g, 'u')
    .replace(/aa/g, 'a')
    .replace(/[aeiou]+/g, (m) => m[0]) // Collapse vowel clusters
    .replace(/(.)\1+/g, '$1'); // Collapse repeated chars
}

class SearchEngine {
  private static instance: SearchEngine;
  private stations: Station[] = [];
  private codeMap: Map<string, Station> = new Map();
  private aliasMap: Map<string, Station[]> = new Map();
  private fuse: Fuse<Station> | null = null;
  private phoneticMap: Map<string, Station[]> = new Map();
  private isLoaded = false;

  private constructor() { }

  public static getInstance(): SearchEngine {
    if (!SearchEngine.instance) {
      SearchEngine.instance = new SearchEngine();
    }
    return SearchEngine.instance;
  }

  public loadData() {
    if (this.isLoaded) return;
    try {
      const dataPath = path.join(process.cwd(), 'public', 'data', 'stations.json');
      const data = fs.readFileSync(dataPath, 'utf-8');
      this.stations = JSON.parse(data);

      // Build code map (O(1) lookup)
      for (const station of this.stations) {
        this.codeMap.set(station.code.toLowerCase(), station);

        // Build alias map (one alias can map to multiple stations — e.g. city name)
        const keys = [
          station.name.toLowerCase(),
          station.city.toLowerCase(),
          ...(station.aliases || []).map((a: string) => a.toLowerCase()),
        ];

        for (const key of keys) {
          if (!this.aliasMap.has(key)) {
            this.aliasMap.set(key, []);
          }
          this.aliasMap.get(key)!.push(station);
        }

        // Build phonetic index
        const phoneticKeys = [
          phoneticNormalize(station.name),
          phoneticNormalize(station.city),
        ];
        for (const pk of phoneticKeys) {
          if (!this.phoneticMap.has(pk)) {
            this.phoneticMap.set(pk, []);
          }
          this.phoneticMap.get(pk)!.push(station);
        }
      }

      // Build Fuse.js index for fuzzy search
      this.fuse = new Fuse(this.stations, {
        keys: [
          { name: 'code', weight: 3 },
          { name: 'name', weight: 2 },
          { name: 'city', weight: 1.5 },
          { name: 'aliases', weight: 1 },
          { name: 'state', weight: 0.5 },
        ],
        threshold: 0.35, // Allow moderate fuzziness
        distance: 100,
        includeScore: true,
        minMatchCharLength: 2,
      });

      this.isLoaded = true;
    } catch (error) {
      console.error('Failed to load station data:', error);
    }
  }

  public search(query: string): Station[] {
    this.loadData();
    const q = query.toLowerCase().trim();
    if (!q) return [];

    const resultSet = new Map<string, { station: Station; score: number }>();

    // 1. Exact code match (O(1)) — highest priority
    if (this.codeMap.has(q)) {
      const station = this.codeMap.get(q)!;
      resultSet.set(station.code, { station, score: 0 });
    }

    // 2. Expand city aliases and search
    const expandedQueries = [q];
    if (CITY_ALIASES[q]) {
      expandedQueries.push(...CITY_ALIASES[q]);
    }

    for (const eq of expandedQueries) {
      // Direct alias match
      if (this.aliasMap.has(eq)) {
        for (const station of this.aliasMap.get(eq)!) {
          if (!resultSet.has(station.code)) {
            resultSet.set(station.code, { station, score: 0.05 });
          }
        }
      }
    }

    // 3. Prefix matches on code, name, city
    if (resultSet.size < 15) {
      for (const station of this.stations) {
        if (resultSet.has(station.code)) continue;

        const codeLower = station.code.toLowerCase();
        const nameLower = station.name.toLowerCase();
        const cityLower = station.city.toLowerCase();

        if (codeLower.startsWith(q) || nameLower.startsWith(q) || cityLower.startsWith(q)) {
          resultSet.set(station.code, { station, score: 0.1 });
        }

        if (resultSet.size >= 15) break;
      }
    }

    // 4. Contains matches
    if (resultSet.size < 15) {
      for (const station of this.stations) {
        if (resultSet.has(station.code)) continue;

        const codeLower = station.code.toLowerCase();
        const nameLower = station.name.toLowerCase();
        const cityLower = station.city.toLowerCase();

        if (codeLower.includes(q) || nameLower.includes(q) || cityLower.includes(q)) {
          resultSet.set(station.code, { station, score: 0.2 });
        }

        if (resultSet.size >= 15) break;
      }
    }

    // 5. Phonetic matching
    if (resultSet.size < 10) {
      const phoneticQ = phoneticNormalize(q);
      if (this.phoneticMap.has(phoneticQ)) {
        for (const station of this.phoneticMap.get(phoneticQ)!) {
          if (!resultSet.has(station.code)) {
            resultSet.set(station.code, { station, score: 0.3 });
          }
          if (resultSet.size >= 15) break;
        }
      }
    }

    // 6. Fuse.js fuzzy search (last resort)
    if (resultSet.size < 10 && this.fuse) {
      const fuseResults = this.fuse.search(q, { limit: 10 });
      for (const result of fuseResults) {
        if (!resultSet.has(result.item.code)) {
          resultSet.set(result.item.code, { station: result.item, score: result.score || 0.5 });
        }
      }
    }

    // Sort by score (lower is better) then by premium status
    return Array.from(resultSet.values())
      .sort((a, b) => {
        if (a.score !== b.score) return a.score - b.score;
        if (a.station.isPremium !== b.station.isPremium) return a.station.isPremium ? -1 : 1;
        return 0;
      })
      .map(({ station }) => station)
      .slice(0, 10);
  }

  public getStation(code: string): Station | null {
    this.loadData();
    return this.codeMap.get(code.toLowerCase()) || null;
  }

  public getTop500(): PremiumStation[] {
    try {
      const dataPath = path.join(process.cwd(), 'public', 'data', 'top500_stations.json');
      const data = fs.readFileSync(dataPath, 'utf-8');
      return JSON.parse(data);
    } catch (e) {
      return [];
    }
  }

  public getAllStations(): Station[] {
    this.loadData();
    return this.stations;
  }
}

export const searchEngine = SearchEngine.getInstance();
  public getTop500(): PremiumStation[] {
  try {
    const dataPath = path.join(process.cwd(), 'public', 'data', 'top500_stations.json');
    const data = fs.readFileSync(dataPath, 'utf-8');
    return JSON.parse(data);
  } catch (e) {
    return [];
  }
}

  public getAllStations(): Station[] {
  this.loadData();
  return this.stations;
}
}

export const searchEngine = SearchEngine.getInstance();
