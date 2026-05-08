'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

interface StationGalleryProps {
  stationCode: string;
  stationName: string;
}

export function StationGallery({ stationCode, stationName }: StationGalleryProps) {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/station-images/${stationCode}?name=${encodeURIComponent(stationName)}`)
      .then(res => res.json())
      .then(data => {
        const gallery = data.gallery || [];
        // Add specific views if available
        const allImages = [...new Set([data.hero, data.card, data.platform, data.concourse, ...gallery])].filter(Boolean);
        setImages(allImages);
      })
      .finally(() => setLoading(false));
  }, [stationCode, stationName]);

  if (!loading && images.length === 0) return null;

  return (
    <section className="mt-12">
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-heading text-2xl font-bold text-stone-900 dark:text-white">Station Gallery</h2>
        <span className="text-xs text-stone-500 uppercase tracking-widest">{images.length} Real Images</span>
      </div>

      <Carousel opts={{ align: "start", loop: true }} className="w-full">
        <CarouselContent className="-ml-4">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <CarouselItem key={i} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                <div className="aspect-video rounded-2xl bg-stone-200 dark:bg-stone-800 animate-pulse" />
              </CarouselItem>
            ))
          ) : (
            images.map((img, i) => (
              <CarouselItem key={i} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                <motion.div 
                  whileHover={{ scale: 1.02 }}
                  className="relative aspect-video rounded-2xl overflow-hidden shadow-lg border border-stone-200 dark:border-stone-800"
                >
                  <Image
                    src={img}
                    alt={`${stationName} Gallery Image ${i + 1}`}
                    fill
                    className="object-cover transition-transform duration-700 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              </CarouselItem>
            ))
          )}
        </CarouselContent>
        <div className="hidden md:block">
          <CarouselPrevious className="left-4" />
          <CarouselNext className="right-4" />
        </div>
      </Carousel>
    </section>
  );
}
