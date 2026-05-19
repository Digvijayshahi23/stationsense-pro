'use client';

import { Hero } from '@/components/hero';
import { StationCarousel } from '@/components/station-carousel';
import { motion } from 'framer-motion';
import { Train, Shield, Accessibility, MapPin, Zap, Users, Brain, Mic } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect } from 'react';
import { PremiumCard } from '@/components/ui/PremiumCard';

export default function Home() {
  const t = useTranslations('Home');

  const FEATURES = [
    { icon: Train, title: 'Live Train Intelligence', desc: 'Real-time arrivals, departures, platform info, and delay alerts for every station.', color: 'from-green-500 to-emerald-600' },
    { icon: Shield, title: 'Safety & Emergency', desc: 'One-tap emergency calls, SOS button, and nearest police & medical assistance.', color: 'from-red-500 to-rose-600' },
    { icon: Accessibility, title: 'Accessibility Guide', desc: 'Wheelchair routes, ramps, lifts, porter services, and barrier-free navigation.', color: 'from-blue-500 to-indigo-600' },
    { icon: MapPin, title: 'Facility Locator', desc: 'Find charging ports, washrooms, food stalls, and waiting rooms with crowd levels.', color: 'from-amber-500 to-orange-600' },
    { icon: Brain, title: 'AI Assistant', desc: 'Ask anything about stations in 11 languages. Voice-enabled smart travel companion.', color: 'from-violet-500 to-purple-600' },
    { icon: Users, title: 'Crowd Intelligence', desc: 'Real-time crowd levels, hourly predictions, and platform-wise congestion data.', color: 'from-teal-500 to-cyan-600' },
  ];

  const STATS = [
    { value: '8,500+', label: 'Stations Covered' },
    { value: '13,000+', label: 'Daily Trains' },
    { value: '23M+', label: 'Daily Travelers' },
    { value: '11', label: 'Languages Supported' },
  ];

  useEffect(() => {
    const hubs = ['NDLS', 'CSMT', 'SBC', 'HWH', 'MAS', 'BSB', 'ANVT'];
    hubs.forEach(code => {
      fetch(`/api/station-images/${code}`).catch(() => { });
    });
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <StationCarousel />

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-[#fdfbf7] dark:bg-[#0c0a09]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-xs font-bold text-green-600 uppercase tracking-[0.2em] mb-3 block">Complete Railway Intelligence</span>
              <h2 className="font-heading text-4xl sm:text-5xl font-bold text-stone-900 dark:text-white mb-4">
                Everything You Need
              </h2>
              <p className="text-stone-500 max-w-2xl mx-auto text-lg">
                From live train tracking to AI-powered assistance — the most comprehensive railway intelligence platform in India.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {FEATURES.map((feature, i) => (
              <PremiumCard
                key={i}
                delay={i * 0.1}
                className="p-8"
              >
                <div className={`bg-gradient-to-br ${feature.color} p-4 rounded-2xl w-14 h-14 flex items-center justify-center mb-6 shadow-xl shadow-green-900/10 group-hover:scale-110 transition-transform duration-500`}>
                  <feature.icon className="h-7 w-7 text-white" />
                </div>
                <h3 className="font-heading text-2xl font-bold text-stone-900 dark:text-white mb-3 tracking-tight">{feature.title}</h3>
                <p className="text-stone-500 leading-relaxed font-medium">{feature.desc}</p>
                <div className="mt-6 flex items-center gap-2 text-primary font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0 duration-500">
                  <span>Explore Module</span>
                  <Zap className="w-4 h-4" />
                </div>
              </PremiumCard>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-gradient-to-r from-green-700 via-green-600 to-emerald-600">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl sm:text-4xl font-bold text-white mb-1">{stat.value}</p>
              <p className="text-green-200 text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-stone-950 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-6">
              <Zap className="h-4 w-4 text-amber-400" />
              <span className="text-sm text-stone-300">Powered by AI</span>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl font-bold mb-4">
              Meet Your{' '}
              <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                Railway AI
              </span>
            </h2>
            <p className="text-stone-400 max-w-2xl mx-auto text-lg mb-8">
              Ask anything about any station. Get instant answers about platforms, facilities, accessibility, hotels, transport, and more — in 11 Indian languages.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Where is the cloak room?', 'Is wheelchair available?', 'Best hotel nearby?', 'Emergency help'].map((q) => (
                <span key={q} className="glass rounded-full px-4 py-2 text-sm text-stone-300">
                  &quot;{q}&quot;
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
