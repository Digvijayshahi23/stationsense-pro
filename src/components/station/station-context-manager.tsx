'use client';

import { useEffect } from 'react';
import { useStationSenseStore } from '@/lib/store';

export function StationContextManager({ code }: { code: string | null }) {
  const setCurrentStation = useStationSenseStore((state) => state.setCurrentStation);

  useEffect(() => {
    setCurrentStation(code);
    
    // Cleanup when leaving the page
    return () => setCurrentStation(null);
  }, [code, setCurrentStation]);

  return null;
}
