'use client';

import { motion } from 'framer-motion';
import { BadgeCheck, Train, Calendar, User, MapPin } from 'lucide-react';
import { PNRStatus } from '@/lib/railway-api';

interface PNRWidgetProps {
  status: PNRStatus;
}

export function PNRWidget({ status }: PNRWidgetProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-br from-stone-900 to-black rounded-[32px] border border-white/10 p-8 w-full shadow-2xl relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <Train className="h-32 w-32 rotate-12" />
      </div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-center mb-8">
          <div>
            <p className="text-[10px] text-stone-500 font-black uppercase tracking-[0.2em] mb-1">PNR Tracking</p>
            <h3 className="text-3xl font-black text-white tracking-tighter">{status.pnr}</h3>
          </div>
          <div className="bg-primary/20 text-primary p-3 rounded-2xl border border-primary/20">
            <BadgeCheck className="h-6 w-6" />
          </div>
        </div>

        <div className="space-y-6">
          <div className="flex items-center gap-4">
            <div className="bg-white/5 p-3 rounded-2xl">
              <Train className="h-5 w-5 text-stone-400" />
            </div>
            <div>
              <p className="text-sm font-black text-white">{status.trainName}</p>
              <p className="text-[10px] text-stone-500 font-bold uppercase tracking-widest">{status.trainNumber}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 py-6 border-y border-white/5">
            <div className="flex items-center gap-3">
              <Calendar className="h-5 w-5 text-primary" />
              <div>
                <p className="text-[10px] text-stone-500 font-black uppercase">Journey Date</p>
                <p className="text-sm font-bold text-white">{status.dateOfJourney}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <User className="h-5 w-5 text-primary" />
              <div>
                <p className="text-[10px] text-stone-500 font-black uppercase">Passengers</p>
                <p className="text-sm font-bold text-white">{status.passengers.length} Adult(s)</p>
              </div>
            </div>
          </div>

          <div className="pt-4 space-y-3">
            {status.passengers.map((p, i) => (
              <div key={i} className="flex justify-between items-center bg-white/5 p-4 rounded-2xl">
                <span className="text-xs font-black text-stone-400 uppercase">Passenger {i+1}</span>
                <div className="flex items-center gap-3">
                  <span className="bg-green-500/10 text-green-500 text-[10px] font-black px-2 py-1 rounded-lg uppercase tracking-widest">{p.status}</span>
                  <span className="text-sm font-black text-white">{p.coach} / {p.seat}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
