'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Mic, MapPin, ArrowRight } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import Link from 'next/link';
import Image from 'next/image';

interface SearchResult {
  code: string;
  name: string;
  city: string;
}

export function Hero() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleSearch = async () => {
      if (!query.trim()) {
        setResults([]);
        return;
      }
      setIsSearching(true);
      try {
        const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        setResults(data.results || []);
      } catch (e) {
        console.error(e);
      } finally {
        setIsSearching(false);
      }
    };

    const debounceTimer = setTimeout(handleSearch, 300);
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

  const startVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window)) {
      alert("Your browser doesn't support voice search.");
      return;
    }
    const recognition = new (window as any).webkitSpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  return (
    <div className="relative overflow-hidden bg-zinc-900 text-white py-24 sm:py-32 rounded-b-[3rem] shadow-2xl">
      {/* Cinematic overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=1920"
          alt="Railway Background"
          fill
          className="object-cover opacity-30 mix-blend-overlay"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-zinc-900/60 to-transparent"></div>
      </div>

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-6">
            Intelligent Railway <br />
            <span className="text-emerald-400">Travel Assistant</span>
          </h1>
          <p className="mt-4 text-lg sm:text-xl text-zinc-300 max-w-2xl mx-auto mb-10">
            Explore complete station intelligence, real photography, facilities, and accessibility guidance for 8,000+ Indian railway stations.
          </p>
        </motion.div>

        {/* Intelligent Search Box */}
        <motion.div 
          ref={searchRef}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl mx-auto relative z-20"
        >
          <div className="relative flex items-center bg-white/10 backdrop-blur-xl border border-white/20 p-2 rounded-2xl shadow-2xl transition-all focus-within:bg-white/95 group">
            <Search className="h-6 w-6 text-zinc-400 group-focus-within:text-zinc-600 ml-3 shrink-0" />
            <Input 
              type="text" 
              placeholder="Search station name, code, or city..."
              className="border-0 focus-visible:ring-0 bg-transparent text-lg h-14 w-full placeholder:text-zinc-400 text-white group-focus-within:text-zinc-900"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <div className="flex items-center gap-2 pr-2">
              <Button 
                variant="ghost" 
                size="icon" 
                className={`rounded-full ${isListening ? 'text-red-500 bg-red-100' : 'text-zinc-400 hover:text-emerald-400'}`}
                onClick={startVoiceSearch}
              >
                <Mic className="h-5 w-5" />
              </Button>
              <Button className="rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white h-12 px-6">
                Search
              </Button>
            </div>
          </div>

          {/* Search Results Dropdown */}
          <AnimatePresence>
            {results.length > 0 && query.trim() !== '' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                className="absolute top-full left-0 right-0 mt-3 bg-white dark:bg-zinc-900 rounded-2xl shadow-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden z-50 max-h-96 overflow-y-auto"
              >
                <div className="p-2">
                  <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider px-4 py-2">
                    Intelligent Suggestions
                  </div>
                  {results.map((station) => (
                    <Link href={`/station/${station.code.toLowerCase()}`} key={station.code}>
                      <div className="flex items-center justify-between p-3 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors group cursor-pointer">
                        <div className="flex items-center gap-3">
                          <div className="bg-zinc-100 dark:bg-zinc-800 p-2 rounded-lg text-zinc-500 group-hover:text-emerald-600 group-hover:bg-emerald-50 dark:group-hover:bg-emerald-900/20 transition-colors">
                            <MapPin className="h-5 w-5" />
                          </div>
                          <div className="text-left">
                            <div className="font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
                              {station.name} 
                              <span className="text-xs font-medium bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300 px-2 py-0.5 rounded-full">
                                {station.code}
                              </span>
                            </div>
                            <div className="text-sm text-zinc-500">{station.city}</div>
                          </div>
                        </div>
                        <ArrowRight className="h-5 w-5 text-zinc-300 opacity-0 group-hover:opacity-100 group-hover:text-emerald-500 transition-all transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Quick Actions / Trending */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-8 flex flex-wrap justify-center gap-3"
        >
          <span className="text-sm text-zinc-400 mt-2 mr-2">Trending:</span>
          {['NDLS', 'CSMT', 'SBC', 'MAS'].map((code) => (
            <Link key={code} href={`/station/${code.toLowerCase()}`}>
              <Badge variant="secondary" className="bg-white/10 hover:bg-white/20 text-white border-none py-1.5 px-4 cursor-pointer backdrop-blur-sm transition-colors text-sm rounded-full">
                {code}
              </Badge>
            </Link>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
