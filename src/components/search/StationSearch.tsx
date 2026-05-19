"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Train, MapPin, Mic, X, Command, Sparkles } from "lucide-react";
import { useRouter } from "@/i18n/routing";
import { useLocale, useTranslations } from "next-intl";

interface Station {
  code: string;
  name: string;
  city: string;
  state: string;
}

export function StationSearch() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Station[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const [loading, setLoading] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Home");

  // Handle click outside to close dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Fetch search results from correct API endpoint (/api/search)
  useEffect(() => {
    let active = true;
    if (query.trim().length > 1) {
      setLoading(true);
      fetch(`/api/search?q=${encodeURIComponent(query.trim())}`)
        .then((res) => res.json())
        .then((data) => {
          if (active) {
            // Read from correct results property in API payload
            const matched = data.results || [];
            setResults(matched.slice(0, 6));
            setLoading(false);
          }
        })
        .catch(() => {
          if (active) setLoading(false);
        });
    } else {
      setResults([]);
      setLoading(false);
    }
    return () => {
      active = false;
    };
  }, [query]);

  // Bind universal shortcut (Cmd+K / Ctrl+K) to focus the input directly
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        const inputEl = searchRef.current?.querySelector("input");
        inputEl?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSelect = (code: string) => {
    router.push(`/station/${code.toLowerCase()}`);
    setIsFocused(false);
    setQuery("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      if (results.length > 0) {
        const target = results[focusedIndex >= 0 ? focusedIndex : 0];
        handleSelect(target.code);
      } else if (query.trim()) {
        handleSelect(query.trim());
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setFocusedIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : -1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setFocusedIndex((prev) => (results.length > 0 ? (prev - 1 + results.length) % results.length : -1));
    } else if (e.key === "Escape") {
      e.preventDefault();
      setIsFocused(false);
      const inputEl = searchRef.current?.querySelector("input");
      inputEl?.blur();
    }
  };

  const trendingHubs = ["NDLS", "CSMT", "SBC", "MAS"];

  return (
    <div ref={searchRef} className="relative w-full max-w-2xl mx-auto z-50">
      {/* Outer Input Styling Shell */}
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-[1.5rem] blur opacity-0 group-hover:opacity-100 transition duration-500" />
        <div className={`relative flex items-center gap-4 bg-white/10 dark:bg-stone-900/60 backdrop-blur-2xl px-6 py-4 rounded-[1.5rem] border ${
          isFocused ? "border-emerald-500/50 shadow-2xl shadow-emerald-500/5" : "border-white/10"
        } transition-all duration-300`}>
          <Search className={`w-5 h-5 transition-colors ${isFocused ? "text-emerald-400" : "text-stone-400 group-hover:text-stone-200"}`} />
          <input
            type="text"
            value={query}
            onFocus={() => setIsFocused(true)}
            onChange={(e) => {
              setQuery(e.target.value);
              setFocusedIndex(-1);
            }}
            onKeyDown={handleKeyDown}
            placeholder={t("searchPlaceholder") || "Search 8,000+ Indian Railway Stations..."}
            className="flex-1 bg-transparent border-none focus:outline-none focus:ring-0 text-white font-medium placeholder:text-stone-400 text-lg py-0.5"
          />
          <div className="flex items-center gap-2">
            {query && (
              <button
                onClick={() => {
                  setQuery("");
                  setResults([]);
                }}
                className="p-1.5 hover:bg-white/5 rounded-full text-stone-400 hover:text-white transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <kbd className="hidden sm:flex items-center gap-1 px-2 py-1 bg-white/5 rounded text-[10px] font-bold text-stone-400 border border-white/5">
              <Command className="w-3 h-3" /> K
            </kbd>
            <div className="p-2 bg-emerald-500/10 rounded-full cursor-pointer hover:bg-emerald-500/20 transition-colors">
              <Mic className="w-4 h-4 text-emerald-400" />
            </div>
          </div>
        </div>
      </div>

      {/* Autocomplete Dropdown Panel */}
      <AnimatePresence>
        {isFocused && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 4, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="absolute top-full left-0 right-0 mt-2 bg-stone-950/95 backdrop-blur-3xl border border-white/10 rounded-[1.5rem] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden"
          >
            <div className="p-2 max-h-[350px] overflow-y-auto scrollbar-hide">
              {results.length > 0 ? (
                <div className="space-y-1">
                  {results.map((station, i) => (
                    <div
                      key={station.code}
                      onClick={() => handleSelect(station.code)}
                      onMouseEnter={() => setFocusedIndex(i)}
                      className={`flex items-center gap-4 p-4 rounded-xl transition-all cursor-pointer border ${
                        focusedIndex === i
                          ? "bg-white/5 border-emerald-500/20 text-white"
                          : "hover:bg-white/5 border-transparent text-stone-300"
                      }`}
                    >
                      <div className={`p-2.5 rounded-lg transition-colors ${
                        focusedIndex === i ? "bg-emerald-500/20 text-emerald-400" : "bg-white/5 text-stone-400"
                      }`}>
                        <Train className="w-4 h-4" />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-2">
                          <span className="font-bold text-[15px]">{station.name}</span>
                          <span className="px-2 py-0.5 bg-white/10 text-[9px] font-black rounded uppercase tracking-wider text-stone-400">
                            {station.code}
                          </span>
                        </div>
                        <span className="text-xs text-stone-500 block mt-0.5">
                          {station.city}, {station.state}
                        </span>
                      </div>
                      <div className={`text-[10px] font-bold text-stone-500 flex items-center gap-1 transition-opacity ${
                        focusedIndex === i ? "opacity-100" : "opacity-0"
                      }`}>
                        <span>ENTER</span>
                        <Command className="w-3 h-3" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : loading ? (
                <div className="p-8 text-center flex flex-col items-center justify-center">
                  <div className="w-6 h-6 border-2 border-emerald-400/30 border-t-emerald-400 rounded-full animate-spin mb-3" />
                  <p className="text-stone-400 text-sm">Searching active stations...</p>
                </div>
              ) : query.trim().length > 1 ? (
                <div className="p-8 text-center flex flex-col items-center justify-center">
                  <div className="p-3 bg-white/5 rounded-full mb-3 text-stone-500">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <p className="text-stone-400 text-sm">No stations found for &quot;{query}&quot;</p>
                  <p className="text-xs text-stone-600 mt-1">Check spelling or search by code (e.g. NDLS)</p>
                </div>
              ) : (
                <div className="p-4">
                  <div className="text-[10px] font-bold text-stone-500 uppercase tracking-widest px-3 mb-2 text-left">
                    Trending Stations
                  </div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {trendingHubs.map((code) => (
                      <button
                        key={code}
                        onClick={() => handleSelect(code)}
                        className="flex items-center gap-3 p-3 hover:bg-white/5 text-stone-300 hover:text-white rounded-xl text-xs font-bold transition-all border border-white/5 hover:border-emerald-500/20 text-left"
                      >
                        <MapPin className="w-3.5 h-3.5 text-emerald-400" />
                        <div>
                          <div className="font-extrabold">{code}</div>
                          <div className="text-[10px] text-stone-500 font-normal">
                            {code === "NDLS"
                              ? "New Delhi"
                              : code === "CSMT"
                              ? "Mumbai"
                              : code === "SBC"
                              ? "Bengaluru"
                              : "Chennai"}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
