'use client';

import { useState, useEffect } from 'react';
import { Clock, AlertCircle, Train, CalendarClock, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { TrainStatus } from '@/lib/railway-api';

export function LiveTrainStatus({ stationCode }: { stationCode: string }) {
  const [trains, setTrains] = useState<TrainStatus[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchLiveStatus = async () => {
      setLoading(true);
      setError(false);
      try {
        const res = await fetch(`/api/live/station/${stationCode}`);
        if (!res.ok) throw new Error('Failed');
        const data = await res.json();
        setTrains(data);
      } catch (err) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchLiveStatus();
    // Auto-refresh every 2 minutes
    const interval = setInterval(fetchLiveStatus, 120000);
    return () => clearInterval(interval);
  }, [stationCode]);

  if (loading) {
    return (
      <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm mb-12">
        <CardHeader className="pb-2">
          <CardTitle className="text-xl flex items-center gap-2">
            <Clock className="text-emerald-500 animate-pulse" /> Live Station Status
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[1, 2, 3].map(i => (
            <Skeleton key={i} className="h-16 w-full rounded-xl" />
          ))}
        </CardContent>
      </Card>
    );
  }

  if (error) {
    return (
      <Card className="border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10 mb-12 shadow-sm">
        <CardContent className="p-6 text-red-700 dark:text-red-300 flex items-center gap-3">
          <AlertCircle className="h-5 w-5" />
          Unable to fetch live train updates at the moment. Please try again later.
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm mb-12 overflow-hidden">
      <CardHeader className="bg-zinc-50 dark:bg-zinc-900/50 pb-4 border-b border-zinc-200 dark:border-zinc-800">
        <div className="flex justify-between items-center">
          <CardTitle className="text-xl flex items-center gap-2">
            <Clock className="text-emerald-500" /> Live Arrivals & Departures
          </CardTitle>
          <Badge variant="outline" className="bg-white dark:bg-black font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse" /> Live Update
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
          {trains.map((train, idx) => (
            <div key={idx} className="p-4 sm:px-6 hover:bg-zinc-50 dark:hover:bg-zinc-900/30 transition-colors flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              
              <div className="flex items-start gap-4">
                <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded-full shrink-0">
                  <Train className="h-6 w-6 text-zinc-600 dark:text-zinc-400" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-bold text-lg">{train.trainNumber}</span>
                    <span className="font-semibold text-zinc-600 dark:text-zinc-300">{train.trainName}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-zinc-500 font-medium">
                    <span className="flex items-center gap-1">
                      Platform {train.platform}
                    </span>
                    {train.status === 'DELAYED' && (
                      <span className="text-orange-500 flex items-center gap-1">
                        <AlertCircle className="h-3.5 w-3.5" /> Delayed by {train.delayMinutes} min
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-6 w-full sm:w-auto bg-zinc-50 dark:bg-zinc-900/50 sm:bg-transparent p-3 sm:p-0 rounded-xl">
                <div className="text-center">
                  <p className="text-xs text-zinc-500 uppercase font-semibold tracking-wider mb-1">Arr</p>
                  <p className="font-bold text-lg">{train.expectedArrival}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-zinc-300" />
                <div className="text-center">
                  <p className="text-xs text-zinc-500 uppercase font-semibold tracking-wider mb-1">Dep</p>
                  <p className="font-bold text-lg">{train.expectedDeparture}</p>
                </div>
                <div className="ml-2">
                  <Badge 
                    className={
                      train.status === 'ON_TIME' ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-400 hover:bg-emerald-100' :
                      train.status === 'DELAYED' ? 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400 hover:bg-orange-100' :
                      'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400 hover:bg-red-100'
                    }
                  >
                    {train.status.replace('_', ' ')}
                  </Badge>
                </div>
              </div>

            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
