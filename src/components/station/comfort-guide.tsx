'use client';

import { Sofa, Volume2, BedDouble, UtensilsCrossed, BatteryCharging, Lock, Snowflake, Fan, CheckCircle2 } from 'lucide-react';

const COMFORT_ZONES = [
  { name: 'Executive Lounge', icon: Sofa, location: 'Platform 1, 2nd Floor', available: true, ac: true, price: '₹150/hour', features: ['WiFi', 'Coffee', 'TV', 'Charging'] },
  { name: 'AC Waiting Hall', icon: Snowflake, location: 'Platform 1, Ground Floor', available: true, ac: true, price: 'Free (AC ticket)', features: ['AC', 'Seating', 'Charging', 'Clean'] },
  { name: 'General Waiting Hall', icon: Fan, location: 'Main Concourse', available: true, ac: false, price: 'Free', features: ['Fan', 'Seating', 'Water'] },
  { name: 'Quiet Zone', icon: Volume2, location: 'Platform 1, Upper Level', available: true, ac: true, price: 'Free', features: ['Silent', 'Charging', 'Dim Lighting'] },
  { name: 'Food Court', icon: UtensilsCrossed, location: 'Concourse & Platform 1', available: true, ac: true, price: '₹50-300', features: ['Veg & Non-Veg', 'IRCTC verified'] },
  { name: 'Retiring Room (AC)', icon: BedDouble, location: 'Platform 1, 1st Floor', available: true, ac: true, price: '₹500-1200/12hrs', features: ['Bed', 'Towels', 'Locker', '24hr checkout'] },
  { name: 'Charging Zone', icon: BatteryCharging, location: 'Platform 2, Waiting Area', available: true, ac: false, price: 'Free', features: ['12 ports', 'Fast charging', 'USB & Plug'] },
  { name: 'Cloak Room', icon: Lock, location: 'Near Main Entrance', available: true, ac: false, price: '₹15-30/item/day', features: ['Secure', 'CCTV', '24/7 open'] },
];

export function ComfortGuide() {
  return (
    <div className="space-y-3">
      {COMFORT_ZONES.map((zone, i) => (
        <div
          key={i}
          className="card-premium rounded-2xl p-4 flex items-start gap-4"
        >
          <div className="bg-gradient-to-br from-purple-500 to-violet-600 p-2.5 rounded-xl text-white shrink-0">
            <zone.icon className="h-5 w-5" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-1">
              <h4 className="font-bold text-sm text-stone-900 dark:text-white">{zone.name}</h4>
              <span className="text-xs font-bold text-green-600 flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> Available
              </span>
            </div>
            <p className="text-[11px] text-stone-500 mb-2">{zone.location} • {zone.ac ? '❄️ AC' : '🌀 Fan'} • {zone.price}</p>
            <div className="flex flex-wrap gap-1">
              {zone.features.map((f) => (
                <span key={f} className="text-[10px] bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-400 px-2 py-0.5 rounded-md font-medium">
                  {f}
                </span>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
