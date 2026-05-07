'use client';

import { motion } from 'framer-motion';
import {
  BatteryCharging, Droplets, Coffee, Wifi, Accessibility,
  Stethoscope, HelpCircle, Utensils, Shield, BedDouble,
  Plug, MapPin, Clock, CheckCircle2
} from 'lucide-react';

const facilities = [
  { name: 'Charging Ports', icon: BatteryCharging, available: true, detail: 'Platform 1 & 2 halls', crowd: 'Low', rating: 4.2, color: 'from-yellow-400 to-amber-500' },
  { name: 'Washrooms', icon: Droplets, available: true, detail: 'All platforms', crowd: 'Moderate', rating: 3.8, color: 'from-cyan-400 to-blue-500' },
  { name: 'Waiting Rooms', icon: Coffee, available: true, detail: 'Platform 1, GF', crowd: 'High', rating: 4.0, color: 'from-violet-400 to-purple-500' },
  { name: 'Retiring Rooms', icon: BedDouble, available: true, detail: 'Platform 1, 1F', crowd: 'Low', rating: 4.5, color: 'from-indigo-400 to-blue-600' },
  { name: 'Free WiFi', icon: Wifi, available: true, detail: 'RailWire • 34 Mbps', crowd: 'N/A', rating: 3.5, color: 'from-green-400 to-emerald-500' },
  { name: 'Drinking Water', icon: Droplets, available: true, detail: 'Every platform', crowd: 'Low', rating: 4.0, color: 'from-sky-400 to-blue-500' },
  { name: 'Food Stalls', icon: Utensils, available: true, detail: 'Concourse & Pf 1', crowd: 'High', rating: 3.7, color: 'from-orange-400 to-red-500' },
  { name: 'Medical Room', icon: Stethoscope, available: true, detail: 'Platform 1 entrance', crowd: 'Low', rating: 4.3, color: 'from-rose-400 to-red-500' },
  { name: 'Wheelchair', icon: Accessibility, available: true, detail: 'Call 139 for service', crowd: 'N/A', rating: 4.1, color: 'from-blue-400 to-indigo-500' },
  { name: 'Enquiry', icon: HelpCircle, available: true, detail: 'Main entrance', crowd: 'Moderate', rating: 3.9, color: 'from-stone-400 to-stone-600' },
  { name: 'Police Help', icon: Shield, available: true, detail: 'Near Gate 1', crowd: 'Low', rating: 4.4, color: 'from-green-500 to-teal-600' },
  { name: 'Power Outlets', icon: Plug, available: true, detail: 'AC waiting rooms', crowd: 'Moderate', rating: 3.6, color: 'from-amber-400 to-orange-500' },
];

const crowdColors: Record<string, string> = {
  Low: 'text-green-600 bg-green-100 dark:bg-green-900/30',
  Moderate: 'text-amber-600 bg-amber-100 dark:bg-amber-900/30',
  High: 'text-red-600 bg-red-100 dark:bg-red-900/30',
  'N/A': 'text-stone-400 bg-stone-100 dark:bg-stone-800',
};

export function FacilityLocator() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {facilities.map((f, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.03 }}
          className="card-premium rounded-2xl p-4 group cursor-pointer"
        >
          <div className="flex items-start justify-between mb-3">
            <div className={`bg-gradient-to-br ${f.color} p-2.5 rounded-xl text-white shadow-lg`}>
              <f.icon className="h-5 w-5" />
            </div>
            <CheckCircle2 className="h-4 w-4 text-green-500" />
          </div>
          <h3 className="font-bold text-sm text-stone-900 dark:text-white mb-1">{f.name}</h3>
          <p className="text-[11px] text-stone-500 flex items-center gap-1 mb-2">
            <MapPin className="h-3 w-3" /> {f.detail}
          </p>
          <div className="flex items-center justify-between">
            <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${crowdColors[f.crowd]}`}>
              {f.crowd}
            </span>
            <span className="text-[10px] font-bold text-stone-400">★ {f.rating}</span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
