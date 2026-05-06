import { cache } from './redis';

export interface TrainStatus {
  trainNumber: string;
  trainName: string;
  expectedArrival: string;
  expectedDeparture: string;
  platform: string;
  delayMinutes: number;
  status: 'ON_TIME' | 'DELAYED' | 'CANCELLED';
}

export interface PNRStatus {
  pnr: string;
  trainNumber: string;
  dateOfJourney: string;
  passengers: Array<{
    seat: string;
    status: string;
  }>;
  chartPrepared: boolean;
}

export class RailwayAPI {
  // Simulate fetching live station departures/arrivals
  static async getLiveStationStatus(stationCode: string): Promise<TrainStatus[]> {
    const cacheKey = `live_station_${stationCode}`;
    const cached = await cache.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }

    // In production, this would be:
    // const res = await fetch(`https://api.rapidapi.com/railway/live/${stationCode}`, { headers: ... });
    // const data = await res.json();
    
    // Simulating API delay and mock data
    await new Promise((resolve) => setTimeout(resolve, 800));

    const mockData: TrainStatus[] = [
      { trainNumber: '12951', trainName: 'Mumbai Rajdhani', expectedArrival: '18:30', expectedDeparture: '18:35', platform: '1', delayMinutes: 0, status: 'ON_TIME' },
      { trainNumber: '12004', trainName: 'Shatabdi Express', expectedArrival: '19:15', expectedDeparture: '19:20', platform: '3', delayMinutes: 15, status: 'DELAYED' },
      { trainNumber: '12215', trainName: 'Garib Rath', expectedArrival: '20:00', expectedDeparture: '20:05', platform: '2', delayMinutes: 0, status: 'ON_TIME' },
      { trainNumber: '22691', trainName: 'Rajdhani Express', expectedArrival: '21:30', expectedDeparture: '21:35', platform: '4', delayMinutes: 45, status: 'DELAYED' },
      { trainNumber: '11020', trainName: 'Konark Express', expectedArrival: '--:--', expectedDeparture: '--:--', platform: '--', delayMinutes: 0, status: 'CANCELLED' },
    ];

    // Cache for 2 minutes to ensure real-time accuracy but avoid rate limits
    await cache.set(cacheKey, JSON.stringify(mockData), 120);

    return mockData;
  }

  static async getPNRStatus(pnr: string): Promise<PNRStatus> {
    const cacheKey = `pnr_${pnr}`;
    const cached = await cache.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }

    await new Promise((resolve) => setTimeout(resolve, 600));

    const mockData: PNRStatus = {
      pnr,
      trainNumber: '12951',
      dateOfJourney: new Date().toISOString().split('T')[0],
      passengers: [
        { seat: 'B4-45', status: 'CNF' },
        { seat: 'B4-46', status: 'CNF' },
      ],
      chartPrepared: true,
    };

    await cache.set(cacheKey, JSON.stringify(mockData), 60);

    return mockData;
  }
}
