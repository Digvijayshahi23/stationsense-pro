'use client';

import { useEffect, useState } from 'react';
import { Link } from '@/i18n/routing';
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
        if (data.exterior) setImgSrc(data.exterior);
        else if (data.hero) setImgSrc(data.hero);
        else if (data.card) setImgSrc(data.card);
        else setError(true);
      })
      .catch(() => setError(true));
  }, [station.code, station.name]);

  const seed = station.code.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
  const fallbackUrl = `https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&q=80&w=800&sig=${seed}`;
  const finalSrc = error || !imgSrc ? (error ? fallbackUrl : null) : imgSrc;

  return (
    <Link href={`/station/${station.code.toLowerCase()}`}>
      <motion.div
        whileHover={{ y: -8, scale: 1.02 }}
        className="card-premium rounded-[2.5rem] overflow-hidden cursor-pointer group h-full flex flex-col border border-white/5 shadow-2xl relative bg-stone-950"
      >
        <div className="relative h-64 overflow-hidden">
          {(!imgSrc && !error) && (
            <div className="absolute inset-0 animate-shimmer bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900 bg-[length:200%_100%]" />
          )}

          {finalSrc && (
            <Image
              src={finalSrc}
              alt={station.name}
              fill
              priority={index < 4}
              className="object-cover group-hover:scale-110 transition-transform duration-1000 ease-out brightness-[0.9] group-hover:brightness-110"
              onError={() => setError(true)}
            />
          )}

          {/* Cinematic Premium Overlays */}
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/20 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-700" />
          <div className="absolute inset-0 bg-gradient-to-b from-stone-950/40 via-transparent to-transparent opacity-60" />

          {/* Metadata Badges */}
          <div className="absolute top-5 left-5 flex gap-2">
            <div className="bg-white/10 backdrop-blur-xl text-white text-[10px] font-bold px-3.5 py-1.5 rounded-full border border-white/20 shadow-2xl flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              {station.code}
            </div>
            {station.featured && (
              <div className="bg-amber-500/90 backdrop-blur-md text-white text-[10px] font-bold px-3.5 py-1.5 rounded-full flex items-center gap-1.5 shadow-2xl">
                <Star className="h-2.5 w-2.5 fill-current" /> ELITE HUB
              </div>
            )}
          </div>

          {/* Station Identity */}
          <div className="absolute bottom-6 left-6 right-6">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] font-bold text-green-400 uppercase tracking-[0.3em]">{station.zone}</span>
              <div className="w-1 h-1 rounded-full bg-white/30" />
              <span className="text-[10px] font-bold text-white/60 uppercase tracking-[0.3em]">Division</span>
            </div>
            <h3 className="font-heading text-2xl font-bold text-white leading-tight drop-shadow-2xl group-hover:text-green-50 tracking-tight">{station.name}</h3>
          </div>
        </div>

        {/* Bottom Interaction Bar */}
        <div className="p-6 bg-stone-900/40 backdrop-blur-xl flex items-center justify-between text-[11px] text-white/50 mt-auto border-t border-white/5 group-hover:bg-stone-900/60 transition-colors duration-500">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-green-500/10">
              <MapPin className="h-3.5 w-3.5 text-green-500" />
            </div>
            <span className="font-semibold text-white/80">{station.city}</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-[9px] uppercase tracking-tighter opacity-60">Platforms</span>
              <span className="font-bold text-white/90 flex items-center gap-1">
                <Train className="h-3 w-3" /> {station.platforms}
              </span>
            </div>
            <div className="flex flex-col items-end">
              <span className="text-[9px] uppercase tracking-tighter opacity-60">Popularity</span>
              <span className="font-bold text-green-400 flex items-center gap-1">
                <Zap className="h-3 w-3 fill-current" /> {station.popularity}%
              </span>
            </div>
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
