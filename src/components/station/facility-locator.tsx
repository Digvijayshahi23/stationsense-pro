import { 
  BatteryCharging, Droplets, Coffee, Wifi, Accessibility, 
  Stethoscope, HelpCircle, Utensils, Shield, BedDouble 
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const facilities = [
  { name: 'Charging Ports', icon: BatteryCharging, available: true },
  { name: 'Washrooms', icon: Droplets, available: true },
  { name: 'Waiting Rooms', icon: Coffee, available: true },
  { name: 'Retiring Rooms', icon: BedDouble, available: true },
  { name: 'Free WiFi', icon: Wifi, available: true },
  { name: 'Drinking Water', icon: Droplets, available: true },
  { name: 'Enquiry Counters', icon: HelpCircle, available: true },
  { name: 'Food Stalls', icon: Utensils, available: true },
  { name: 'Medical Help', icon: Stethoscope, available: true },
  { name: 'Wheelchair Access', icon: Accessibility, available: true },
  { name: 'Police Assistance', icon: Shield, available: true },
];

export function FacilityLocator() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
      {facilities.map((f, i) => (
        <Card key={i} className="bg-zinc-50 dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 shadow-none hover:shadow-md transition-shadow">
          <CardContent className="p-4 flex flex-col items-center text-center justify-center min-h-[100px]">
            <f.icon className="h-6 w-6 text-emerald-600 dark:text-emerald-500 mb-2" />
            <span className="text-xs font-medium text-zinc-700 dark:text-zinc-300">{f.name}</span>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
