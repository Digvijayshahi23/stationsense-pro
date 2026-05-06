'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Skeleton } from '@/components/ui/skeleton';

interface ImagePipelineProps {
  stationCode: string;
  stationName: string;
  className?: string;
}

export function ImagePipeline({ stationCode, stationName, className = '' }: ImagePipelineProps) {
  const [imgSrc, setImgSrc] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchImage = async () => {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch(`/api/station-image/${stationCode}?name=${encodeURIComponent(stationName)}`);
        const data = await res.json();
        if (data.url) {
          setImgSrc(data.url);
        } else {
          setError(true);
        }
      } catch (e) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchImage();
  }, [stationCode, stationName]);

  if (loading) {
    return <Skeleton className={`w-full h-full ${className}`} />;
  }

  return (
    <div className={`relative overflow-hidden bg-zinc-200 dark:bg-zinc-800 ${className}`}>
      {imgSrc && !error ? (
        <Image
          src={imgSrc}
          alt={`${stationName} Railway Station`}
          fill
          className="object-cover"
          unoptimized
          onError={() => setError(true)}
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-zinc-500 absolute inset-0 bg-gradient-to-br from-zinc-300 to-zinc-400 dark:from-zinc-700 dark:to-zinc-800">
          <span className="text-lg font-semibold opacity-60">{stationCode}</span>
        </div>
      )}
    </div>
  );
}
