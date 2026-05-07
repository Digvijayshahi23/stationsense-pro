'use client';

import { useState } from 'react';
import { MapPin, Navigation, Maximize2, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

export function MapEmbed({ lat, lng, className = '', stationName = 'Station' }: { lat: number; lng: number; className?: string; stationName?: string }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [showOverlays, setShowOverlays] = useState(false);

  // If coordinates are invalid, fallback
  if (!lat || !lng) return null;

  // PROD Google Maps Pipeline Check
  const googleMapsKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  
  let mapUrl = '';
  if (googleMapsKey) {
    // Advanced Google Maps Embed
    mapUrl = `https://www.google.com/maps/embed/v1/place?key=${googleMapsKey}&q=${lat},${lng}&zoom=16`;
  } else {
    // Fallback OpenStreetMap with OpenRailwayMap simulated overlays
    mapUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.01},${lat - 0.01},${lng + 0.01},${lat + 0.01}&layer=${showOverlays ? 'transportmap' : 'mapnik'}&marker=${lat},${lng}`;
  }

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  return (
    <div className={`relative overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 card-premium ${className}`}>
      {/* Map Header Overlay */}
      <div className="absolute top-0 left-0 right-0 p-3 bg-gradient-to-b from-black/50 to-transparent z-10 flex justify-between items-start pointer-events-none">
        <span className="bg-stone-900/80 backdrop-blur text-white text-[10px] font-bold px-2 py-1 rounded-md border border-white/10 pointer-events-auto">
          {googleMapsKey ? 'Google Maps Intelligence' : 'OpenRailwayMap Navigation'}
        </span>
        <button 
          onClick={() => setShowOverlays(!showOverlays)}
          className={`pointer-events-auto p-1.5 rounded-lg transition-colors border shadow-lg ${showOverlays ? 'bg-green-500 border-green-400 text-white' : 'bg-stone-900/80 border-white/10 text-white hover:bg-stone-800'}`}
          title="Toggle Railway Overlays"
        >
          <Layers className="h-4 w-4" />
        </button>
      </div>

      {/* Map iframe */}
      <motion.div 
        layout
        className={`relative transition-all duration-300 ${isExpanded ? 'h-[500px]' : 'h-64'}`}
      >
        <iframe
          src={mapUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title={`${stationName} Location Map`}
          onLoad={() => setMapLoaded(true)}
          className="w-full h-full"
        />
        {!mapLoaded && (
          <div className="absolute inset-0 bg-stone-100 dark:bg-stone-800 animate-pulse flex items-center justify-center">
            <MapPin className="h-8 w-8 text-stone-400" />
          </div>
        )}
      </motion.div>

      {/* Controls */}
      <div className="p-3 bg-white/80 dark:bg-stone-900/80 backdrop-blur-sm flex items-center justify-between border-t border-stone-200 dark:border-stone-800">
        <p className="text-xs text-stone-500 flex items-center gap-1.5 font-medium">
          <MapPin className="h-3.5 w-3.5 text-green-500" />
          {stationName}
        </p>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-xl hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors text-stone-500"
            aria-label="Expand map"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs font-bold text-white transition-colors bg-gradient-to-r from-green-500 to-emerald-600 px-4 py-2 rounded-xl shadow-lg shadow-green-500/20 hover:shadow-green-500/40"
          >
            <Navigation className="h-3.5 w-3.5" /> Directions
          </a>
        </div>
      </div>
    </div>
  );
}
