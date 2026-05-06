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

export function StationCarousel() {
  const [stations, setStations] = useState<PremiumStation[]>([]);

  useEffect(() => {
    // In a real app, fetch from API. We'll use a local import or mock fetch for now.
    // For simplicity, we can fetch from a new endpoint or just use static data
    const fetchStations = async () => {
      try {
        const res = await fetch('/data/top500_stations.json');
        const data = await res.json();
        setStations(data.slice(0, 15)); // Show top 15 in carousel
      } catch (e) {
        console.error(e);
      }
    };
    fetchStations();
  }, []);

  if (stations.length === 0) return null;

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
                    {/* Fallback image logic will be implemented in detail page, using static placeholder here */}
                    <Image 
                      src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=800"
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
