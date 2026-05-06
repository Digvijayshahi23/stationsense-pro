'use client';

import { Hero } from '@/components/hero';
import { StationCarousel } from '@/components/station-carousel';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <StationCarousel />
      {/* Additional sections like 'Features', 'Testimonials' can go here */}
      <section className="py-16 bg-zinc-50 dark:bg-zinc-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold mb-4">Complete Railway Intelligence</h2>
          <p className="text-zinc-500 max-w-2xl mx-auto mb-10">
            StationSense provides everything you need for a seamless journey. From real-time station images to detailed facility maps.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Real Station Photos', desc: 'Verified imagery of platforms, facilities, and exteriors.' },
              { title: 'Accessibility Guide', desc: 'Detailed information on ramps, lifts, and wheelchair access.' },
              { title: 'Facility Locator', desc: 'Find waiting rooms, charging ports, and food stalls easily.' }
            ].map((feature, i) => (
              <div key={i} className="p-6 bg-white dark:bg-zinc-900 rounded-3xl shadow-sm border border-zinc-100 dark:border-zinc-800 hover:shadow-md transition-shadow">
                <h3 className="font-bold text-xl mb-2">{feature.title}</h3>
                <p className="text-zinc-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
