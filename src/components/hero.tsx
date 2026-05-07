'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mic, MapPin, ArrowRight, Train, Users, Shield, Zap, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useStationSenseStore } from '@/lib/store';

interface SearchResult {
  code: string;
  name: string;
  city: string;
  zone: string;
  platforms: number;
  isPremium: boolean;
}

const TRENDING_STATIONS = [
  { code: 'NDLS', name: 'New Delhi' },
  { code: 'CSMT', name: 'Mumbai CST' },
  { code: 'SBC', name: 'Bengaluru' },
  { code: 'HWH', name: 'Howrah' },
  { code: 'MAS', name: 'Chennai' },
];

const LIVE_STATS = [
  { label: 'Active Stations', value: '8,500+', icon: MapPin },
  { label: 'Live Trains', value: '13,000+', icon: Train },
  { label: 'Daily Travelers', value: '23M+', icon: Users },
  { label: 'Safety Score', value: '94%', icon: Shield },
];

export function Hero() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isListening, setIsListening] = useState(false);
  const [currentStat, setCurrentStat] = useState(0);
  const searchRef = useRef<HTMLDivElement>(null);
  const { addRecentSearch } = useStationSenseStore();

  useEffect(() => {
    const handleSearch = async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data.results || []);
      } catch (e) {
        console.error(e);
      }
    };
    const debounceTimer = setTimeout(handleSearch, 200);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setResults([]);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Cycle live stats
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % LIVE_STATS.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const startVoiceSearch = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      addRecentSearch(transcript);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  return (
    <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden">
      {/* Cinematic Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=1920"
          alt="Indian Railway Station"
          fill
          className="object-cover"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/70 via-stone-950/50 to-stone-950/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-green-950/30 via-transparent to-amber-950/20" />
      </div>

      {/* Floating Intelligence Cards */}
      <div className="absolute top-24 right-8 hidden xl:flex flex-col gap-3 z-10">
        {LIVE_STATS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.15, duration: 0.5 }}
            className="glass rounded-2xl px-4 py-3 flex items-center gap-3 min-w-[180px]"
          >
            <div className="bg-green-500/20 p-2 rounded-lg">
              <stat.icon className="h-4 w-4 text-green-400" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">{stat.value}</p>
              <p className="text-stone-400 text-[10px] uppercase tracking-wider">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center w-full">
        {/* Live Pulse */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-8"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={currentStat}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              className="text-stone-200 text-sm font-medium"
            >
              <span className="text-green-400 font-bold">{LIVE_STATS[currentStat].value}</span>{' '}
              {LIVE_STATS[currentStat].label}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight text-white mb-6 leading-[0.95]">
            India&apos;s Smartest
            <br />
            <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Railway Companion
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-stone-300 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            AI-powered station intelligence, real-time arrivals, accessibility guidance, 
            and smart travel assistance for{' '}
            <span className="text-white font-semibold">8,500+ stations</span> across India.
          </p>
        </motion.div>

        {/* Search Box */}
        <motion.div
          ref={searchRef}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-2xl mx-auto relative z-20"
        >
          <div className="relative flex items-center bg-white/10 backdrop-blur-2xl border border-white/20 p-2 rounded-2xl shadow-2xl transition-all duration-300 focus-within:bg-white focus-within:border-stone-200 group">
            <Search className="h-5 w-5 text-stone-400 group-focus-within:text-stone-600 ml-3 shrink-0" />
            <input
              type="text"
              placeholder="Search station name, code, or city..."
              className="border-0 bg-transparent text-lg h-14 w-full placeholder:text-stone-400 text-white group-focus-within:text-stone-900 focus:outline-none px-3 font-medium"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="flex items-center gap-2 pr-1">
              <button
                className={`p-2.5 rounded-xl transition-all ${
                  isListening
                    ? 'text-red-500 bg-red-100 animate-pulse'
                    : 'text-stone-400 hover:text-green-500 hover:bg-white/10 group-focus-within:hover:bg-stone-100'
                }`}
                onClick={startVoiceSearch}
                aria-label="Voice search"
              >
                <Mic className="h-5 w-5" />
              </button>
              <button className="rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white h-12 px-6 font-semibold shadow-lg shadow-green-600/20 transition-all hover:shadow-green-600/40 flex items-center gap-2">
                <Sparkles className="h-4 w-4" />
                Search
              </button>
            </div>
          </div>

          {/* Search Results */}
          <AnimatePresence>
            {results.length > 0 && query.trim() !== '' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 right-0 mt-3 bg-white dark:bg-stone-900 rounded-2xl shadow-2xl border border-stone-200 dark:border-stone-800 overflow-hidden z-50 max-h-96 overflow-y-auto"
              >
                <div className="p-2">
                  <div className="text-[10px] font-bold text-stone-400 uppercase tracking-[0.15em] px-4 py-2 flex items-center gap-2">
                    <Zap className="h-3 w-3 text-green-500" /> Intelligent Suggestions
                  </div>
                  {results.map((station) => (
                    <Link
                      href={`/station/${station.code.toLowerCase()}`}
                      key={station.code}
                      onClick={() => addRecentSearch(station.name)}
                    >
                      <div className="flex items-center justify-between p-3 hover:bg-stone-50 dark:hover:bg-stone-800 rounded-xl transition-colors group/item cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="bg-green-50 dark:bg-green-900/20 p-2.5 rounded-xl text-green-600 group-hover/item:bg-green-100 dark:group-hover/item:bg-green-900/40 transition-colors">
                            <MapPin className="h-4 w-4" />
                          </div>
                          <div className="text-left">
                            <div className="font-semibold text-stone-900 dark:text-white flex items-center gap-2">
                              {station.name}
                              <span className="text-[10px] font-bold bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400 px-2 py-0.5 rounded-md">
                                {station.code}
                              </span>
                              {station.isPremium && (
                                <span className="text-[10px] font-bold bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 px-2 py-0.5 rounded-md">
                                  Premium
                                </span>
                              )}
                            </div>
                            <div className="text-xs text-stone-500 mt-0.5">{station.city} • Zone {station.zone} • {station.platforms} platforms</div>
                          </div>
                        </div>
                        <ArrowRight className="h-4 w-4 text-stone-300 opacity-0 group-hover/item:opacity-100 group-hover/item:text-green-500 transition-all transform group-hover/item:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Trending Stations */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-8 flex flex-wrap justify-center gap-2"
        >
          <span className="text-xs text-stone-400 mt-2 mr-1 font-medium uppercase tracking-wider">Trending:</span>
          {TRENDING_STATIONS.map((station) => (
            <Link key={station.code} href={`/station/${station.code.toLowerCase()}`}>
              <span className="inline-flex items-center gap-1.5 glass hover:bg-white/20 text-white border-none py-2 px-4 cursor-pointer transition-all text-sm rounded-full font-medium">
                <Train className="h-3 w-3 text-green-400" />
                {station.name}
                <span className="text-stone-400 text-xs">({station.code})</span>
              </span>
            </Link>
          ))}
        </motion.div>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#fdfbf7] dark:from-[#0c0a09] to-transparent" />
    </section>
  );
}
