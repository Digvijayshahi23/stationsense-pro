'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, Phone, X, Siren, HeartPulse, Shield, Flame, Baby, PhoneCall } from 'lucide-react';

const EMERGENCY_CONTACTS = [
  { name: 'Railway Helpline', number: '139', icon: Phone, color: 'bg-green-500' },
  { name: 'Railway Police (RPF)', number: '1512', icon: Shield, color: 'bg-blue-500' },
  { name: 'National Emergency', number: '112', icon: Siren, color: 'bg-red-500' },
  { name: 'Ambulance', number: '108', icon: HeartPulse, color: 'bg-rose-500' },
  { name: 'Fire Brigade', number: '101', icon: Flame, color: 'bg-orange-500' },
  { name: 'Women Helpline', number: '181', icon: PhoneCall, color: 'bg-purple-500' },
  { name: 'Child Helpline', number: '1098', icon: Baby, color: 'bg-pink-500' },
];

export function SOSButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* SOS Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full bg-gradient-to-br from-red-500 to-red-700 shadow-xl shadow-red-600/30 flex items-center justify-center group"
        aria-label="Emergency SOS"
      >
        <div className="absolute inset-0 rounded-full bg-red-500 animate-ping opacity-30" />
        <ShieldAlert className="h-6 w-6 text-white relative z-10" />
      </motion.button>

      {/* Emergency Panel */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
              onClick={() => setIsOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              className="fixed bottom-24 left-6 z-50 w-[320px] max-w-[calc(100vw-3rem)] bg-white dark:bg-stone-900 rounded-2xl shadow-2xl border border-stone-200 dark:border-stone-800 overflow-hidden"
            >
              <div className="bg-gradient-to-r from-red-600 to-red-700 p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Siren className="h-5 w-5 text-white" />
                  <h3 className="text-white font-bold">Emergency Help</h3>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="text-white/80 hover:text-white p-1"
                  aria-label="Close emergency panel"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="p-3 space-y-2">
                {EMERGENCY_CONTACTS.map((contact) => (
                  <a
                    key={contact.number}
                    href={`tel:${contact.number}`}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors group"
                  >
                    <div className={`${contact.color} p-2 rounded-lg text-white`}>
                      <contact.icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-stone-700 dark:text-stone-200">{contact.name}</p>
                    </div>
                    <span className="font-bold text-lg text-stone-900 dark:text-white group-hover:text-red-600 transition-colors">
                      {contact.number}
                    </span>
                  </a>
                ))}
              </div>
              <div className="p-3 border-t border-stone-100 dark:border-stone-800">
                <p className="text-[10px] text-stone-400 text-center">
                  Tap any number to call directly. All numbers are toll-free.
                </p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
