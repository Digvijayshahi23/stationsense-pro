"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { StationSearch } from "@/components/search/StationSearch";
import { Zap, MapPin, Train, Users, Shield } from "lucide-react";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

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

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentStat((prev) => (prev + 1) % LIVE_STATS.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section ref={containerRef} className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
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

          <div className="relative mb-12 flex flex-col md:flex-row items-center justify-center gap-10">
            <div className="text-center md:text-left">
              <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl font-black text-white mb-6 leading-[0.85] tracking-tight">
                India&apos;s Smartest <br />
                <span className="bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
                  Railway Companion
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-stone-300 max-w-xl mx-auto md:mx-0 font-medium leading-relaxed opacity-80 mb-8">
                AI-powered station intelligence by <span className="text-white font-black underline decoration-green-500 underline-offset-4">Sensei the Panda</span>. 
                Real-time tracking and smart assistance.
              </p>
            </div>
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
              className="relative w-48 h-48 md:w-64 md:h-64 group cursor-pointer"
            >
              <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full group-hover:bg-green-500/40 transition-colors duration-700"></div>
              <Image 
                src="/images/sensei-panda.png" 
                alt="Sensei the Panda"
                fill
                className="object-contain relative z-10 drop-shadow-[0_20px_50px_rgba(34,197,94,0.3)] group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute -top-4 -right-4 bg-white dark:bg-stone-900 px-4 py-2 rounded-2xl shadow-2xl border border-stone-200 dark:border-stone-800 z-20 animate-bounce">
                <span className="text-xs font-black text-primary">Sensei is Online!</span>
              </div>
            </motion.div>
          </div>

          <StationSearch />
        </motion.div>
      </div>

      {/* Floating Elements for visual depth */}
      <div className="absolute bottom-12 left-12 hidden lg:block">
        <div className="flex gap-4">
          {['NDLS', 'CSMT', 'SBC'].map((code) => (
            <div key={code} className="glass px-4 py-2 rounded-xl text-xs font-black text-stone-400 tracking-widest border-white/5">
              HUB: {code}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
