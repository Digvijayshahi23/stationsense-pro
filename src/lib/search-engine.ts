import fs from 'fs';
import path from 'path';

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

class SearchEngine {
  private static instance: SearchEngine;
  private stations: Station[] = [];
  private codeMap: Map<string, Station> = new Map();
  private aliasMap: Map<string, Station> = new Map();
  private isLoaded = false;

  private constructor() {}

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

      for (const station of this.stations) {
        this.codeMap.set(station.code.toLowerCase(), station);
        this.aliasMap.set(station.name.toLowerCase(), station);
        this.aliasMap.set(station.city.toLowerCase(), station);
        if (station.aliases) {
          for (const alias of station.aliases) {
            this.aliasMap.set(alias.toLowerCase(), station);
          }
        }
      }
      this.isLoaded = true;
    } catch (error) {
      console.error('Failed to load station data:', error);
    }
  }

  public search(query: string): Station[] {
    this.loadData();
    const q = query.toLowerCase().trim();
    if (!q) return [];

    const exactMatches: Station[] = [];
    const partialMatches: Station[] = [];

    // O(1) lookup
    if (this.codeMap.has(q)) {
      exactMatches.push(this.codeMap.get(q)!);
    }

    if (this.aliasMap.has(q) && !exactMatches.includes(this.aliasMap.get(q)!)) {
      exactMatches.push(this.aliasMap.get(q)!);
    }

    // Fuzzy / Prefix
    for (const station of this.stations) {
      if (exactMatches.includes(station)) continue;
      
      const codeMatch = station.code.toLowerCase().includes(q);
      const nameMatch = station.name.toLowerCase().includes(q);
      const cityMatch = station.city.toLowerCase().includes(q);

      if (codeMatch || nameMatch || cityMatch) {
        partialMatches.push(station);
      }

      if (exactMatches.length + partialMatches.length >= 20) {
        break; // Limit results
      }
    }

    return [...exactMatches, ...partialMatches].slice(0, 10);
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
}

export const searchEngine = SearchEngine.getInstance();
