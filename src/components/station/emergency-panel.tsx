'use client';

import { ShieldAlert, Phone, Siren, HeartPulse, Shield, Flame, Baby, PhoneCall, MapPin, AlertTriangle } from 'lucide-react';

const CONTACTS = [
  { name: 'Railway Helpline', number: '139', icon: Phone, color: 'bg-green-500', desc: '24/7 railway assistance' },
  { name: 'Railway Police (RPF)', number: '1512', icon: Shield, color: 'bg-blue-500', desc: 'Security & safety' },
  { name: 'GRP Control Room', number: '1512', icon: Siren, color: 'bg-indigo-500', desc: 'Government Railway Police' },
  { name: 'Ambulance', number: '108', icon: HeartPulse, color: 'bg-rose-500', desc: 'Medical emergency' },
  { name: 'Fire Brigade', number: '101', icon: Flame, color: 'bg-orange-500', desc: 'Fire emergency' },
  { name: 'Women Helpline', number: '181', icon: PhoneCall, color: 'bg-purple-500', desc: 'Women safety' },
  { name: 'Child Helpline', number: '1098', icon: Baby, color: 'bg-pink-500', desc: 'Child protection' },
  { name: 'National Emergency', number: '112', icon: AlertTriangle, color: 'bg-red-600', desc: 'All emergencies' },
];

export function EmergencyPanel() {
  return (
    <div className="card-premium rounded-3xl overflow-hidden border-red-200 dark:border-red-900/30">
      <div className="bg-gradient-to-r from-red-600 to-rose-600 p-4">
        <h3 className="text-white font-bold flex items-center gap-2">
          <ShieldAlert className="h-5 w-5" /> Emergency & Safety
        </h3>
        <p className="text-red-100 text-xs mt-1">Tap any number to call directly</p>
      </div>
      <div className="p-3 space-y-1">
        {CONTACTS.map((contact) => (
          <a
            key={contact.name}
            href={`tel:${contact.number}`}
            className="flex items-center gap-3 p-3 rounded-xl hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors group"
          >
            <div className={`${contact.color} p-2 rounded-lg text-white shrink-0`}>
              <contact.icon className="h-4 w-4" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-stone-700 dark:text-stone-200">{contact.name}</p>
              <p className="text-[10px] text-stone-400">{contact.desc}</p>
            </div>
            <span className="font-bold text-lg text-stone-900 dark:text-white group-hover:text-red-600 transition-colors shrink-0">
              {contact.number}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
