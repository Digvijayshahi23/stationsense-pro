import { MapPin, Heart, Shield, Users } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 px-4 py-1.5 rounded-full text-sm font-medium mb-4">
            <MapPin className="h-4 w-4" /> About Us
          </div>
          <h1 className="text-4xl font-bold tracking-tight mb-4 text-zinc-900 dark:text-white">
            About StationSense
          </h1>
          <p className="text-zinc-500 max-w-2xl mx-auto text-lg leading-relaxed">
            StationSense is India&apos;s most modern railway station intelligence platform, built to make train travel easier, safer, and more accessible for every Indian traveler.
          </p>
        </div>

        <div className="prose prose-zinc dark:prose-invert max-w-none mb-16">
          <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-8 space-y-6">
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              With intelligence on over 8,000+ railway stations across India, StationSense provides real-time train status, station facility maps, accessibility guidance, and nearby amenities — all in one premium, easy-to-use platform.
            </p>
            <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">
              Our mission is to transform the Indian railway travel experience by providing travelers with the information they need, when they need it — whether it&apos;s finding a wheelchair ramp, locating the nearest food stall during a delay, or checking live PNR status.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            { icon: Heart, title: '8,000+ Stations', desc: 'Complete coverage across all Indian railway zones.' },
            { icon: Shield, title: 'Real-Time Data', desc: 'Live train status, delays, and platform updates.' },
            { icon: Users, title: 'For Everyone', desc: 'Accessibility-first design for all travelers.' },
          ].map((item, i) => (
            <div key={i} className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 text-center">
              <div className="mx-auto bg-emerald-100 dark:bg-emerald-900/30 p-3 rounded-2xl w-12 h-12 flex items-center justify-center mb-4">
                <item.icon className="h-6 w-6 text-emerald-600" />
              </div>
              <h3 className="font-bold text-lg mb-1">{item.title}</h3>
              <p className="text-sm text-zinc-500">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
