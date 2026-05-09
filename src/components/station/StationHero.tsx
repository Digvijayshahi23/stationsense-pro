"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { MapPin, Train, Zap, Star } from "lucide-react";
import { useRef } from "react";

interface StationHeroProps {
  station: {
    code: string;
    name: string;
    city: string;
    state: string;
    platforms: number;
    category: string;
    imageUrl: string;
  };
}

export function StationHero({ station }: StationHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-[60vh] md:h-[70vh] overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <Image
          src={station.imageUrl}
          alt={station.name}
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-transparent" />
      </motion.div>

      <div className="absolute inset-0 z-10 flex flex-col justify-end pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <Badge className="bg-primary hover:bg-primary/90 text-white border-none px-4 py-1.5 text-base font-black tracking-widest shadow-xl shadow-primary/20">
                {station.code}
              </Badge>
              <Badge variant="outline" className="backdrop-blur-md bg-white/10 text-white border-white/20 px-4 py-1.5 text-base font-bold">
                Category: {station.category}
              </Badge>
              {station.category === "A1" && (
                <div className="flex items-center gap-1 bg-amber-500 text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-tighter animate-pulse shadow-lg shadow-amber-500/20">
                  <Star className="w-3 h-3 fill-current" /> Premium Hub
                </div>
              )}
              <div className="flex items-center gap-2 bg-stone-900/60 backdrop-blur-xl border border-white/10 text-white px-3 py-1 rounded-full text-xs font-black uppercase tracking-tighter shadow-lg">
                <div className="relative w-5 h-5 rounded-full overflow-hidden bg-white border border-green-500/50">
                  <Image src="/images/sensei-panda.png" alt="Sensei" fill className="object-cover" />
                </div>
                Sensei&apos;s AI Insights Active
              </div>
            </div>

            <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 leading-[0.9] tracking-tight">
              {station.name.split(' ').map((word, i) => (
                <motion.span 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className="inline-block mr-4"
                >
                  {word}
                </motion.span>
              ))}
            </h1>

            <div className="flex flex-wrap items-center gap-8 text-stone-200">
              <div className="flex items-center gap-2 group cursor-pointer">
                <div className="p-2 rounded-xl bg-green-500/20 group-hover:bg-green-500/40 transition-colors">
                  <MapPin className="w-5 h-5 text-green-400" />
                </div>
                <span className="font-bold text-lg">{station.city}, {station.state}</span>
              </div>
              <div className="flex items-center gap-2 group cursor-pointer">
                <div className="p-2 rounded-xl bg-blue-500/20 group-hover:bg-blue-500/40 transition-colors">
                  <Train className="w-5 h-5 text-blue-400" />
                </div>
                <span className="font-bold text-lg">{station.platforms} Platforms</span>
              </div>
              <div className="flex items-center gap-2 group cursor-pointer">
                <div className="p-2 rounded-xl bg-amber-500/20 group-hover:bg-amber-500/40 transition-colors">
                  <Zap className="w-5 h-5 text-amber-400" />
                </div>
                <span className="font-bold text-lg">Live Intelligence Active</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
