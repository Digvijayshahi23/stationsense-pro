'use client';

import { useState } from 'react';
import { Search, Train, Ticket, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { PNRStatus } from '@/lib/railway-api';
import { Skeleton } from '@/components/ui/skeleton';

export default function LivePage() {
  const [pnr, setPnr] = useState('');
  const [pnrStatus, setPnrStatus] = useState<PNRStatus | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const handlePNRSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pnr.length !== 10) return;
    
    setLoading(true);
    setError(false);
    setPnrStatus(null);
    try {
      const res = await fetch(`/api/live/pnr/${pnr}`);
      if (!res.ok) throw new Error('Failed to fetch');
      const data = await res.json();
      setPnrStatus(data);
    } catch (e) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-white">
            Live Status & PNR
          </h1>
          <p className="text-zinc-500 max-w-xl mx-auto">
            Check your real-time PNR status and live train tracking instantly with our robust railway integration.
          </p>
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-3xl shadow-xl p-6 sm:p-10 mb-8 border border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3 mb-6">
            <Ticket className="h-6 w-6 text-emerald-600" />
            <h2 className="text-2xl font-bold">Check PNR Status</h2>
          </div>
          
          <form onSubmit={handlePNRSearch} className="flex gap-4 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400" />
              <Input 
                type="text" 
                placeholder="Enter 10-digit PNR Number" 
                className="pl-10 h-14 text-lg bg-zinc-50 dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 focus-visible:ring-emerald-500"
                value={pnr}
                onChange={(e) => setPnr(e.target.value.replace(/\D/g, '').slice(0, 10))}
              />
            </div>
            <Button type="submit" disabled={pnr.length !== 10 || loading} className="h-14 px-8 bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-lg">
              Check
            </Button>
          </form>

          {loading && (
            <div className="mt-8 space-y-4">
              <Skeleton className="h-24 w-full rounded-2xl" />
            </div>
          )}

          {error && (
            <div className="mt-8 p-4 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 rounded-2xl flex items-center gap-3">
              <AlertCircle className="h-5 w-5" />
              Unable to fetch PNR status. Please check the number and try again.
            </div>
          )}

          {pnrStatus && (
            <div className="mt-8 bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-100 dark:border-emerald-900/30 rounded-2xl p-6">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                <div>
                  <div className="text-sm text-zinc-500 mb-1">PNR Number</div>
                  <div className="text-2xl font-bold tracking-wider">{pnrStatus.pnr}</div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300 text-sm px-3 py-1">
                    {pnrStatus.chartPrepared ? 'Chart Prepared' : 'Chart Not Prepared'}
                  </Badge>
                  <div className="flex items-center gap-2 font-semibold">
                    <Train className="h-5 w-5 text-zinc-400" />
                    {pnrStatus.trainNumber}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {pnrStatus.passengers.map((p, idx) => (
                  <div key={idx} className="flex justify-between items-center bg-white dark:bg-zinc-900 p-4 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
                    <div className="font-medium text-zinc-700 dark:text-zinc-300">Passenger {idx + 1}</div>
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-lg">{p.seat}</span>
                      <Badge className={p.status === 'CNF' ? 'bg-emerald-500 text-white' : 'bg-orange-500 text-white'}>
                        {p.status}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
