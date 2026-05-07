'use client';

import Image from 'next/image';
import { Hotel, CarTaxiFront, Star, MapPin, Phone, ExternalLink } from 'lucide-react';

const HOTELS = [
  { name: 'Railway Retiring Room', rating: 3.5, distance: 'Inside Station', price: '₹500-1200', type: 'retiring_room', phone: '139', amenities: ['AC', 'Bedding', 'Locker'], image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&q=80&w=400' },
  { name: 'Hotel Grand Palace', rating: 4.2, distance: '0.3 km', price: '₹2500-4500', type: 'premium', phone: '+91 98765 43210', amenities: ['WiFi', 'Restaurant', 'Parking'], image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400' },
  { name: 'Station View Inn', rating: 3.8, distance: '0.5 km', price: '₹1200-2000', type: 'budget', phone: '+91 98765 43211', amenities: ['WiFi', 'AC', 'TV'], image: 'https://images.unsplash.com/photo-1522771731515-38b4dfa52f9a?auto=format&fit=crop&q=80&w=400' },
  { name: 'Yatri Niwas', rating: 3.2, distance: '0.2 km', price: '₹300-800', type: 'dharamshala', phone: '+91 98765 43212', amenities: ['Fan', 'Shared Bath'], image: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=400' },
  { name: 'Comfort Suites', rating: 4.5, distance: '1.0 km', price: '₹3500-6000', type: 'premium', phone: '+91 98765 43213', amenities: ['Pool', 'Gym', 'Spa'], image: 'https://images.unsplash.com/photo-1551882547-ff40c0d582af?auto=format&fit=crop&q=80&w=400' },
];

const TYPE_BADGES: Record<string, { label: string; color: string }> = {
  premium: { label: 'Premium', color: 'bg-amber-100 text-amber-700' },
  budget: { label: 'Budget', color: 'bg-green-100 text-green-700' },
  dharamshala: { label: 'Dharamshala', color: 'bg-blue-100 text-blue-700' },
  retiring_room: { label: 'Railway', color: 'bg-purple-100 text-purple-700' },
};

export function HotelsTransport() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-lg font-bold text-stone-900 dark:text-white flex items-center gap-2 mb-4">
          <Hotel className="h-5 w-5 text-amber-500" /> Nearby Stays
        </h3>
        <div className="space-y-3">
          {HOTELS.map((hotel, i) => {
            const badge = TYPE_BADGES[hotel.type] || TYPE_BADGES.budget;
            return (
              <div key={i} className="card-premium rounded-2xl p-4 flex flex-col sm:flex-row gap-4">
                <div className="relative w-full sm:w-28 h-32 sm:h-28 shrink-0 rounded-xl overflow-hidden">
                  <Image src={hotel.image} alt={hotel.name} fill className="object-cover" unoptimized />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-bold text-sm text-stone-900 dark:text-white truncate">{hotel.name}</h4>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${badge.color} shrink-0`}>{badge.label}</span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-stone-500 mb-2">
                        <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {hotel.distance}</span>
                        <span className="flex items-center gap-1"><Star className="h-3 w-3 text-amber-500" /> {hotel.rating}</span>
                        <span className="font-semibold text-stone-700 dark:text-stone-300">{hotel.price}</span>
                      </div>
                    </div>
                    <a href={`tel:${hotel.phone}`} className="p-2 rounded-xl bg-green-50 dark:bg-green-900/20 text-green-600 hover:bg-green-100 transition-colors shrink-0 ml-2" aria-label={`Call ${hotel.name}`}>
                      <Phone className="h-4 w-4" />
                    </a>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {hotel.amenities.map((a) => (
                      <span key={a} className="text-[10px] bg-stone-100 dark:bg-stone-800 text-stone-500 px-2 py-0.5 rounded-md">{a}</span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <h3 className="text-lg font-bold text-stone-900 dark:text-white flex items-center gap-2 mb-4">
          <CarTaxiFront className="h-5 w-5 text-amber-500" /> Transport
        </h3>
        <div className="card-premium rounded-2xl p-4 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-stone-600 dark:text-stone-400">
            <p>🚕 Prepaid Taxi — Gate 1</p>
            <p>🛺 Auto Rickshaws — Gate 2 & 3</p>
            <p>🚌 City Bus — 200m from Gate</p>
            <p>🚇 Metro — Connected</p>
          </div>
          <div className="border-t border-stone-200 dark:border-stone-800 pt-3 flex gap-2">
            {[
              { name: 'Uber', link: 'https://www.uber.com', color: 'bg-black text-white' },
              { name: 'Ola', link: 'https://www.olacabs.com', color: 'bg-green-600 text-white' },
              { name: 'Rapido', link: 'https://www.rapido.bike', color: 'bg-amber-500 text-white' },
            ].map((t) => (
              <a key={t.name} href={t.link} target="_blank" rel="noopener noreferrer" className={`${t.color} px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-1.5 hover:opacity-90`}>
                {t.name} <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
