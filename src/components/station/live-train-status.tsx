'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, AlertCircle, Train, ArrowRight, ChevronDown, Users, Zap } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { TrainStatus } from '@/lib/railway-api';

const TRAIN_TYPE_COLORS: Record<string, string> = {
  rajdhani: 'bg-red-500',
  shatabdi: 'bg-blue-500',
  vande_bharat: 'bg-violet-500',
  duronto: 'bg-teal-500',
  garibrath: 'bg-amber-500',
  superfast: 'bg-emerald-500',
  express: 'bg-stone-500',
  local: 'bg-stone-400',
};

const TRAIN_TYPE_LABELS: Record<string, string> = {
  rajdhani: 'Rajdhani',
  shatabdi: 'Shatabdi',
  vande_bharat: 'Vande Bharat',
  duronto: 'Duronto',
  garibrath: 'Garib Rath',
  superfast: 'Superfast',
  express: 'Express',
  local: 'Local',
};

const STATUS_CONFIG: Record<string, { color: string; bg: string; label: string; dot: string }> = {
  ON_TIME: { color: 'text-green-700 dark:text-green-400', bg: 'bg-green-100 dark:bg-green-900/30', label: 'On Time', dot: 'bg-green-500' },
  ARRIVING: { color: 'text-violet-700 dark:text-violet-400', bg: 'bg-violet-100 dark:bg-violet-900/30', label: 'Arriving', dot: 'bg-violet-500' },
  BOARDING: { color: 'text-blue-700 dark:text-blue-400', bg: 'bg-blue-100 dark:bg-blue-900/30', label: 'Boarding', dot: 'bg-blue-500' },
  DELAYED: { color: 'text-orange-700 dark:text-orange-400', bg: 'bg-orange-100 dark:bg-orange-900/30', label: 'Delayed', dot: 'bg-orange-500' },
  CANCELLED: { color: 'text-red-700 dark:text-red-400', bg: 'bg-red-100 dark:bg-red-900/30', label: 'Cancelled', dot: 'bg-red-500' },
  DEPARTED: { color: 'text-stone-500', bg: 'bg-stone-100 dark:bg-stone-800', label: 'Departed', dot: 'bg-stone-400' },
  RESCHEDULED: { color: 'text-amber-700 dark:text-amber-400', bg: 'bg-amber-100 dark:bg-amber-900/30', label: 'Rescheduled', dot: 'bg-amber-500' },
};

export function LiveTrainStatus({ stationCode }: { stationCode: string }) {
  const [trains, setTrains] = useState<TrainStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  useEffect(() => {
    const fetchLiveStatus = async () => {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch(`/api/live/station/${stationCode}`);
        if (!res.ok) throw new Error('Failed');
        const data = await res.json();
        setTrains(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchLiveStatus();
    const interval = setInterval(fetchLiveStatus, 120000);
    return () => clearInterval(interval);
  }, [stationCode]);

  if (loading) {
    return (
      <div className="card-premium rounded-3xl p-6">
        <div className="flex items-center gap-2 mb-6">
          <Clock className="text-green-500 animate-pulse h-5 w-5" />
          <h2 className="text-xl font-bold text-stone-900 dark:text-white">Live Station Status</h2>
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-20 bg-stone-100 dark:bg-stone-800 rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="card-premium rounded-3xl p-6 border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10">
        <div className="flex items-center gap-3 text-red-700 dark:text-red-300">
          <AlertCircle className="h-5 w-5" />
          <p>Unable to fetch live train updates. Please try again later.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card-premium rounded-3xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-stone-50 to-green-50/50 dark:from-stone-900 dark:to-green-900/10 p-5 border-b border-stone-200/50 dark:border-stone-800">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Clock className="text-green-600 h-5 w-5" />
            <h2 className="text-xl font-bold text-stone-900 dark:text-white">Live Arrivals & Departures</h2>
          </div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500" />
            </span>
            <span className="text-xs font-medium text-green-600 dark:text-green-400">LIVE</span>
          </div>
        </div>
      </div>

      {/* Train List */}
      <div className="divide-y divide-stone-100 dark:divide-stone-800/50">
        {trains.map((train, idx) => {
          const status = STATUS_CONFIG[train.status] || STATUS_CONFIG.ON_TIME;
          const typeColor = TRAIN_TYPE_COLORS[train.trainType] || 'bg-stone-500';
          const typeLabel = TRAIN_TYPE_LABELS[train.trainType] || 'Express';
          const isExpanded = expandedIndex === idx;

          return (
            <motion.div
              key={`${train.trainNumber}-${idx}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="hover:bg-stone-50/50 dark:hover:bg-stone-900/30 transition-colors cursor-pointer"
              onClick={() => setExpandedIndex(isExpanded ? null : idx)}
            >
              <div className="p-4 sm:px-5">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
                  {/* Train Info */}
                  <div className="flex items-start gap-3">
                    <div className={`${typeColor} p-2.5 rounded-xl text-white shrink-0 ${train.status === 'ARRIVING' || train.status === 'BOARDING' ? 'animate-train-pulse' : ''}`}>
                      <Train className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="font-bold text-stone-900 dark:text-white">{train.trainNumber}</span>
                        <span className="font-semibold text-stone-600 dark:text-stone-300 text-sm">{train.trainName}</span>
                        <span className={`text-[10px] font-bold ${typeColor} text-white px-1.5 py-0.5 rounded`}>
                          {typeLabel}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-stone-500 font-medium">
                        <span>Platform {train.platform}</span>
                        {train.status === 'DELAYED' && (
                          <span className="text-orange-500 flex items-center gap-1">
                            <AlertCircle className="h-3 w-3" /> +{train.delayMinutes} min
                          </span>
                        )}
                        <span className="flex items-center gap-1">
                          <Users className="h-3 w-3" /> {train.occupancy}% full
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Time & Status */}
                  <div className="flex items-center gap-4 w-full sm:w-auto bg-stone-50 dark:bg-stone-900/50 sm:bg-transparent p-3 sm:p-0 rounded-xl">
                    <div className="text-center">
                      <p className="text-[10px] text-stone-400 uppercase font-bold tracking-wider">Arr</p>
                      <p className="font-bold text-stone-900 dark:text-white">{train.expectedArrival}</p>
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 text-stone-300" />
                    <div className="text-center">
                      <p className="text-[10px] text-stone-400 uppercase font-bold tracking-wider">Dep</p>
                      <p className="font-bold text-stone-900 dark:text-white">{train.expectedDeparture}</p>
                    </div>
                    <Badge className={`${status.bg} ${status.color} border-none text-xs font-bold flex items-center gap-1.5`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${status.dot} ${train.status === 'ARRIVING' || train.status === 'BOARDING' ? 'animate-pulse' : ''}`} />
                      {status.label}
                    </Badge>
                    <ChevronDown className={`h-4 w-4 text-stone-400 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                  </div>
                </div>

                {/* Expanded Coach Info */}
                <AnimatePresence>
                  {isExpanded && train.coachData && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-3 overflow-hidden"
                    >
                      <div className="bg-stone-50 dark:bg-stone-900/50 rounded-xl p-4">
                        <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Coach Occupancy</p>
                        <div className="flex gap-2 flex-wrap">
                          {train.coachData.map((coach) => (
                            <div key={coach.coach} className="bg-white dark:bg-stone-800 rounded-lg p-2 text-center min-w-[60px] border border-stone-200 dark:border-stone-700">
                              <p className="text-xs font-bold text-stone-900 dark:text-white">{coach.coach}</p>
                              <p className="text-[10px] text-stone-400">{coach.type}</p>
                              <div className="mt-1 h-1.5 bg-stone-200 dark:bg-stone-700 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${coach.occupancy > 80 ? 'bg-red-500' : coach.occupancy > 50 ? 'bg-amber-500' : 'bg-green-500'}`}
                                  style={{ width: `${coach.occupancy}%` }}
                                />
                              </div>
                              <p className="text-[10px] mt-0.5 text-stone-500">{coach.occupancy}%</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
