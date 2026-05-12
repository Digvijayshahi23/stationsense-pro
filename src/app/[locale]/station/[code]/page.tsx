import { notFound } from 'next/navigation';
import { searchEngine } from '@/lib/search-engine';
import { ImagePipeline } from '@/components/station/image-pipeline';
import { MapEmbed } from '@/components/station/map-embed';
import { FacilityLocator } from '@/components/station/facility-locator';
import { LiveTrainStatus } from '@/components/station/live-train-status';
import { CrowdIntelligence } from '@/components/station/crowd-intelligence';
import { EmergencyPanel } from '@/components/station/emergency-panel';
import { ComfortGuide } from '@/components/station/comfort-guide';
import { HotelsTransport } from '@/components/station/hotels-transport';
import { LostFound } from '@/components/station/lost-found';
import { WheelchairGuide } from '@/components/station/wheelchair-guide';
import { StationGallery } from '@/components/station/station-gallery';
import { Badge } from '@/components/ui/badge';
import { StationContextManager } from '@/components/station/station-context-manager';
import {
  MapPin, Train, Accessibility, Sofa,
  Hotel, Users, Shield, PackageOpen, Star, Zap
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
    <div className="min-h-screen bg-[#fdfbf7] dark:bg-[#0c0a09] pb-20">
      <StationContextManager code={station.code} />
      {/* Hero Section */}
      <div className="relative h-[420px] sm:h-[480px] w-full">
        <ImagePipeline
          stationCode={station.code}
          stationName={station.name}
          className="absolute inset-0"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-900/50 to-stone-900/20" />

        {/* Station Info Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 max-w-7xl mx-auto text-white">
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <Badge className="bg-gradient-to-r from-green-500 to-emerald-600 text-white border-none font-bold px-3 py-1 text-sm shadow-lg">
              {station.code}
            </Badge>
            <Badge variant="outline" className="text-stone-200 border-stone-400/50 backdrop-blur-sm">
              Zone: {station.zone}
            </Badge>
            {station.isPremium && (
              <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 text-white border-none font-bold px-3 py-1 text-sm flex items-center gap-1">
                <Star className="h-3 w-3" /> Premium Hub
              </Badge>
            )}
          </div>
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-3">
            {station.name}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-stone-300 text-sm">
            <span className="flex items-center gap-1.5"><MapPin className="h-4 w-4 text-green-400" /> {station.city}, {station.state}</span>
            <span className="flex items-center gap-1.5"><Train className="h-4 w-4" /> {station.platforms} Platforms</span>
            <span className="flex items-center gap-1.5"><Zap className="h-4 w-4 text-amber-400" /> Live Intelligence</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Column */}
        <div className="lg:col-span-2 space-y-10">
          {/* Live Trains */}
          <section>
            <LiveTrainStatus stationCode={station.code} />
          </section>

          {/* Gallery */}
          <StationGallery stationCode={station.code} stationName={station.name} />

          {/* Facilities */}
          <section>
            <h2 className="font-heading text-2xl font-bold mb-5 text-stone-900 dark:text-white flex items-center gap-2">
              <MapPin className="text-green-500 h-6 w-6" /> Station Facilities
            </h2>
            <FacilityLocator />
          </section>

          {/* Wheelchair & Senior */}
          <section>
            <h2 className="font-heading text-2xl font-bold mb-5 text-stone-900 dark:text-white flex items-center gap-2">
              <Accessibility className="text-blue-500 h-6 w-6" /> Wheelchair & Senior Guide
            </h2>
            <WheelchairGuide />
          </section>

          {/* Comfort Guide */}
          <section>
            <h2 className="font-heading text-2xl font-bold mb-5 text-stone-900 dark:text-white flex items-center gap-2">
              <Sofa className="text-purple-500 h-6 w-6" /> Train Delay Comfort Guide
            </h2>
            <ComfortGuide />
          </section>

          {/* Hotels & Transport */}
          <section>
            <h2 className="font-heading text-2xl font-bold mb-5 text-stone-900 dark:text-white flex items-center gap-2">
              <Hotel className="text-amber-500 h-6 w-6" /> Hotels & Transport
            </h2>
            <HotelsTransport />
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Map */}
          <MapEmbed lat={station.coordinates[0]} lng={station.coordinates[1]} stationName={station.name} />

          {/* Crowd Intelligence */}
          <CrowdIntelligence stationCode={station.code} />

          {/* Emergency */}
          <EmergencyPanel />

          {/* Lost & Found */}
          <LostFound />
        </div>
      </div>
    </div>
  );
}
