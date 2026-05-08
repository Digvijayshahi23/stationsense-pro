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

  const seed = stationCode.split('').reduce((a, b) => a + b.charCodeAt(0), 0);
  const fallbackUrl = `https://images.unsplash.com/photo-1515165562839-978bbcf18277?auto=format&fit=crop&q=80&w=1280&sig=${seed}_hero`;
  const finalSrc = error || !imgSrc ? (error ? fallbackUrl : null) : imgSrc;

  return (
    <div className={`relative overflow-hidden bg-black ${className}`}>
      {/* Premium Cinematic Shimmer */}
      {!imageLoaded && !error && (
        <div className="absolute inset-0 bg-stone-900 animate-shimmer bg-gradient-to-r from-stone-950 via-stone-900 to-stone-950 bg-[length:200%_100%]" />
      )}

      {/* Actual Hero Image */}
      {finalSrc && (
        <motion.div
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: imageLoaded ? 1 : 0, scale: imageLoaded ? 1 : 1.15 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={finalSrc}
            alt={`${stationName} Railway Intelligence`}
            fill
            className="object-cover brightness-[0.75] contrast-[1.05]"
            priority
            onLoad={() => setImageLoaded(true)}
            onError={() => setError(true)}
          />
        </motion.div>
      )}

      {/* Cinematic Gradient Overlays (Black Theme) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-transparent opacity-40" />
      
      {/* Light Reflection Detail */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/stardust.png')]" />

      {/* Error Fallback */}
      {error && !finalSrc && (
        <div className="absolute inset-0 bg-stone-950 flex flex-col items-center justify-center text-stone-700">
          <div className="text-[120px] font-black opacity-10 tracking-tighter leading-none">{stationCode}</div>
          <div className="text-sm font-bold uppercase tracking-widest opacity-20">Intelligence Offline</div>
        </div>
      )}
    </div>
  );
}
