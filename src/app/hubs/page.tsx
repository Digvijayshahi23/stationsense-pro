import Link from 'next/link';
import Image from 'next/image';
import { searchEngine } from '@/lib/search-engine';
import { Badge } from '@/components/ui/badge';
import { MapPin, Users, Star, Train } from 'lucide-react';

export default function HubsPage() {
  const premiumStations = searchEngine.getTop500();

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
                    src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=800"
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
