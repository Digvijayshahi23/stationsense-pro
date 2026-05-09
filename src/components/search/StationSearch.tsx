"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Train, MapPin, Mic, X, Command, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { PremiumCard } from "@/components/ui/PremiumCard";

interface Station {
  code: string;
  name: string;
  city: string;
  state: string;
}

export function StationSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Station[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const locale = useLocale();

  useEffect(() => {
    let active = true;
    if (query.length > 1) {
      fetch(`/api/stations?q=${encodeURIComponent(query)}`)
        .then((res) => res.json())
        .then((data) => {
          if (active) setResults(data.slice(0, 6));
        });
    } else {
      setResults([]);
    }
    return () => { active = false; };
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setIsOpen(true);
      }
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSelect = (code: string) => {
    router.push(`/${locale}/stations/${code.toLowerCase()}`);
    setIsOpen(false);
    setQuery("");
  };

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl mx-auto z-50">
      {/* Visual Trigger */}
      <motion.div
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsOpen(true)}
        className="group relative cursor-pointer"
      >
        <div className="absolute -inset-1 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-[2rem] blur opacity-0 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
        <div className="relative flex items-center gap-4 bg-white/80 dark:bg-stone-900/80 backdrop-blur-xl px-6 py-4 rounded-[1.5rem] border border-stone-200 dark:border-stone-800 shadow-2xl">
          <Search className="w-5 h-5 text-stone-400 group-hover:text-primary transition-colors" />
          <span className="text-stone-400 font-medium">Search 8,000+ Indian Railway Stations...</span>
          <div className="ml-auto flex items-center gap-2">
            <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 bg-stone-100 dark:bg-stone-800 rounded text-[10px] font-bold text-stone-400 border border-stone-200 dark:border-stone-700">
              <Command className="w-3 h-3" /> K
            </kbd>
            <div className="p-2 bg-primary/10 rounded-full">
              <Mic className="w-4 h-4 text-primary" />
            </div>
          </div>
        </div>
      </motion.div>

      {/* Cinematic Modal */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-stone-950/40 backdrop-blur-sm z-[100]"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="fixed top-[15vh] left-1/2 -translate-x-1/2 w-[90vw] max-w-2xl z-[110]"
            >
              <PremiumCard className="p-2 bg-white/90 dark:bg-stone-900/90 backdrop-blur-2xl border-stone-200 dark:border-stone-800 shadow-[0_32px_64px_-16px_rgba(0,0,0,0.3)]">
                <div className="flex items-center gap-4 p-4 border-b border-stone-100 dark:border-stone-800">
                  <Search className="w-6 h-6 text-primary" />
                  <input
                    autoFocus
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Where are you heading?"
                    className="flex-1 bg-transparent border-none focus:ring-0 text-xl font-medium placeholder:text-stone-400"
                  />
                  <div className="flex items-center gap-2">
                    <div className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition-colors cursor-pointer">
                      <Mic className="w-5 h-5 text-stone-400" />
                    </div>
                    <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-full transition-colors">
                      <X className="w-5 h-5 text-stone-400" />
                    </button>
                  </div>
                </div>

                <div className="p-2 max-h-[60vh] overflow-y-auto">
                  {results.length > 0 ? (
                    <div className="space-y-1">
                      {results.map((station, i) => (
                        <motion.div
                          key={station.code}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: i * 0.05 }}
                          onClick={() => handleSelect(station.code)}
                          className="flex items-center gap-4 p-4 hover:bg-stone-50 dark:hover:bg-white/5 rounded-2xl transition-all cursor-pointer group"
                        >
                          <div className="bg-stone-100 dark:bg-stone-800 p-3 rounded-xl group-hover:bg-primary/20 transition-colors">
                            <Train className="w-5 h-5 text-stone-500 group-hover:text-primary" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-stone-900 dark:text-white">{station.name}</h4>
                              <span className="px-2 py-0.5 bg-stone-200 dark:bg-stone-800 text-[10px] font-black rounded uppercase tracking-widest">{station.code}</span>
                            </div>
                            <p className="text-sm text-stone-500 flex items-center gap-1 mt-0.5">
                              <MapPin className="w-3 h-3" /> {station.city}, {station.state}
                            </p>
                          </div>
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                            <Command className="w-4 h-4 text-stone-300" />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  ) : query.length > 1 ? (
                    <div className="p-8 text-center">
                      <div className="inline-flex p-4 rounded-full bg-stone-50 dark:bg-stone-800 mb-4">
                        <Sparkles className="w-8 h-8 text-stone-300" />
                      </div>
                      <p className="text-stone-500">Searching the rails for &quot;{query}&quot;...</p>
                    </div>
                  ) : (
                    <div className="p-8 text-center">
                      <p className="text-stone-400 text-sm">Type a station name, city, or code to begin.</p>
                      <div className="flex flex-wrap justify-center gap-2 mt-4">
                        {['NDLS', 'BCT', 'MAS', 'HWH'].map(code => (
                          <button key={code} onClick={() => handleSelect(code)} className="px-3 py-1 bg-stone-50 dark:bg-stone-800 hover:bg-primary/10 text-stone-500 hover:text-primary rounded-lg text-xs font-bold transition-all border border-stone-200/50 dark:border-stone-700/50">
                            {code}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </PremiumCard>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
