'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Radio, Search, MapPin, Clock, Train, AlertCircle, ArrowRight, User, CheckCircle2 } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import type { PNRStatus } from '@/lib/railway-api';

export default function LiveStatusPage() {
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
    <div className="min-h-screen bg-[#fdfbf7] dark:bg-[#0c0a09] pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <Radio className="h-4 w-4 animate-pulse" /> Live Tracking
          </div>
          <h1 className="font-heading text-4xl sm:text-5xl font-bold tracking-tight mb-4 text-stone-900 dark:text-white">
            PNR Status
          </h1>
          <p className="text-stone-500 text-lg">
            Check real-time PNR status, seat availability, and journey details.
          </p>
        </div>

        {/* Search Box */}
        <div className="card-premium rounded-3xl p-6 md:p-8 mb-8">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-stone-400" />
              <input
                type="text"
                placeholder="Enter 10-digit PNR number"
                className="w-full bg-stone-50 dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-2xl h-14 pl-12 pr-4 text-lg font-medium focus:outline-none focus:ring-2 focus:ring-green-500/50"
                value={pnr}
                onChange={(e) => setPnr(e.target.value.replace(/\D/g, '').slice(0, 10))}
                maxLength={10}
              />
            </div>
            <button
              type="submit"
              disabled={loading || pnr.length !== 10}
              className="bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-2xl px-8 h-14 font-bold hover:shadow-lg hover:shadow-green-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? <span className="animate-pulse">Checking...</span> : 'Check Status'}
            </button>
          </form>
          {error && <p className="text-red-500 text-sm mt-3 flex items-center gap-1.5"><AlertCircle className="h-4 w-4" /> {error}</p>}
        </div>

        {/* Results */}
        <AnimatePresence mode="wait">
          {status && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Journey Info */}
              <div className="card-premium rounded-3xl p-6 md:p-8 relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-blue-500 to-cyan-500" />
                <div className="flex flex-col md:flex-row justify-between gap-6">
                  <div>
                    <h3 className="text-2xl font-bold text-stone-900 dark:text-white mb-1 flex items-center gap-2">
                      <Train className="h-6 w-6 text-blue-500" /> {status.trainNumber} - {status.trainName}
                    </h3>
                    <p className="text-stone-500 flex items-center gap-1.5"><Clock className="h-4 w-4" /> Journey Date: <strong className="text-stone-700 dark:text-stone-300">{status.dateOfJourney}</strong></p>
                  </div>
                  <div className="flex items-center gap-4 bg-stone-50 dark:bg-stone-900/50 p-4 rounded-2xl">
                    <div className="text-center">
                      <p className="text-[10px] text-stone-400 uppercase font-bold tracking-wider">From</p>
                      <p className="font-bold text-lg text-stone-900 dark:text-white">{status.from}</p>
                    </div>
                    <ArrowRight className="text-stone-300 h-5 w-5" />
                    <div className="text-center">
                      <p className="text-[10px] text-stone-400 uppercase font-bold tracking-wider">To</p>
                      <p className="font-bold text-lg text-stone-900 dark:text-white">{status.to}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Passengers */}
              <div className="card-premium rounded-3xl p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-bold text-stone-900 dark:text-white flex items-center gap-2">
                    <User className="h-5 w-5 text-green-500" /> Passenger Details
                  </h3>
                  <Badge variant="outline" className={status.chartPrepared ? "border-green-500 text-green-600 bg-green-50" : "border-amber-500 text-amber-600 bg-amber-50"}>
                    {status.chartPrepared ? 'Chart Prepared' : 'Chart Not Prepared'}
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  {status.passengers.map((p, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-stone-50 dark:bg-stone-900/50 rounded-2xl border border-stone-100 dark:border-stone-800">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 rounded-full bg-stone-200 dark:bg-stone-800 flex items-center justify-center text-xs font-bold text-stone-500">
                          P{i+1}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-stone-900 dark:text-white">Coach: {p.coach}</p>
                          <p className="text-xs text-stone-500">Seat: {p.seat}</p>
                        </div>
                      </div>
                      <Badge className={p.status === 'CNF' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-amber-100 text-amber-700 hover:bg-amber-100'}>
                        {p.status === 'CNF' ? <CheckCircle2 className="h-3 w-3 mr-1" /> : <Clock className="h-3 w-3 mr-1" />}
                        {p.status === 'CNF' ? 'Confirmed' : p.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
