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

  useEffect(() => {
    // In a real production app, this would hit an API endpoint that tries:
    // 1. Google Places API
    // 2. Wikipedia API
    // 3. Fallback
    // Here we simulate the fallback logic or use Unsplash based on stationName for the demo
    
    // Simulate API fetch delay
    const fetchImage = async () => {
      setLoading(true);
      try {
        // Fallback optimized image using Unsplash source matching 'railway station'
        // In reality, this would be a verified image URL from our DB
        const fallbackUrl = `https://images.unsplash.com/photo-1532105956626-9569c03602f6?auto=format&fit=crop&q=80&w=1200`;
        
        // Simulating Wiki search (pseudo code for real pipeline)
        // const wikiRes = await fetch(`https://en.wikipedia.org/w/api.php?action=query&titles=${stationName} railway station&prop=pageimages&format=json&pithumbsize=1000&origin=*`);
        
        setImgSrc(fallbackUrl);
      } catch (e) {
        console.error(e);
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
      {imgSrc ? (
        <Image 
          src={imgSrc} 
          alt={`${stationName} Railway Station`}
          fill
          className="object-cover"
          unoptimized
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center text-zinc-500 absolute inset-0">
          No Image Available
        </div>
      )}
    </div>
  );
}
