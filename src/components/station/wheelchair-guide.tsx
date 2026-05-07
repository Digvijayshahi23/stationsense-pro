'use client';

import { Accessibility, HeartPulse, PersonStanding, Phone, Navigation, Clock, CheckCircle2, AlertTriangle } from 'lucide-react';

export function WheelchairGuide() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="card-premium rounded-2xl p-4 border-blue-200 dark:border-blue-900/30 bg-blue-50/50 dark:bg-blue-900/5">
          <div className="flex items-start gap-3">
            <div className="bg-blue-500 p-2.5 rounded-xl text-white shrink-0"><Accessibility className="h-5 w-5" /></div>
            <div>
              <h4 className="font-bold text-sm text-stone-900 dark:text-white mb-1">Barrier-Free Route</h4>
              <p className="text-xs text-stone-500 leading-relaxed">Use Entry Gate 2 for direct ramp access to Platform 1. Lifts available at center FOB.</p>
            </div>
          </div>
        </div>
        <div className="card-premium rounded-2xl p-4 border-green-200 dark:border-green-900/30 bg-green-50/50 dark:bg-green-900/5">
          <div className="flex items-start gap-3">
            <div className="bg-green-500 p-2.5 rounded-xl text-white shrink-0"><PersonStanding className="h-5 w-5" /></div>
            <div>
              <h4 className="font-bold text-sm text-stone-900 dark:text-white mb-1">Porter (Sahayak)</h4>
              <p className="text-xs text-stone-500 leading-relaxed">Official rate ₹100 first bag, ₹70 additional. Pre-book via 139 helpline.</p>
            </div>
          </div>
        </div>
        <div className="card-premium rounded-2xl p-4 border-purple-200 dark:border-purple-900/30 bg-purple-50/50 dark:bg-purple-900/5">
          <div className="flex items-start gap-3">
            <div className="bg-purple-500 p-2.5 rounded-xl text-white shrink-0"><HeartPulse className="h-5 w-5" /></div>
            <div>
              <h4 className="font-bold text-sm text-stone-900 dark:text-white mb-1">Medical Room</h4>
              <p className="text-xs text-stone-500 leading-relaxed">First aid near Platform 1 entrance. For emergencies, call 108 for ambulance.</p>
            </div>
          </div>
        </div>
        <div className="card-premium rounded-2xl p-4 border-amber-200 dark:border-amber-900/30 bg-amber-50/50 dark:bg-amber-900/5">
          <div className="flex items-start gap-3">
            <div className="bg-amber-500 p-2.5 rounded-xl text-white shrink-0"><Clock className="h-5 w-5" /></div>
            <div>
              <h4 className="font-bold text-sm text-stone-900 dark:text-white mb-1">Stretcher & Evacuation</h4>
              <p className="text-xs text-stone-500 leading-relaxed">Stretcher service available 24/7. Contact Station Manager or call 139.</p>
            </div>
          </div>
        </div>
      </div>

      <a
        href="tel:139"
        className="flex items-center justify-center gap-2 bg-gradient-to-r from-red-500 to-rose-600 text-white py-4 rounded-2xl font-bold text-sm hover:from-red-600 hover:to-rose-700 transition-all shadow-lg shadow-red-500/20"
      >
        <Phone className="h-5 w-5" /> Request Immediate Assistance — Call 139
      </a>
    </div>
  );
}
