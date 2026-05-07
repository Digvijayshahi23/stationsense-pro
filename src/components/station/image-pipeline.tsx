'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';

interface ImagePipelineProps {
  stationCode: string;
  stationName: string;
  className?: string;
}

export function ImagePipeline({ stationCode, stationName, className = '' }: ImagePipelineProps) {
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchImage = async () => {
      setError(false);
      try {
        const res = await fetch(`/api/station-images/${stationCode}?name=${encodeURIComponent(stationName)}`);
        const data = await res.json();
        if (data && data.hero) {
          setImgSrc(data.hero);
        } else {
          setError(true);
        }
      } catch (e) {
        setError(true);
      }
    };

    fetchImage();
  }, [stationCode, stationName]);

  // Fallback to a high-quality deterministic unsplash image if API fails
  const fallbackUrl = `https://images.unsplash.com/photo-1532105956626-9569c03602f6?auto=format&fit=crop&q=80&w=1280&sig=${stationCode}`;
  const finalSrc = error || !imgSrc ? (error ? fallbackUrl : null) : imgSrc;

  return (
    <div className={`relative overflow-hidden bg-stone-950 ${className}`}>
      {/* Cinematic Shimmer */}
      {!imageLoaded && !error && (
        <div className="absolute inset-0 bg-stone-900 flex items-center justify-center">
          <div className="w-full h-full animate-pulse bg-gradient-to-r from-stone-900 via-stone-800 to-stone-900" />
        </div>
      )}

      {/* Actual Image */}
      {finalSrc && (
        <motion.div
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: imageLoaded ? 1 : 0, scale: imageLoaded ? 1 : 1.1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={finalSrc}
            alt={`${stationName} Railway Station`}
            fill
            className="object-cover brightness-[0.7] transition-all duration-1000"
            priority
            onLoad={() => setImageLoaded(true)}
            onError={() => setError(true)}
          />
        </motion.div>
      )}

      {/* Cinematic Gradient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-b from-stone-950/40 via-transparent to-transparent" />
      
      {/* Error State Fallback (Textual) */}
      {error && !finalSrc && (
        <div className="absolute inset-0 bg-stone-900 flex items-center justify-center opacity-40">
          <span className="text-stone-600 font-bold text-6xl tracking-[0.5em]">{stationCode}</span>
        </div>
      )}
    </div>
  );
}
