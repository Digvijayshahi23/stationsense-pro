'use client';

import { motion } from 'framer-motion';
import { Clock, ArrowRight, Train, BadgeInfo } from 'lucide-react';
import { TrainStatus } from '@/lib/railway-api';

interface TrainStatusWidgetProps {
  trains: TrainStatus[];
  stationName: string;
}

export function TrainStatusWidget({ trains, stationName }: TrainStatusWidgetProps) {
  return (
    <div className="bg-white/5 backdrop-blur-3xl rounded-[32px] border border-white/10 overflow-hidden w-full">
      <div className="p-6 border-b border-white/5 flex justify-between items-center">
        <h3 className="text-sm font-black text-white uppercase tracking-widest flex items-center gap-2">
          <Clock className="h-4 w-4 text-green-500" /> Live Arrivals @ {stationName}
        </h3>
        <div className="flex items-center gap-1.5">
          <div className="h-1.5 w-1.5 bg-green-500 rounded-full animate-pulse" />
          <span className="text-[10px] text-green-500 font-black">LIVE</span>
        </div>
      </div>
      <div className="divide-y divide-white/5">
        {trains.slice(0, 5).map((train, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.1 }}
            className="p-5 hover:bg-white/5 transition-colors group"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-start gap-3">
                <div className="bg-stone-800 p-2 rounded-xl group-hover:bg-primary transition-colors">
                  <Train className="h-4 w-4 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-white">{train.trainNumber}</span>
                    <span className="text-[10px] text-stone-500 font-bold uppercase truncate max-w-[120px]">{train.trainName}</span>
                  </div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="text-[10px] font-black text-stone-400">PF {train.platform}</span>
                    <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${
                      train.delayMinutes > 0 ? 'bg-red-500/10 text-red-500' : 'bg-green-500/10 text-green-500'
                    }`}>
                      {train.delayMinutes > 0 ? `+${train.delayMinutes}M` : 'ON TIME'}
                    </span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-lg font-black text-white leading-none mb-1">{train.expectedArrival}</p>
                <p className="text-[9px] text-stone-500 font-black uppercase tracking-tighter">Expected</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
