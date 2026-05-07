'use client';

import { Accessibility, HeartPulse, PersonStanding, Phone, Shield, Search } from 'lucide-react';
import { motion } from 'framer-motion';

const FEATURES = [
  { icon: PersonStanding, title: 'Barrier-Free Navigation', desc: 'Detailed station maps showing ramps, lifts, and accessible routes from entry to platforms.', color: 'from-blue-500 to-indigo-600' },
  { icon: Accessibility, title: 'Wheelchair Booking', desc: 'Pre-book wheelchair assistance directly through the platform or by calling 139.', color: 'from-green-500 to-emerald-600' },
  { icon: HeartPulse, title: 'Medical Assistance', desc: 'Locate first aid rooms and emergency medical facilities across all major stations.', color: 'from-rose-500 to-red-600' },
  { icon: Shield, title: 'Special Assistance', desc: 'Dedicated help for visually and hearing impaired passengers, including tactile paths.', color: 'from-amber-500 to-orange-600' },
];

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen bg-[#fdfbf7] dark:bg-[#0c0a09] pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Accessibility className="h-4 w-4" /> Inclusive Travel
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-stone-900 dark:text-white">
            Accessibility Guide
          </h1>
          <p className="text-stone-500 text-lg max-w-2xl mx-auto">
            StationSense is committed to making railway travel accessible for everyone. 
            Find detailed accessibility information for over 8,500 stations.
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {FEATURES.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="card-premium rounded-3xl p-6 sm:p-8 flex gap-5"
            >
              <div className={`bg-gradient-to-br ${feature.color} p-4 rounded-2xl text-white shrink-0 shadow-lg h-min`}>
                <feature.icon className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-xl text-stone-900 dark:text-white mb-2">{feature.title}</h3>
                <p className="text-stone-500 leading-relaxed text-sm">{feature.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div className="card-premium rounded-3xl p-8 sm:p-12 text-center bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950/20 dark:to-emerald-950/20 border-green-100 dark:border-green-900/30">
          <h2 className="font-heading text-3xl font-bold text-stone-900 dark:text-white mb-4">Need Immediate Assistance?</h2>
          <p className="text-stone-500 mb-8 max-w-xl mx-auto">
            Our railway support team is available 24/7 to assist passengers with disabilities or special needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:139"
              className="bg-green-600 text-white px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-green-700 transition-colors shadow-lg shadow-green-600/20"
            >
              <Phone className="h-5 w-5" /> Call Helpline 139
            </a>
            <button className="bg-white dark:bg-stone-900 text-stone-900 dark:text-white border border-stone-200 dark:border-stone-800 px-8 py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors">
              <Search className="h-5 w-5 text-green-500" /> Search Stations
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
