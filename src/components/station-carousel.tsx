'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Users, Star } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { PremiumStation } from '@/lib/search-engine';

interface StationImageEntry {
  name: string;
  wiki: string;
  image: string;
}

export function StationCarousel() {
  const [stations, setStations] = useState<PremiumStation[]>([]);
  const [imageMap, setImageMap] = useState<Record<string, StationImageEntry>>({});

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [stationsRes, imagesRes] = await Promise.all([
          fetch('/data/top500_stations.json'),
          fetch('/data/station_images.json'),
        ]);
        const stationsData = await stationsRes.json();
        const imagesData = await imagesRes.json();
        setStations(stationsData.slice(0, 15));
        setImageMap(imagesData);
      } catch (e) {
        console.error(e);
      }
    };
    fetchData();
  }, []);

  if (stations.length === 0) return null;

  // Deterministic fallback for stations not in curated dataset
  function getFallbackImage(code: string): string {
    const pool = [
      'photo-1555854877-bab0e564b8d5',
      'photo-1474487548417-781cb71495f3',
      'photo-1532105956626-9569c03602f6',
      'photo-1515165562839-978bbcf18277',
      'photo-1580674684081-7617fbf3d745',
      'photo-1506905925346-21bda4d32df4',
      'photo-1449824913935-59a10b8d2000',
      'photo-1477959858617-67f85cf4f1df',
      'photo-1480714378408-67cf0d13bc1b',
      'photo-1444723121867-7a241cacace9',
      'photo-1496568816309-51d7c20e3b21',
      'photo-1518391846015-55a9cc003b25',
      'photo-1485871981521-5b1fd3805eee',
      'photo-1486325212027-8081e485255e',
      'photo-1514924013411-cbf25faa35bb',
    ];
    let hash = 0;
    for (let i = 0; i < code.length; i++) {
      hash = ((hash << 5) - hash + code.charCodeAt(i)) | 0;
    }
    return `https://images.unsplash.com/${pool[Math.abs(hash) % pool.length]}?auto=format&fit=crop&q=80&w=800`;
  }

  function getImageForStation(code: string): string {
    if (imageMap[code]) return imageMap[code].image;
    return getFallbackImage(code);
  }

  return (
    <div className="w-full py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end mb-8">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">Premium Hubs</h2>
          <p className="text-zinc-500 mt-2">Explore the most popular and connected stations.</p>
        </div>
        <Link href="/hubs" className="text-emerald-600 font-medium hover:text-emerald-700 hidden sm:block">
          View all hubs &rarr;
        </Link>
      </div>

      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {stations.map((station) => (
            <CarouselItem key={station.code} className="pl-4 md:basis-1/2 lg:basis-1/3">
              <Link href={`/station/${station.code.toLowerCase()}`}>
                <Card className="overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer rounded-3xl bg-white dark:bg-zinc-900">
                  <div className="relative h-48 overflow-hidden w-full">
                    <Image 
                      src={getImageForStation(station.code)}
                      alt={station.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <div className="flex justify-between items-end">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="bg-emerald-500 text-white text-xs font-bold px-2 py-0.5 rounded-sm">
                              {station.code}
                            </span>
                            {station.featured && (
                              <span className="bg-amber-500 text-white text-xs font-bold px-2 py-0.5 rounded-sm flex items-center gap-1">
                                <Star className="h-3 w-3" /> Premium
                              </span>
                            )}
                          </div>
                          <h3 className="font-bold text-lg leading-tight truncate w-48">{station.name}</h3>
                        </div>
                      </div>
                    </div>
                  </div>
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400">
                      <div className="flex items-center gap-1">
                        <MapPin className="h-4 w-4" />
                        {station.city}
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {station.popularity}% Activity
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="hidden sm:block">
          <CarouselPrevious className="-left-4 bg-white/80 dark:bg-zinc-800/80 backdrop-blur-md border-zinc-200 dark:border-zinc-700 hover:bg-white dark:hover:bg-zinc-800" />
          <CarouselNext className="-right-4 bg-white/80 dark:bg-zinc-800/80 backdrop-blur-md border-zinc-200 dark:border-zinc-700 hover:bg-white dark:hover:bg-zinc-800" />
        </div>
      </Carousel>
    </div>
  );
}
