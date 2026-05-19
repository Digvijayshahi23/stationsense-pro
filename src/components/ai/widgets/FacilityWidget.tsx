'use client';

import { motion } from 'framer-motion';
import { Wifi, Coffee, Accessibility, Briefcase, Zap, Heart, CreditCard, ShieldCheck } from 'lucide-react';
import { Station } from '@/lib/station-data';

interface FacilityWidgetProps {
  station: Station;
}

export function FacilityWidget({ station }: FacilityWidgetProps) {
  const facilityItems = [
    { key: 'wifi', icon: Wifi, label: 'Free WiFi' },
    { key: 'foodCourt', icon: Coffee, label: 'Food Hub' },
    { key: 'accessibility', icon: Accessibility, label: 'Smart Access' },
    { key: 'cloakRoom', icon: Briefcase, label: 'Cloak Room' },
    { key: 'chargingPoints', icon: Zap, label: 'Fast Charge' },
    { key: 'medical', icon: Heart, label: 'Medical Room' },
    { key: 'atms', icon: CreditCard, label: 'ATMs' },
    { key: 'porter', icon: ShieldCheck, label: 'Porters' },
  ];

  return (
    <div className="bg-white/5 backdrop-blur-3xl rounded-[32px] border border-white/10 p-8 w-full">
      <h3 className="text-sm font-black text-stone-500 uppercase tracking-[0.2em] mb-8">Intelligence Check: Facilities</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {facilityItems.map((item, i) => {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
          const status = (station.facilities as any)[item.key];
          return (
            <motion.div 
              key={item.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`p-4 rounded-2xl flex flex-col items-center justify-center gap-3 transition-all ${
                status?.available ? 'bg-white/5 opacity-100 hover:bg-white/10' : 'opacity-30'
              }`}
            >
              <item.icon className={`h-6 w-6 ${status?.available ? 'text-primary' : 'text-stone-600'}`} />
              <span className="text-[10px] font-black text-center text-white/80">{item.label}</span>
            </motion.div>
          );
        })}
      </div>
      <div className="mt-8 pt-6 border-t border-white/5">
        <p className="text-[10px] text-stone-500 font-bold uppercase tracking-widest text-center">
          Verified for Category {station.category} Hub
        </p>
      </div>
    </div>
  );
}
