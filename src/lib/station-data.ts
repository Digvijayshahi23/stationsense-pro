import stations from '../data/stations.json';
import Fuse from 'fuse.js';

export interface StationFacility {
  available: boolean;
  details?: string;
  location?: string;
}

export interface StationEcosystem {
  nearbyHotels: { name: string; distance: string; rating: number }[];
  metroConnectivity?: boolean;
  busStandDistance?: string;
  airportDistance?: string;
}

export interface Station {
  code: string;
  name: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
  platforms: number;
  category: string;
  zone: string;
  facilities: {
    wifi: StationFacility;
    waitingRooms: StationFacility;
    retiringRooms: StationFacility;
    foodCourt: StationFacility;
    chargingPoints: StationFacility;
    cloakRoom: StationFacility;
    accessibility: StationFacility;
    porter: StationFacility;
    medical: StationFacility;
    atms: StationFacility;
  };
  ecosystem: StationEcosystem;
}

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
const normalizedStations: Station[] = (stations as unknown[]).map((s: any) => ({
  code: s.code,
  name: s.name,
  city: s.city,
  state: s.state,
  lat: Array.isArray(s.coordinates) ? s.coordinates[0] : 0,
  lng: Array.isArray(s.coordinates) ? s.coordinates[1] : 0,
  platforms: s.platforms || 2,
  category: s.category || 'B',
  zone: s.zone || 'Unknown',
  facilities: {
    wifi: { available: s.category === 'A1' || s.category === 'A', details: 'Free RailWire' },
    waitingRooms: { available: true, location: 'Platform 1 & Main Entrance' },
    retiringRooms: { available: s.platforms > 3 },
    foodCourt: { available: true, details: 'Food Plaza & Local Stalls' },
    chargingPoints: { available: true, location: 'Every Platform' },
    cloakRoom: { available: s.category === 'A1' },
    accessibility: { available: true, details: 'Ramps, Lifts, and Tactile Paths' },
    porter: { available: true },
    medical: { available: s.category === 'A1' },
    atms: { available: true }
  },
  ecosystem: {
    nearbyHotels: [
      { name: 'Railway Yatri Niwas', distance: '0.1km', rating: 3.5 },
      { name: 'Premium Heritage Hotel', distance: '0.8km', rating: 4.5 }
    ],
    metroConnectivity: s.city === 'Delhi' || s.city === 'Mumbai' || s.city === 'Bangalore' || s.city === 'Kolkata',
    busStandDistance: '0.5km'
  }
}));

const stationMap = new Map<string, Station>(
  normalizedStations.map(s => [s.code.toUpperCase(), s])
);

const fuse = new Fuse(normalizedStations, {
  keys: ['name', 'code', 'city'],
  threshold: 0.3,
  distance: 100
});

export function getAllStations(): Station[] {
  return normalizedStations;
}

export function getStationByCode(code: string): Station | undefined {
  if (!code) return undefined;
  return stationMap.get(code.toUpperCase());
}

export function searchStations(query: string): Station[] {
  if (!query) return [];
  const exactCode = getStationByCode(query);
  if (exactCode) return [exactCode];
  return fuse.search(query).map(result => result.item);
}
