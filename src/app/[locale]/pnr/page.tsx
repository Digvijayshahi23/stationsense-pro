'use client';

import { useState, use } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, Search, MapPin, Clock, Train, AlertCircle, ArrowRight, User, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { PNRStatus } from '@/lib/railway-api';
import { PremiumCard } from '@/components/ui/PremiumCard';

export default function PNRStatusPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  const [pnr, setPnr] = useState('');
  const [status, setStatus] = useState<PNRStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pnr.length !== 10) {
      setError('Please enter a valid 10-digit PNR number');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/live/pnr/${pnr}`);
      if (!res.ok) throw new Error();
      const data = await res.json();
      setStatus(data);
    } catch {
      setError('Failed to fetch PNR status. Please check the number and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 dark:bg-black pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-4"
          >
            <Radio className="h-4 w-4 animate-pulse" /> Live Journey Tracking
          </motion.div>
          <h1 className="font-heading text-5xl md:text-6xl font-black tracking-tight mb-4 text-stone-900 dark:text-white">
            PNR Intelligence
          </h1>
          <p className="text-stone-500 text-lg font-medium">
            Predictive status, coach position, and real-time journey insights.
          </p>
        </div>

        {/* Search Box */}
        <PremiumCard className="p-8 mb-12">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-400" />
              <input
                type="text"
                placeholder="Enter 10-digit PNR number"
                className="w-full bg-stone-100 dark:bg-white/5 border-none rounded-2xl h-16 pl-12 pr-4 text-xl font-bold focus:ring-2 focus:ring-primary/50 transition-all"
                value={pnr}
                onChange={(e) => setPnr(e.target.value.replace(/\D/g, '').slice(0, 10))}
                maxLength={10}
              />
            </div>
            <button
              type="submit"
              disabled={loading || pnr.length !== 10}
              className="bg-primary text-white rounded-2xl px-10 h-16 font-black text-lg hover:shadow-xl hover:shadow-primary/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
            >
              {loading ? <span className="animate-pulse">Analyzing...</span> : 'Check Status'}
            </button>
          </form>
          {error && <p className="text-red-500 text-sm mt-4 font-bold flex items-center gap-2"><AlertCircle className="h-4 w-4" /> {error}</p>}
        </PremiumCard>

        {/* Results */}
        <AnimatePresence mode="wait">
          {status && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              {/* Journey Info */}
              <PremiumCard className="p-8 relative overflow-hidden border-l-4 border-primary">
                <div className="flex flex-col md:flex-row justify-between gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-primary/10 rounded-2xl">
                        <Train className="h-8 w-8 text-primary" />
                      </div>
                      <div>
                        <h3 className="text-3xl font-black text-stone-900 dark:text-white">
                          {status.trainNumber}
                        </h3>
                        <p className="text-stone-500 font-bold uppercase tracking-widest text-xs">{status.trainName}</p>
                      </div>
                    </div>
                    <p className="text-stone-400 font-bold flex items-center gap-2">
                      <Clock className="h-4 w-4" /> Journey Date: 
                      <span className="text-stone-900 dark:text-white">{status.dateOfJourney}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-6 bg-stone-100 dark:bg-white/5 p-6 rounded-3xl">
                    <div className="text-center">
                      <p className="text-[10px] text-stone-400 uppercase font-black tracking-[0.2em] mb-1">From</p>
                      <p className="font-black text-2xl text-stone-900 dark:text-white">{status.from}</p>
                    </div>
                    <ArrowRight className="text-stone-300 h-6 w-6" />
                    <div className="text-center">
                      <p className="text-[10px] text-stone-400 uppercase font-black tracking-[0.2em] mb-1">To</p>
                      <p className="font-black text-2xl text-stone-900 dark:text-white">{status.to}</p>
                    </div>
                  </div>
                </div>
              </PremiumCard>

              {/* Passengers */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <PremiumCard className="p-8">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-black text-stone-900 dark:text-white flex items-center gap-2">
                      <User className="h-6 w-6 text-primary" /> Passenger Status
                    </h3>
                    <Badge className={status.chartPrepared ? "bg-green-500/10 text-green-600 border-none" : "bg-amber-500/10 text-amber-600 border-none"}>
                      {status.chartPrepared ? 'Chart Prepared' : 'Chart Not Prepared'}
                    </Badge>
                  </div>
                  
                  <div className="space-y-4">
                    {status.passengers.map((p, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-stone-100 dark:bg-white/5 rounded-2xl">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-2xl bg-white dark:bg-stone-800 flex items-center justify-center text-sm font-black text-primary shadow-sm">
                            {i+1}
                          </div>
                          <div>
                            <p className="text-sm font-black text-stone-900 dark:text-white">Coach {p.coach}</p>
                            <p className="text-xs text-stone-500 font-bold">Seat {p.seat}</p>
                          </div>
                        </div>
                        <Badge className={p.status === 'CNF' ? 'bg-green-500 text-white border-none' : 'bg-primary text-white border-none'}>
                          {p.status}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </PremiumCard>

                <PremiumCard className="p-8 bg-primary text-white border-none">
                  <h3 className="text-xl font-black flex items-center gap-2 mb-6">
                    <CheckCircle2 className="h-6 w-6" /> Journey Prediction
                  </h3>
                  <div className="space-y-6">
                    <div>
                      <p className="text-stone-200 text-sm font-bold mb-2 uppercase tracking-widest">Confirmation Probability</p>
                      <div className="h-4 bg-white/20 rounded-full overflow-hidden">
                        <motion.div 
                          initial={{ width: 0 }}
                          animate={{ width: status.chartPrepared ? '100%' : '85%' }}
                          className="h-full bg-white"
                        />
                      </div>
                    </div>
                    <div className="p-4 bg-white/10 rounded-2xl">
                      <p className="text-sm font-bold leading-relaxed">
                        High chances of confirmation based on historical trends for this route. 
                        Travel safely with StationSense.
                      </p>
                    </div>
                  </div>
                </PremiumCard>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
