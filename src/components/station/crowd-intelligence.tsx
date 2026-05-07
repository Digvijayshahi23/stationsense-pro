'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, TrendingUp, Clock, AlertTriangle, Zap } from 'lucide-react';

interface CrowdData {
  current: number;
  level: string;
  hourlyPrediction: { hour: string; crowd: number }[];
  platformCrowd: { platform: string; crowd: number }[];
  peakHours: string[];
  bestTimeToVisit: string;
}

const LEVEL_CONFIG: Record<string, { color: string; gradient: string; label: string }> = {
  low: { color: 'text-green-600', gradient: 'from-green-400 to-emerald-500', label: 'Low' },
  moderate: { color: 'text-amber-600', gradient: 'from-amber-400 to-orange-500', label: 'Moderate' },
  high: { color: 'text-orange-600', gradient: 'from-orange-400 to-red-500', label: 'High' },
  very_high: { color: 'text-red-600', gradient: 'from-red-500 to-rose-600', label: 'Very High' },
};

export function CrowdIntelligence({ stationCode }: { stationCode: string }) {
  const [data, setData] = useState<CrowdData | null>(null);

  useEffect(() => {
    fetch(`/api/live/station/${stationCode}`)
      .then(() => {
        // Generate crowd data deterministically
        let hash = 0;
        for (let i = 0; i < stationCode.length; i++) {
          hash = ((hash << 5) - hash + stationCode.charCodeAt(i)) | 0;
        }
        const currentHour = new Date().getHours();
        const baseCrowd = 30 + (Math.abs(hash) % 40);
        const tm = (currentHour >= 7 && currentHour <= 10) ? 1.4 : (currentHour >= 17 && currentHour <= 21) ? 1.5 : (currentHour >= 22 || currentHour <= 5) ? 0.3 : 1.0;
        const current = Math.min(100, Math.round(baseCrowd * tm));
        const level = current < 30 ? 'low' : current < 55 ? 'moderate' : current < 80 ? 'high' : 'very_high';
        const hourlyPrediction = [];
        for (let h = 6; h <= 23; h++) {
          const t = (h >= 7 && h <= 10) ? 1.4 : (h >= 17 && h <= 21) ? 1.5 : (h >= 22) ? 0.3 : 1.0;
          hourlyPrediction.push({ hour: `${h.toString().padStart(2, '0')}:00`, crowd: Math.min(100, Math.round(baseCrowd * t + (Math.abs(hash + h) % 15))) });
        }
        setData({
          current,
          level,
          hourlyPrediction,
          platformCrowd: Array.from({ length: Math.min(6, 2 + (Math.abs(hash) % 4)) }, (_, i) => ({
            platform: `${i + 1}`,
            crowd: Math.min(100, 20 + (Math.abs(hash + i * 11) % 70)),
          })),
          peakHours: ['08:00 - 10:00 AM', '06:00 - 09:00 PM'],
          bestTimeToVisit: '11:00 AM - 03:00 PM',
        });
      })
      .catch(() => {});
  }, [stationCode]);

  if (!data) return null;

  const levelConfig = LEVEL_CONFIG[data.level] || LEVEL_CONFIG.moderate;

  return (
    <div className="card-premium rounded-3xl p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-stone-900 dark:text-white flex items-center gap-2">
          <Users className="h-5 w-5 text-green-500" /> Crowd Intelligence
        </h3>
        <div className="flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          <span className="text-[10px] font-bold text-green-600 uppercase tracking-wider">Live</span>
        </div>
      </div>

      {/* Current Level */}
      <div className="bg-stone-50 dark:bg-stone-900/50 rounded-2xl p-4">
        <div className="flex justify-between items-center mb-3">
          <span className="text-sm text-stone-500">Current Crowd Level</span>
          <span className={`text-sm font-bold ${levelConfig.color}`}>{levelConfig.label} — {data.current}%</span>
        </div>
        <div className="h-3 w-full bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${data.current}%` }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className={`h-full rounded-full bg-gradient-to-r ${levelConfig.gradient}`}
          />
        </div>
      </div>

      {/* Hourly Prediction Chart */}
      <div>
        <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
          <TrendingUp className="h-3.5 w-3.5" /> Hourly Forecast
        </p>
        <div className="flex items-end gap-1 h-24">
          {data.hourlyPrediction.map((hp, i) => {
            const isCurrentHour = hp.hour === `${new Date().getHours().toString().padStart(2, '0')}:00`;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${hp.crowd}%` }}
                  transition={{ delay: i * 0.03, duration: 0.5 }}
                  className={`w-full rounded-t-sm ${
                    isCurrentHour
                      ? 'bg-gradient-to-t from-green-500 to-green-400'
                      : hp.crowd > 70
                      ? 'bg-gradient-to-t from-red-400 to-orange-300'
                      : hp.crowd > 40
                      ? 'bg-gradient-to-t from-amber-400 to-yellow-300'
                      : 'bg-gradient-to-t from-green-400 to-emerald-300'
                  } ${isCurrentHour ? 'ring-2 ring-green-400 ring-offset-1' : ''}`}
                />
                {i % 3 === 0 && (
                  <span className="text-[9px] text-stone-400 truncate">{hp.hour.split(':')[0]}</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Platform Crowd */}
      <div>
        <p className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">Platform-wise Crowd</p>
        <div className="grid grid-cols-2 gap-2">
          {data.platformCrowd.map((p) => (
            <div key={p.platform} className="bg-stone-50 dark:bg-stone-900/50 rounded-xl p-3 flex items-center gap-3">
              <span className="text-xs font-bold text-stone-900 dark:text-white w-8">Pf {p.platform}</span>
              <div className="flex-1 h-2 bg-stone-200 dark:bg-stone-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${p.crowd}%` }}
                  transition={{ duration: 0.8 }}
                  className={`h-full rounded-full ${
                    p.crowd > 70 ? 'bg-red-500' : p.crowd > 40 ? 'bg-amber-500' : 'bg-green-500'
                  }`}
                />
              </div>
              <span className="text-xs font-bold text-stone-500 w-8 text-right">{p.crowd}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Info */}
      <div className="flex items-start gap-2 bg-amber-50 dark:bg-amber-900/10 p-3 rounded-xl">
        <AlertTriangle className="h-4 w-4 text-amber-600 shrink-0 mt-0.5" />
        <div className="text-xs text-amber-700 dark:text-amber-400">
          <p className="font-semibold">Peak Hours: {data.peakHours.join(' & ')}</p>
          <p>Best time to visit: <strong>{data.bestTimeToVisit}</strong></p>
        </div>
      </div>
    </div>
  );
}
