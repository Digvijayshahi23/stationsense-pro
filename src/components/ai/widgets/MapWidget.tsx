'use client';

import { motion } from 'framer-motion';
import { MapPin, Navigation } from 'lucide-react';

interface MapWidgetProps {
  lat: number;
  lng: number;
  name: string;
}

export function MapWidget({ lat, lng, name }: MapWidgetProps) {
  const mapUrl = `https://www.google.com/maps?q=${lat},${lng}&z=16&output=embed`;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="bg-white/5 backdrop-blur-3xl rounded-[32px] overflow-hidden border border-white/10 shadow-2xl w-full"
    >
      <div className="p-6 border-b border-white/5 flex justify-between items-center bg-stone-900/50">
        <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
          <MapPin className="h-4 w-4 text-primary" /> Visual Positioning
        </h3>
        <a 
          href={`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[10px] font-black text-primary uppercase flex items-center gap-1 hover:underline"
        >
          Navigate <Navigation className="h-3 w-3" />
        </a>
      </div>
      <div className="h-[250px] w-full relative bg-stone-800">
        <iframe
          src={mapUrl}
          width="100%"
          height="100%"
          style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="grayscale-0 contrast-125"
        />
      </div>
      <div className="p-4 bg-stone-900/80 backdrop-blur-md">
        <p className="text-[10px] text-stone-500 font-bold uppercase text-center tracking-widest">
          {name} Intelligence Surroundings
        </p>
      </div>
    </motion.div>
  );
}
