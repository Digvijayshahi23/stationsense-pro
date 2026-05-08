'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Search, MapPin, Train, Shield, Zap, Sparkles, Star } from 'lucide-react';
import type { PremiumStation } from '@/lib/search-engine';

function StationCard({ station, index }: { station: PremiumStation, index: number }) {
  const [imgSrc, setImgSrc] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/station-images/${station.code}?name=${encodeURIComponent(station.name)}`)
      .then(res => res.json())
      .then(data => setImgSrc(data.exterior))
      .catch(() => {});
  }, [station.code, station.name]);

  return (
    <Link href={`/station/${station.code.toLowerCase()}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index > 20 ? 0 : index * 0.05 }}
        className="card-premium rounded-3xl overflow-hidden cursor-pointer group h-full flex flex-col"
      >
        <div className="relative h-48 overflow-hidden bg-stone-900">
          {!imgSrc && <div className="absolute inset-0 animate-pulse bg-stone-800" />}
          {imgSrc && (
            <Image 
              src={imgSrc} 
              alt={station.name} 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-500" 
              unoptimized 
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-900/30 to-transparent" />
          <div className="absolute top-3 left-3 flex gap-1.5">
            <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-lg">{station.code}</span>
          </div>
          <div className="absolute bottom-3 left-3 right-3">
            <h3 className="font-bold text-lg text-white leading-tight truncate mb-0.5">{station.name}</h3>
            <p className="text-stone-300 text-xs flex items-center gap-1"><MapPin className="h-3 w-3" /> {station.city}, Zone {station.zone}</p>
          </div>
        </div>
        <div className="p-4 flex items-center justify-between text-xs text-stone-500 dark:text-stone-400 mt-auto border-t border-stone-100 dark:border-stone-800">
          <span className="flex items-center gap-1.5"><Train className="h-3.5 w-3.5" /> {station.platforms} Platforms</span>
          <span className="flex items-center gap-1.5 text-green-600 font-bold"><Zap className="h-3.5 w-3.5" /> {station.popularity}% Popularity</span>
        </div>
      </motion.div>
    </Link>
  );
}

export default function HubsPage() {
  const [stations, setStations] = useState<PremiumStation[]>([]);
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetch('/data/top500_stations.json')
      .then(r => r.json())
      .then(data => setStations(data))
      .catch(console.error);
  }, []);

  const filteredStations = stations.filter(s => 
    s.name.toLowerCase().includes(search.toLowerCase()) || 
    s.city.toLowerCase().includes(search.toLowerCase()) ||
    s.code.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#fdfbf7] dark:bg-[#0c0a09] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Star className="h-4 w-4" /> Premium Network
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-stone-900 dark:text-white">
            India&apos;s Premium Hubs
          </h1>
          <p className="text-stone-500 text-lg mb-8">
            Explore the top 500 most connected and busiest railway stations across the country.
          </p>
          
          {/* Search */}
          <div className="relative max-w-xl mx-auto">
            <div className="relative flex items-center bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 p-2 rounded-2xl shadow-sm focus-within:ring-2 focus-within:ring-green-500/20 transition-all">
              <Search className="h-5 w-5 text-stone-400 ml-3 shrink-0" />
              <input
                type="text"
                placeholder="Search hubs by name, city, or code..."
                className="border-0 bg-transparent text-base h-12 w-full placeholder:text-stone-400 text-stone-900 dark:text-white focus:outline-none px-3"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredStations.map((station, i) => (
            <StationCard key={station.code} station={station} index={i} />
          ))}
        </div>

        {filteredStations.length === 0 && (
          <div className="text-center py-20">
            <MapPin className="h-12 w-12 text-stone-300 mx-auto mb-4" />
            <p className="text-stone-500 text-lg">No premium hubs found matching &quot;{search}&quot;</p>
          </div>
        )}
      </div>
    </div>
  );
}
