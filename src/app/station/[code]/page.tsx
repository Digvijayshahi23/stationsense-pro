import { notFound } from 'next/navigation';
import { searchEngine } from '@/lib/search-engine';
import { ImagePipeline } from '@/components/station/image-pipeline';
import { MapEmbed } from '@/components/station/map-embed';
import { FacilityLocator } from '@/components/station/facility-locator';
import { LiveTrainStatus } from '@/components/station/live-train-status';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Users, MapPin, Hotel, CarTaxiFront, 
  Sofa, Volume2, Accessibility, ShieldAlert,
  Train, PackageOpen, HelpCircle, Star
} from 'lucide-react';

type Props = {
  params: Promise<{ code: string }>
}

export default async function StationPage({ params }: Props) {
  const { code } = await params;
  
  const station = searchEngine.getStation(code);

  if (!station) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-950 pb-20">
      {/* Hero Section */}
      <div className="relative h-[400px] w-full">
        <ImagePipeline 
          stationCode={station.code} 
          stationName={station.name} 
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-900/60 to-transparent"></div>
        <div className="absolute bottom-0 left-0 right-0 p-8 max-w-7xl mx-auto text-white">
          <div className="flex items-center gap-3 mb-2">
            <Badge className="bg-emerald-600 hover:bg-emerald-700 text-white border-none font-bold px-3 py-1 text-sm">
              {station.code}
            </Badge>
            <Badge variant="outline" className="text-zinc-200 border-zinc-400">
              Zone: {station.zone}
            </Badge>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-2">{station.name}</h1>
          <div className="flex items-center gap-4 text-zinc-300">
            <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {station.city}, {station.state}</span>
            <span className="flex items-center gap-1"><Train className="h-4 w-4" /> {station.platforms} Platforms</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Content Column */}
        <div className="lg:col-span-2 space-y-12">
          
          <LiveTrainStatus stationCode={station.code} />
          
          <section>
            <h2 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <MapPin className="text-emerald-500" /> Station Facilities
            </h2>
            <FacilityLocator />
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Accessibility className="text-blue-500" /> Wheelchair & Senior Citizen Guide
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Card className="bg-blue-50 dark:bg-blue-900/10 border-blue-100 dark:border-blue-900/30 shadow-none">
                <CardContent className="p-4 flex gap-4">
                  <div className="bg-blue-100 dark:bg-blue-900/50 p-3 rounded-full h-12 w-12 flex items-center justify-center shrink-0">
                    <Accessibility className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-blue-900 dark:text-blue-300">Barrier-Free Route</h3>
                    <p className="text-sm text-blue-700 dark:text-blue-400 mt-1">Use Entry Gate 2 for direct ramp access to Platform 1. Lifts are available near the center foot overbridge.</p>
                  </div>
                </CardContent>
              </Card>
              <Card className="bg-emerald-50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-900/30 shadow-none">
                <CardContent className="p-4 flex gap-4">
                  <div className="bg-emerald-100 dark:bg-emerald-900/50 p-3 rounded-full h-12 w-12 flex items-center justify-center shrink-0">
                    <Users className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-emerald-900 dark:text-emerald-300">Porter Assistance</h3>
                    <p className="text-sm text-emerald-700 dark:text-emerald-400 mt-1">Official Sahayak (Coolie) rates start at ₹100. Find them near the main entrance drop-off zone.</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Sofa className="text-purple-500" /> Train Delay Comfort Guide
            </h2>
            <Card className="border-zinc-200 dark:border-zinc-800 shadow-sm">
              <CardContent className="p-6">
                <p className="text-zinc-600 dark:text-zinc-400 mb-4">If your train is delayed, here are the best places to wait comfortably:</p>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-600 p-1.5 rounded-md mt-0.5"><Sofa className="h-4 w-4" /></div>
                    <div>
                      <strong className="text-zinc-900 dark:text-zinc-200">Premium Lounge:</strong> Available on Platform 1. Requires an access fee of ₹150/hour (includes WiFi and coffee).
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="bg-purple-100 dark:bg-purple-900/30 text-purple-600 p-1.5 rounded-md mt-0.5"><Volume2 className="h-4 w-4" /></div>
                    <div>
                      <strong className="text-zinc-900 dark:text-zinc-200">Quiet Zone:</strong> Upper class waiting rooms on Platform 1 offer a quieter environment with charging ports.
                    </div>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Hotel className="text-amber-500" /> Nearby Hotels & Transport
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="border-zinc-200 dark:border-zinc-800 shadow-none">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2"><CarTaxiFront className="h-5 w-5 text-amber-500" /> Transport Options</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-zinc-600 dark:text-zinc-400">
                  <ul className="space-y-2">
                    <li>• Prepaid Taxi Stand: Outside Gate 1</li>
                    <li>• Auto Rickshaws: Outside Gate 2 & 3</li>
                    <li>• City Bus Stop: 200m from Main Gate</li>
                    {station.isPremium && <li>• Metro Connectivity: Available</li>}
                  </ul>
                </CardContent>
              </Card>
              <Card className="border-zinc-200 dark:border-zinc-800 shadow-none">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg flex items-center gap-2"><Hotel className="h-5 w-5 text-amber-500" /> Stays & Dharamshalas</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-zinc-600 dark:text-zinc-400">
                  <ul className="space-y-2">
                    <li>• Retiring Rooms: Platform 1, 1st Floor</li>
                    <li>• Premium Stays within 1km</li>
                    <li>• Budget Lodges & Dharamshalas nearby</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </section>

        </div>

        {/* Sidebar Column */}
        <div className="space-y-8">
          
          {/* Map */}
          <Card className="overflow-hidden border-zinc-200 dark:border-zinc-800">
            <div className="h-64 relative">
              <MapEmbed lat={station.coordinates[0]} lng={station.coordinates[1]} className="h-full rounded-none border-0" />
            </div>
            <CardContent className="p-4 bg-zinc-50 dark:bg-zinc-900">
              <p className="text-sm text-zinc-500 flex items-center gap-2 justify-center">
                <MapPin className="h-4 w-4" /> Check nearby surroundings
              </p>
            </CardContent>
          </Card>

          {/* Crowd Intelligence */}
          <Card className="border-zinc-200 dark:border-zinc-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2"><Users className="h-5 w-5 text-emerald-500" /> Crowd Intelligence</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-zinc-600 dark:text-zinc-400">Current Crowd</span>
                    <span className="font-semibold text-orange-500">Moderate to High</span>
                  </div>
                  <div className="h-2 w-full bg-zinc-200 dark:bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-500 w-3/4"></div>
                  </div>
                </div>
                <p className="text-xs text-zinc-500">Peak hours usually between 08:00 AM - 11:00 AM and 05:00 PM - 09:00 PM.</p>
              </div>
            </CardContent>
          </Card>

          {/* Emergency & Assistance */}
          <Card className="border-red-100 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2 text-red-700 dark:text-red-400"><ShieldAlert className="h-5 w-5" /> Emergency Help</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-red-800 dark:text-red-300">
              <ul className="space-y-3">
                <li className="flex justify-between items-center">
                  <span>Railway Police (GRP)</span>
                  <a href="tel:1512" className="font-bold bg-white dark:bg-red-900/50 px-2 py-1 rounded">1512</a>
                </li>
                <li className="flex justify-between items-center">
                  <span>Women Safety Helpline</span>
                  <a href="tel:181" className="font-bold bg-white dark:bg-red-900/50 px-2 py-1 rounded">181</a>
                </li>
                <li className="flex justify-between items-center">
                  <span>Medical Emergency</span>
                  <a href="tel:139" className="font-bold bg-white dark:bg-red-900/50 px-2 py-1 rounded">139</a>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Lost & Found */}
          <Card className="border-zinc-200 dark:border-zinc-800">
            <CardContent className="p-4 flex items-center gap-4">
              <div className="bg-zinc-100 dark:bg-zinc-800 p-3 rounded-full">
                <PackageOpen className="h-6 w-6 text-zinc-600 dark:text-zinc-400" />
              </div>
              <div>
                <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">Lost & Found</h3>
                <p className="text-xs text-zinc-500 mt-1">Report lost items at the Deputy Station Superintendent (DSS) office on Platform 1.</p>
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
