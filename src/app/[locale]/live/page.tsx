'use client';

import { use, useState } from 'react';
import { motion } from 'framer-motion';
import { Radio, Search, MapPin, Zap, Train, Clock } from 'lucide-react';
import { PremiumCard } from '@/components/ui/PremiumCard';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';

export default function LiveIntelligencePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  const [stationQuery, setStationQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (stationQuery) {
      router.push(`/${locale}/stations/${stationQuery.toUpperCase()}`);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-black pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-green-500/10 text-green-600 px-4 py-1.5 rounded-full text-sm font-bold mb-4"
          >
            <Radio className="h-4 w-4 animate-pulse" /> Live Station Intelligence
          </motion.div>
          <h1 className="font-heading text-5xl md:text-7xl font-black tracking-tight mb-6 text-stone-900 dark:text-white">
            Real-Time Rails
          </h1>
          <p className="text-stone-500 text-xl font-medium max-w-2xl mx-auto">
            Instant arrivals, departures, platform updates, and crowd status for every hub in India.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Quick Search Card */}
          <PremiumCard className="p-10 flex flex-col justify-center">
            <h2 className="text-3xl font-black mb-6 flex items-center gap-3">
              <MapPin className="text-primary w-8 h-8" /> Station Search
            </h2>
            <form onSubmit={handleSearch} className="space-y-4">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-6 h-6" />
                <input 
                  type="text"
                  placeholder="NDLS, CSMT, SBC..."
                  className="w-full bg-stone-100 dark:bg-white/5 border-none rounded-2xl h-16 pl-14 pr-4 text-2xl font-black placeholder:text-stone-300 focus:ring-2 focus:ring-primary/50 transition-all uppercase"
                  value={stationQuery}
                  onChange={(e) => setStationQuery(e.target.value)}
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-primary text-white h-16 rounded-2xl font-black text-xl shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all"
              >
                Track Live Status
              </button>
            </form>
          </PremiumCard>

          {/* Feature Grid */}
          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: Train, label: 'Train Delays', desc: 'Real-time delta tracking', color: 'bg-amber-500' },
              { icon: Zap, label: 'Platform Info', desc: 'Instant Pf updates', color: 'bg-blue-500' },
              { icon: Clock, label: 'Schedule', desc: 'Current vs Expected', color: 'bg-purple-500' },
              { icon: Radio, label: 'Crowd Flow', desc: 'Hub congestion data', color: 'bg-green-500' }
            ].map((feature, i) => (
              <PremiumCard key={i} className="p-6">
                <div className={`${feature.color} w-10 h-10 rounded-xl flex items-center justify-center mb-4 text-white shadow-lg`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="font-black text-lg mb-1">{feature.label}</h3>
                <p className="text-xs text-stone-500 font-bold uppercase tracking-widest">{feature.desc}</p>
              </PremiumCard>
            ))}
          </div>
        </div>

        {/* Global Live Feed Simulator */}
        <PremiumCard className="p-8">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black flex items-center gap-2">
              <Zap className="text-primary w-5 h-5" /> Nationwide Live Feed
            </h3>
            <span className="text-xs font-bold text-stone-400 uppercase tracking-tighter">Updating every 5s</span>
          </div>
          <div className="space-y-4">
            {[
              { station: 'NDLS', status: 'ON TIME', train: 'Vande Bharat 22436', time: '14:20' },
              { station: 'CSMT', status: 'DELAYED', train: 'Deccan Queen 12124', time: '14:35 (+15m)' },
              { station: 'MAS', status: 'BOARDING', train: 'Coromandel 12841', time: '14:40' }
            ].map((feed, i) => (
              <div key={i} className="flex items-center justify-between p-4 bg-stone-100 dark:bg-white/5 rounded-2xl border-l-4 border-green-500">
                <div className="flex items-center gap-4">
                  <div className="font-black text-primary">{feed.station}</div>
                  <div className="text-sm font-bold text-stone-700 dark:text-stone-300">{feed.train}</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-sm font-black">{feed.time}</div>
                  <Badge className="bg-green-500/10 text-green-600 border-none">{feed.status}</Badge>
                </div>
              </div>
            ))}
          </div>
        </PremiumCard>
      </div>
    </div>
  );
}
