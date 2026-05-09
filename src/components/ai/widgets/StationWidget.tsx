'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { MapPin, Users, Train, Star } from 'lucide-react';
import { Station } from '@/lib/station-data';
import { CrowdData } from '@/lib/railway-api';
import { useEffect, useState } from 'react';

interface StationWidgetProps {
  station: Station;
  crowd: CrowdData;
}

export function StationWidget({ station, crowd }: StationWidgetProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/station-image/${station.code}`)
      .then(res => res.json())
      .then(data => setImageUrl(data.url))
      .catch(() => setImageUrl('https://images.unsplash.com/photo-1590644365607-1c5a519a7a37?auto=format&fit=crop&q=80&w=1200'));
  }, [station]);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white/5 backdrop-blur-3xl rounded-[32px] overflow-hidden border border-white/10 shadow-2xl w-full"
    >
      <div className="relative h-40 w-full bg-stone-900">
        {imageUrl ? (
          <Image src={imageUrl} alt={station.name} fill className="object-cover" />
        ) : (
          <div className="h-full w-full animate-pulse bg-stone-800" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        <div className="absolute bottom-4 left-6">
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-primary text-white text-[10px] font-black px-2 py-0.5 rounded-lg tracking-widest">{station.code}</span>
            <span className="text-white/60 text-[10px] font-bold uppercase tracking-widest">Zone: {station.zone}</span>
          </div>
          <h3 className="text-2xl font-black text-white tracking-tighter">{station.name}</h3>
        </div>
      </div>
      
      <div className="p-6 space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-stone-500 font-black uppercase tracking-widest">Crowd Level</span>
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-primary" />
              <span className={`text-sm font-black ${
                crowd.level === 'low' ? 'text-green-500' : 
                crowd.level === 'moderate' ? 'text-amber-500' : 'text-red-500'
              }`}>
                {crowd.level.toUpperCase()} ({crowd.current}%)
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-[10px] text-stone-500 font-black uppercase tracking-widest">Platforms</span>
            <div className="flex items-center gap-2">
              <Train className="h-4 w-4 text-blue-500" />
              <span className="text-sm font-black text-white">{station.platforms} Tracks</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-4 border-t border-white/5">
          <MapPin className="h-4 w-4 text-stone-500" />
          <span className="text-xs font-bold text-stone-400">{station.city}, {station.state}</span>
        </div>
      </div>
    </motion.div>
  );
}
