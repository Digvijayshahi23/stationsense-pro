'use client';

import { motion } from 'framer-motion';
import { Hotel, MapPin, Star, ExternalLink, Car, TrainFront } from 'lucide-react';
import { NearbyHotel } from '@/lib/railway-api';

interface NearbyWidgetProps {
  hotels: NearbyHotel[];
  stationCode: string;
}

export function NearbyWidget({ hotels, stationCode }: NearbyWidgetProps) {
  return (
    <div className="bg-white/5 backdrop-blur-3xl rounded-[32px] border border-white/10 p-6 w-full space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Hotel className="h-4 w-4 text-blue-500" /> Nearby Ecosystem
        </h3>
        <a 
          href={`https://www.google.com/maps?q=${stationCode}+railway+station+surroundings&z=16`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] font-black text-primary uppercase flex items-center gap-1 hover:underline"
        >
          Open Maps <ExternalLink className="h-3 w-3" />
        </a>
      </div>

      <div className="space-y-4">
        {hotels.slice(0, 3).map((hotel, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }}
            className="bg-white/5 p-4 rounded-[24px] border border-white/5 group hover:bg-white/10 transition-all cursor-pointer"
          >
            <div className="flex justify-between items-start">
              <div>
                <h4 className="font-black text-white text-sm mb-1">{hotel.name}</h4>
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="h-3 w-3 fill-current" />
                    <span className="text-[10px] font-black">{hotel.rating}</span>
                  </div>
                  <span className="text-[10px] text-stone-500 font-bold uppercase">{hotel.distance} away</span>
                </div>
              </div>
              <div className="text-right">
                <span className="text-[10px] font-black text-primary uppercase tracking-widest">{hotel.priceRange}</span>
                <p className="text-[9px] text-stone-600 font-bold">PER NIGHT</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
        <div className="p-4 bg-white/5 rounded-2xl flex flex-col items-center gap-2">
          <Car className="h-5 w-5 text-stone-400" />
          <span className="text-[10px] font-black text-stone-500 uppercase">Taxi Stands</span>
        </div>
        <div className="p-4 bg-white/5 rounded-2xl flex flex-col items-center gap-2">
          <TrainFront className="h-5 w-5 text-stone-400" />
          <span className="text-[10px] font-black text-stone-500 uppercase">Metro Access</span>
        </div>
      </div>
    </div>
  );
}
