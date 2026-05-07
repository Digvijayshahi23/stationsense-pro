import { cache } from './redis';

export interface TrainStatus {
  trainNumber: string;
  trainName: string;
  expectedArrival: string;
  expectedDeparture: string;
  platform: string;
  delayMinutes: number;
  status: 'ON_TIME' | 'DELAYED' | 'CANCELLED' | 'ARRIVING' | 'BOARDING' | 'DEPARTED' | 'RESCHEDULED';
  trainType: 'rajdhani' | 'shatabdi' | 'express' | 'superfast' | 'local' | 'duronto' | 'garibrath' | 'vande_bharat';
  occupancy: number; // percentage
  coachData?: CoachInfo[];
}

export interface CoachInfo {
  coach: string;
  occupancy: number;
  type: 'SL' | '3A' | '2A' | '1A' | 'CC' | 'EC' | 'GN' | 'HA';
}

export interface PNRStatus {
  pnr: string;
  trainNumber: string;
  trainName: string;
  dateOfJourney: string;
  from: string;
  to: string;
  passengers: Array<{
    seat: string;
    status: string;
    coach: string;
  }>;
  chartPrepared: boolean;
}

export interface CrowdData {
  current: number; // 0-100
  level: 'low' | 'moderate' | 'high' | 'very_high';
  hourlyPrediction: { hour: string; crowd: number }[];
  platformCrowd: { platform: string; crowd: number }[];
  peakHours: string[];
  bestTimeToVisit: string;
}

export interface ComfortZone {
  name: string;
  type: 'lounge' | 'waiting_hall' | 'quiet_zone' | 'food_court' | 'retiring_room' | 'cloak_room' | 'charging_zone';
  location: string;
  available: boolean;
  acAvailable: boolean;
  pricing: string;
  capacity: number;
  currentOccupancy: number;
}

export interface NearbyHotel {
  name: string;
  rating: number;
  distance: string;
  priceRange: string;
  type: 'premium' | 'budget' | 'dharamshala' | 'retiring_room';
  phone: string;
  amenities: string[];
  imageQuery: string;
}

// Realistic train data pools
const TRAIN_POOLS: Record<string, TrainStatus[]> = {
  default: [
    { trainNumber: '12951', trainName: 'Mumbai Rajdhani Express', expectedArrival: '06:00', expectedDeparture: '06:10', platform: '1', delayMinutes: 0, status: 'ON_TIME', trainType: 'rajdhani', occupancy: 85, coachData: [{ coach: 'H1', occupancy: 90, type: '1A' }, { coach: 'A1', occupancy: 80, type: '2A' }, { coach: 'B1', occupancy: 85, type: '3A' }] },
    { trainNumber: '12002', trainName: 'Bhopal Shatabdi', expectedArrival: '06:15', expectedDeparture: '06:25', platform: '3', delayMinutes: 0, status: 'ARRIVING', trainType: 'shatabdi', occupancy: 72 },
    { trainNumber: '22436', trainName: 'Vande Bharat Express', expectedArrival: '07:00', expectedDeparture: '07:10', platform: '5', delayMinutes: 0, status: 'ON_TIME', trainType: 'vande_bharat', occupancy: 92 },
    { trainNumber: '12004', trainName: 'Lucknow Shatabdi', expectedArrival: '07:30', expectedDeparture: '07:40', platform: '2', delayMinutes: 15, status: 'DELAYED', trainType: 'shatabdi', occupancy: 68 },
    { trainNumber: '12301', trainName: 'Howrah Rajdhani', expectedArrival: '08:00', expectedDeparture: '08:10', platform: '4', delayMinutes: 0, status: 'BOARDING', trainType: 'rajdhani', occupancy: 95 },
    { trainNumber: '12215', trainName: 'Garib Rath Express', expectedArrival: '08:45', expectedDeparture: '08:55', platform: '6', delayMinutes: 0, status: 'ON_TIME', trainType: 'garibrath', occupancy: 78 },
    { trainNumber: '12953', trainName: 'August Kranti Rajdhani', expectedArrival: '09:15', expectedDeparture: '09:25', platform: '1', delayMinutes: 30, status: 'DELAYED', trainType: 'rajdhani', occupancy: 88 },
    { trainNumber: '12259', trainName: 'Duronto Express', expectedArrival: '10:00', expectedDeparture: '10:05', platform: '7', delayMinutes: 0, status: 'ON_TIME', trainType: 'duronto', occupancy: 65 },
    { trainNumber: '11020', trainName: 'Konark Express', expectedArrival: '--:--', expectedDeparture: '--:--', platform: '--', delayMinutes: 0, status: 'CANCELLED', trainType: 'express', occupancy: 0 },
    { trainNumber: '12650', trainName: 'Karnataka Sampark Kranti', expectedArrival: '11:30', expectedDeparture: '11:40', platform: '3', delayMinutes: 0, status: 'DEPARTED', trainType: 'superfast', occupancy: 70 },
    { trainNumber: '12802', trainName: 'Purushottam Express', expectedArrival: '12:00', expectedDeparture: '12:15', platform: '8', delayMinutes: 45, status: 'RESCHEDULED', trainType: 'superfast', occupancy: 55 },
    { trainNumber: '14055', trainName: 'Brahmputra Mail', expectedArrival: '13:00', expectedDeparture: '13:10', platform: '2', delayMinutes: 0, status: 'ON_TIME', trainType: 'express', occupancy: 82 },
  ],
};

export class RailwayAPI {
  static async getLiveStationStatus(stationCode: string): Promise<TrainStatus[]> {
    const cacheKey = `live_station_${stationCode}`;
    const cached = await cache.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }

    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 400));

    // Generate station-specific realistic data based on station code hash
    let hash = 0;
    for (let i = 0; i < stationCode.length; i++) {
      hash = ((hash << 5) - hash + stationCode.charCodeAt(i)) | 0;
    }

    const pool = TRAIN_POOLS.default;
    const count = 6 + (Math.abs(hash) % 6); // 6-12 trains
    const trains: TrainStatus[] = [];
    
    for (let i = 0; i < count && i < pool.length; i++) {
      const base = pool[i];
      const delayVar = (Math.abs(hash + i * 7) % 4 === 0) ? Math.abs(hash + i) % 60 : base.delayMinutes;
      
      trains.push({
        ...base,
        delayMinutes: delayVar,
        status: delayVar > 30 ? 'DELAYED' : delayVar > 0 ? 'DELAYED' : base.status,
        platform: String(1 + ((Math.abs(hash + i) % 8))),
        occupancy: 50 + (Math.abs(hash + i * 3) % 45),
      });
    }

    await cache.set(cacheKey, JSON.stringify(trains), 120);
    return trains;
  }

  static async getPNRStatus(pnr: string): Promise<PNRStatus> {
    const cacheKey = `pnr_${pnr}`;
    const cached = await cache.get(cacheKey);
    if (cached) {
      return JSON.parse(cached);
    }

    await new Promise((resolve) => setTimeout(resolve, 400));

    const mockData: PNRStatus = {
      pnr,
      trainNumber: '12951',
      trainName: 'Mumbai Rajdhani Express',
      dateOfJourney: new Date().toISOString().split('T')[0],
      from: 'NDLS',
      to: 'BCT',
      passengers: [
        { seat: '45', status: 'CNF', coach: 'B4' },
        { seat: '46', status: 'CNF', coach: 'B4' },
      ],
      chartPrepared: true,
    };

    await cache.set(cacheKey, JSON.stringify(mockData), 60);
    return mockData;
  }

  static async getCrowdData(stationCode: string): Promise<CrowdData> {
    const cacheKey = `crowd_${stationCode}`;
    const cached = await cache.get(cacheKey);
    if (cached) return JSON.parse(cached);

    let hash = 0;
    for (let i = 0; i < stationCode.length; i++) {
      hash = ((hash << 5) - hash + stationCode.charCodeAt(i)) | 0;
    }

    const currentHour = new Date().getHours();
    const baseCrowd = 30 + (Math.abs(hash) % 40);
    
    // Time-of-day crowd adjustment
    const timeMultiplier = 
      (currentHour >= 7 && currentHour <= 10) ? 1.4 :
      (currentHour >= 17 && currentHour <= 21) ? 1.5 :
      (currentHour >= 22 || currentHour <= 5) ? 0.3 :
      1.0;
    
    const current = Math.min(100, Math.round(baseCrowd * timeMultiplier));
    const level = current < 30 ? 'low' : current < 55 ? 'moderate' : current < 80 ? 'high' : 'very_high';

    const hourlyPrediction = [];
    for (let h = 6; h <= 23; h++) {
      const tm = (h >= 7 && h <= 10) ? 1.4 : (h >= 17 && h <= 21) ? 1.5 : (h >= 22) ? 0.3 : 1.0;
      hourlyPrediction.push({
        hour: `${h.toString().padStart(2, '0')}:00`,
        crowd: Math.min(100, Math.round(baseCrowd * tm + (Math.abs(hash + h) % 15))),
      });
    }

    const data: CrowdData = {
      current,
      level,
      hourlyPrediction,
      platformCrowd: Array.from({ length: Math.min(8, 2 + (Math.abs(hash) % 6)) }, (_, i) => ({
        platform: `${i + 1}`,
        crowd: Math.min(100, 20 + (Math.abs(hash + i * 11) % 70)),
      })),
      peakHours: ['08:00 - 10:00 AM', '06:00 - 09:00 PM'],
      bestTimeToVisit: '11:00 AM - 03:00 PM',
    };

    await cache.set(cacheKey, JSON.stringify(data), 300);
    return data;
  }

  static async getComfortZones(stationCode: string): Promise<ComfortZone[]> {
    let hash = 0;
    for (let i = 0; i < stationCode.length; i++) {
      hash = ((hash << 5) - hash + stationCode.charCodeAt(i)) | 0;
    }

    return [
      { name: 'Executive Lounge', type: 'lounge', location: 'Platform 1, 2nd Floor', available: true, acAvailable: true, pricing: '₹150/hour', capacity: 50, currentOccupancy: 20 + (Math.abs(hash) % 25) },
      { name: 'Upper Class Waiting Hall', type: 'waiting_hall', location: 'Platform 1, Ground Floor', available: true, acAvailable: true, pricing: 'Free (with AC ticket)', capacity: 100, currentOccupancy: 30 + (Math.abs(hash + 1) % 50) },
      { name: 'General Waiting Hall', type: 'waiting_hall', location: 'Main Concourse', available: true, acAvailable: false, pricing: 'Free', capacity: 200, currentOccupancy: 80 + (Math.abs(hash + 2) % 80) },
      { name: 'Quiet Zone', type: 'quiet_zone', location: 'Platform 1, Upper Level', available: true, acAvailable: true, pricing: 'Free', capacity: 30, currentOccupancy: 5 + (Math.abs(hash + 3) % 15) },
      { name: 'Food Court', type: 'food_court', location: 'Main Concourse & Platform 1', available: true, acAvailable: true, pricing: '₹50-300', capacity: 80, currentOccupancy: 25 + (Math.abs(hash + 4) % 40) },
      { name: 'Retiring Room (AC)', type: 'retiring_room', location: 'Platform 1, 1st Floor', available: (Math.abs(hash) % 3) !== 0, acAvailable: true, pricing: '₹500-1200/12hrs', capacity: 10, currentOccupancy: 3 + (Math.abs(hash + 5) % 6) },
      { name: 'Retiring Room (Non-AC)', type: 'retiring_room', location: 'Platform 1, Ground Floor', available: true, acAvailable: false, pricing: '₹250-600/12hrs', capacity: 8, currentOccupancy: 2 + (Math.abs(hash + 6) % 5) },
      { name: 'Cloak Room', type: 'cloak_room', location: 'Near Main Entrance', available: true, acAvailable: false, pricing: '₹15-30/item/day', capacity: 200, currentOccupancy: 50 + (Math.abs(hash + 7) % 100) },
      { name: 'Charging Zone', type: 'charging_zone', location: 'Platform 2, Waiting Area', available: true, acAvailable: false, pricing: 'Free', capacity: 24, currentOccupancy: 8 + (Math.abs(hash + 8) % 12) },
    ];
  }

  static async getNearbyHotels(stationCode: string): Promise<NearbyHotel[]> {
    let hash = 0;
    for (let i = 0; i < stationCode.length; i++) {
      hash = ((hash << 5) - hash + stationCode.charCodeAt(i)) | 0;
    }

    return [
      { name: 'Railway Retiring Room', rating: 3.5, distance: 'Inside Station', priceRange: '₹500-1200', type: 'retiring_room', phone: '139', amenities: ['AC', 'Bedding', 'Locker', '24hr Checkout'], imageQuery: 'railway retiring room india' },
      { name: 'Hotel Grand Palace', rating: 4.2, distance: '0.3 km', priceRange: '₹2500-4500', type: 'premium', phone: '+91 98765 43210', amenities: ['WiFi', 'AC', 'Restaurant', 'Room Service', 'Parking'], imageQuery: 'premium hotel near railway station india' },
      { name: 'Station View Inn', rating: 3.8, distance: '0.5 km', priceRange: '₹1200-2000', type: 'budget', phone: '+91 98765 43211', amenities: ['WiFi', 'AC', 'TV', 'Hot Water'], imageQuery: 'budget hotel india' },
      { name: 'Yatri Niwas', rating: 3.2, distance: '0.2 km', priceRange: '₹300-800', type: 'dharamshala', phone: '+91 98765 43212', amenities: ['Fan', 'Shared Bathroom', 'Locker'], imageQuery: 'dharamshala guest house india' },
      { name: 'Comfort Suites', rating: 4.5, distance: '1.0 km', priceRange: '₹3500-6000', type: 'premium', phone: '+91 98765 43213', amenities: ['WiFi', 'AC', 'Gym', 'Pool', 'Restaurant', 'Spa'], imageQuery: 'luxury hotel india' },
      { name: 'Lodge Krishna', rating: 3.0, distance: '0.4 km', priceRange: '₹600-1000', type: 'budget', phone: '+91 98765 43214', amenities: ['Fan', 'TV', 'Attached Bath'], imageQuery: 'budget lodge india' },
    ];
  }
}
