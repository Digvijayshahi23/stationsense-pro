'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { MapPin, Users, Star, Train, Zap } from 'lucide-react';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import type { PremiumStation } from '@/lib/search-engine';

function StationCard({ station, index }: { station: PremiumStation; index: number }) {
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch(`/api/station-images/${station.code}?name=${encodeURIComponent(station.name)}`)
      .then(res => res.json())
      .then(data => {
        if (data.exterior) {
          setImgSrc(data.exterior);
        } else {
          setError(true);
        }
      })
      .catch(() => setError(true));
  }, [station.code, station.name]);

  // Fallback to a high-quality deterministic unsplash image if API fails
  const fallbackUrl = `https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&q=80&w=800&sig=${station.code}`;
  const finalSrc = error || !imgSrc ? (error ? fallbackUrl : null) : imgSrc;

  return (
    <Link href={`/station/${station.code.toLowerCase()}`}>
      <motion.div
        whileHover={{ y: -6, scale: 1.02 }}
        className="card-premium rounded-[2rem] overflow-hidden cursor-pointer group h-full flex flex-col border border-white/10 shadow-2xl relative"
      >
        <div className="relative h-64 overflow-hidden bg-stone-900">
          {(!imgSrc && !error) && (
            <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-stone-800 to-stone-900" />
          )}
          
          {finalSrc && (
            <Image 
              src={finalSrc} 
              alt={station.name} 
              fill 
              priority={index < 4}
              className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out brightness-[0.85] group-hover:brightness-100" 
              unoptimized={false}
              onError={() => setError(true)}
            />
          )}

          {/* Cinematic Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-transparent" />
          
          <div className="absolute top-4 left-4 flex gap-2">
            <span className="bg-white/10 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full border border-white/20 shadow-xl">{station.code}</span>
            {station.featured && (
              <span className="bg-amber-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-full flex items-center gap-1 shadow-xl">
                <Star className="h-2.5 w-2.5 fill-current" /> Premium
              </span>
            )}
          </div>
          
          <div className="absolute bottom-5 left-5 right-5">
            <span className="text-[10px] font-bold text-green-400 uppercase tracking-widest mb-1 block">{station.zone} Zone</span>
            <h3 className="font-heading text-2xl font-bold text-white leading-tight drop-shadow-md">{station.name}</h3>
          </div>
        </div>
        
        <div className="p-5 bg-white dark:bg-stone-900/50 backdrop-blur-sm flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400 mt-auto border-t border-white/5">
          <span className="flex items-center gap-1.5 font-medium"><MapPin className="h-3.5 w-3.5 text-green-500" /> {station.city}</span>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5"><Train className="h-3.5 w-3.5" /> {station.platforms} PLF</span>
            <span className="flex items-center gap-1.5 text-green-600 dark:text-green-400 font-bold bg-green-500/10 px-2 py-0.5 rounded-md"><Zap className="h-3.5 w-3.5" /> {station.popularity}%</span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export function StationCarousel() {
  const [stations, setStations] = useState<PremiumStation[]>([]);

  useEffect(() => {
    fetch('/data/top500_stations.json')
      .then(r => r.json())
      .then(s => setStations(s.slice(0, 15)))
      .catch(console.error);
  }, []);

  if (!stations.length) return null;

  return (
    <section className="w-full py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <span className="text-xs font-bold text-green-600 uppercase tracking-[0.2em] mb-2 block">Explore India</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-stone-900 dark:text-white">Premium Hubs</h2>
          <p className="text-stone-500 mt-2">India&apos;s most connected and popular railway stations.</p>
        </div>
        <Link href="/hubs" className="text-green-600 font-semibold hover:text-green-700 hidden sm:flex items-center gap-1 text-sm">
          View all <span>&rarr;</span>
        </Link>
      </div>

      <Carousel opts={{ align: "start", loop: true }} className="w-full">
        <CarouselContent className="-ml-4">
          {stations.map((station, index) => (
            <CarouselItem key={station.code} className="pl-4 md:basis-1/2 lg:basis-1/3">
              <StationCard station={station} index={index} />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="hidden sm:block">
          <CarouselPrevious className="-left-4 bg-white/90 dark:bg-stone-800/90 backdrop-blur-md border-stone-200 dark:border-stone-700 shadow-lg" />
          <CarouselNext className="-right-4 bg-white/90 dark:bg-stone-800/90 backdrop-blur-md border-stone-200 dark:border-stone-700 shadow-lg" />
        </div>
      </Carousel>
    </section>
  );
}
