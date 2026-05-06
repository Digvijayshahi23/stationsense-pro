import Link from 'next/link';
import Image from 'next/image';
import fs from 'fs';
import path from 'path';
import { searchEngine } from '@/lib/search-engine';
import { Badge } from '@/components/ui/badge';
import { MapPin, Users, Star, Train } from 'lucide-react';

interface StationImageEntry {
  name: string;
  wiki: string;
  image: string;
}

function loadImageMap(): Record<string, StationImageEntry> {
  try {
    const filePath = path.join(process.cwd(), 'public', 'data', 'station_images.json');
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
  } catch {
    return {};
  }
}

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
    'photo-1502602898657-3e91760cbb34',
    'photo-1513635269975-59663e0ac1ad',
    'photo-1494522855154-9297ac14b55f',
    'photo-1519681393784-d120267933ba',
    'photo-1464822759023-fed622ff2c3b',
  ];
  let hash = 0;
  for (let i = 0; i < code.length; i++) {
    hash = ((hash << 5) - hash + code.charCodeAt(i)) | 0;
  }
  return `https://images.unsplash.com/${pool[Math.abs(hash) % pool.length]}?auto=format&fit=crop&q=80&w=800`;
}

export default function HubsPage() {
  const premiumStations = searchEngine.getTop500();
  const imageMap = loadImageMap();

  function getImageForStation(code: string): string {
    if (imageMap[code]) return imageMap[code].image;
    return getFallbackImage(code);
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-white">
            Top Railway Hubs
          </h1>
          <p className="text-zinc-500 max-w-2xl mx-auto">
            Explore India&apos;s most popular and well-connected railway stations. Each hub offers complete station intelligence, live updates, and traveler assistance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {premiumStations.slice(0, 30).map((station) => (
            <Link key={station.code} href={`/station/${station.code.toLowerCase()}`}>
              <div className="group bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-xl transition-all duration-300">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image
                    src={getImageForStation(station.code)}
                    alt={station.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    unoptimized
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <Badge className="bg-emerald-600 text-white border-none font-bold text-xs">
                      {station.code}
                    </Badge>
                    {station.featured && (
                      <Badge className="bg-amber-500 text-white border-none text-xs flex items-center gap-1">
                        <Star className="h-3 w-3" /> Premium
                      </Badge>
                    )}
                  </div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="font-bold text-xl text-white leading-tight truncate">{station.name}</h3>
                  </div>
                </div>
                <div className="p-4 space-y-2">
                  <div className="flex items-center justify-between text-sm text-zinc-500 dark:text-zinc-400">
                    <span className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-emerald-500" /> {station.city}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Train className="h-4 w-4" /> {station.platforms} platforms
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-zinc-400">Zone: {station.zone}</span>
                    <span className="flex items-center gap-1 text-emerald-600 font-medium">
                      <Users className="h-4 w-4" /> {station.popularity}%
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
