import { Card, CardContent } from '@/components/ui/card';
import { 
  Accessibility as AccessibilityIcon, PersonStanding, Eye, Ear, 
  ArrowRight, Phone, ShieldCheck, HeartPulse, HelpCircle
} from 'lucide-react';
import Link from 'next/link';

const accessibilityFeatures = [
  {
    icon: PersonStanding,
    title: 'Wheelchair Navigation',
    description: 'All major stations have dedicated ramps, lifts, and barrier-free routes. Platform access is available through the main foot overbridge lifts.',
    color: 'bg-blue-50 dark:bg-blue-900/10 text-blue-600 dark:text-blue-400',
    border: 'border-blue-100 dark:border-blue-900/30',
  },
  {
    icon: Eye,
    title: 'Visually Impaired Assistance',
    description: 'Tactile pathways are installed at premium stations. Voice announcements and dedicated assistance counters are available near entry gates.',
    color: 'bg-purple-50 dark:bg-purple-900/10 text-purple-600 dark:text-purple-400',
    border: 'border-purple-100 dark:border-purple-900/30',
  },
  {
    icon: Ear,
    title: 'Hearing Impaired Support',
    description: 'Digital display boards with real-time train updates are placed on all platforms. SMS-based alert systems available through the 139 helpline.',
    color: 'bg-amber-50 dark:bg-amber-900/10 text-amber-600 dark:text-amber-400',
    border: 'border-amber-100 dark:border-amber-900/30',
  },
  {
    icon: HeartPulse,
    title: 'Senior Citizen Facilities',
    description: 'Priority seating in waiting halls, porter assistance at discounted rates, and dedicated ticket counters. Lifts available at all major stations.',
    color: 'bg-emerald-50 dark:bg-emerald-900/10 text-emerald-600 dark:text-emerald-400',
    border: 'border-emerald-100 dark:border-emerald-900/30',
  },
  {
    icon: ShieldCheck,
    title: 'Women Safety',
    description: 'CCTV monitoring, dedicated women waiting rooms, and direct access to the Women Helpline (181). RPF assistance available 24/7.',
    color: 'bg-pink-50 dark:bg-pink-900/10 text-pink-600 dark:text-pink-400',
    border: 'border-pink-100 dark:border-pink-900/30',
  },
  {
    icon: HelpCircle,
    title: 'Divyangjan Assistance',
    description: 'Free wheelchair service on request (139), accessible restrooms, and priority boarding. Book special assistance 24 hours in advance.',
    color: 'bg-indigo-50 dark:bg-indigo-900/10 text-indigo-600 dark:text-indigo-400',
    border: 'border-indigo-100 dark:border-indigo-900/30',
  },
];

const helplineNumbers = [
  { name: 'Railway Helpline', number: '139' },
  { name: 'Railway Police (GRP)', number: '1512' },
  { name: 'Women Helpline', number: '181' },
  { name: 'Medical Emergency', number: '108' },
  { name: 'Child Helpline', number: '1098' },
  { name: 'Railway Board', number: '011-23389165' },
];

export default function AccessibilityPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <AccessibilityIcon className="h-4 w-4" /> Inclusive Travel
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-white">
            Accessibility Guide
          </h1>
          <p className="text-zinc-500 max-w-2xl mx-auto">
            Indian Railways is committed to providing barrier-free travel for all passengers. StationSense helps you find accessibility features at every station.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {accessibilityFeatures.map((feature, i) => (
            <Card key={i} className={`${feature.border} shadow-none hover:shadow-md transition-shadow`}>
              <CardContent className="p-6 flex gap-5">
                <div className={`${feature.color} p-3 rounded-2xl h-12 w-12 flex items-center justify-center shrink-0`}>
                  <feature.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-zinc-900 dark:text-zinc-100 mb-1">{feature.title}</h3>
                  <p className="text-sm text-zinc-500 leading-relaxed">{feature.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-8 mb-16">
          <h2 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-white flex items-center gap-2">
            <Phone className="h-6 w-6 text-emerald-500" /> Emergency Helplines
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {helplineNumbers.map((h, i) => (
              <a key={i} href={`tel:${h.number}`} className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-800 rounded-2xl hover:bg-emerald-50 dark:hover:bg-emerald-900/10 transition-colors group">
                <span className="font-medium text-zinc-700 dark:text-zinc-300 group-hover:text-emerald-700 dark:group-hover:text-emerald-400">{h.name}</span>
                <span className="font-bold text-lg text-emerald-600">{h.number}</span>
              </a>
            ))}
          </div>
        </div>

        <div className="text-center">
          <p className="text-zinc-500 mb-4">Find accessibility details for any specific station:</p>
          <Link href="/" className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium px-6 py-3 rounded-full transition-colors">
            Search Stations <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

      </div>
    </div>
  );
}
