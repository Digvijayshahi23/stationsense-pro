"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { StationSearch } from "@/components/search/StationSearch";
import { Zap, MapPin, Train, Users, Shield } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";

const LIVE_STATS = [
  { label: 'Active Stations', value: '8,500+', icon: MapPin },
  { label: 'Live Trains', value: '13,000+', icon: Train },
  { label: 'Daily Travelers', value: '23M+', icon: Users },
  { label: 'Safety Score', value: '94%', icon: Shield },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const [currentStat, setCurrentStat] = useState(0);
  const t = useTranslations('Home');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % LIVE_STATS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[90vh] flex flex-col justify-center items-center overflow-hidden pt-24 pb-12 sm:pt-32">
      {/* Cinematic Background with Parallax */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&q=80&w=1920"
          alt="Indian Railways"
          fill
          priority
          className="object-cover scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-stone-950/80 via-stone-900/40 to-stone-950" />
      </motion.div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Live Pulse Badge */}
          <div className="inline-flex items-center gap-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-5 py-2.5 mb-10 shadow-2xl shadow-green-500/10">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-stone-200 text-sm font-bold tracking-tight">
              <span className="text-green-400">{LIVE_STATS[currentStat].value}</span> {LIVE_STATS[currentStat].label}
            </span>
          </div>

          <div className="relative mb-12 flex flex-col items-center justify-center max-w-4xl mx-auto">
            <div className="text-center">
              <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl font-black text-white mb-6 leading-[0.85] tracking-tight">
                India&apos;s Smartest <br />
                <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Railway Companion
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-stone-300 max-w-2xl mx-auto font-medium leading-relaxed opacity-80 mb-8">
                {t('subtitle')}
              </p>
            </div>
          </div>

          <StationSearch />

          {/* Perfectly Aligned Premium Hubs List */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {['NDLS', 'CSMT', 'SBC'].map((code) => (
              <Link
                key={code}
                href={`/station/${code.toLowerCase()}`}
                className="glass px-4 py-2 rounded-xl text-xs font-black text-stone-300 hover:text-emerald-400 tracking-widest border border-white/10 hover:border-emerald-500/30 transition-all duration-300 shadow-lg hover:shadow-emerald-500/10 cursor-pointer block"
              >
                HUB: {code}
              </Link>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
