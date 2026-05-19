import type { Metadata } from "next";
import { getStationByCode } from "@/lib/station-data";
import { resolveStationImage } from "@/lib/image-resolver";
import { StationHero } from "@/components/station/StationHero";
import { LiveTrainStatus as PlatformStatus } from "@/components/station/live-train-status";
import { CrowdIntelligence } from "@/components/station/crowd-intelligence";
import { PremiumCard } from "@/components/ui/PremiumCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Suspense } from "react";
import { 
  Wifi, 
  Coffee, 
  Accessibility, 
  Map as MapIcon, 
  Hotel, 
  Car, 
  ShieldAlert, 
  Briefcase 
} from "lucide-react";
import { notFound } from "next/navigation";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string; locale: string }>;
}): Promise<Metadata> {
  const { code, locale } = await params;
  const station = getStationByCode(code);

  if (!station) return {};

  const title = `${station.name} (${station.code}) Railway Station Information | StationSense`;
  const description = `Live train status, platform info, crowd levels, and accessibility guide for ${station.name} (${station.code}) railway station in ${station.city}, ${station.state}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://stationsense.in/${locale}/stations/${code.toLowerCase()}`,
    },
    openGraph: {
      title,
      description,
      url: `https://stationsense.in/${locale}/stations/${code.toLowerCase()}`,
      images: [
        {
          url: `https://stationsense.in/api/og?station=${code}`,
          width: 1200,
          height: 630,
          alt: station.name,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function StationDetailPage({
  params,
}: {
  params: Promise<{ code: string }>
}) {
  const { code } = await params;
  const station = getStationByCode(code);

  if (!station) {
    notFound();
  }

  const imageUrl = await resolveStationImage(station.code, station.name);

  // Structured Data for SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TrainStation",
    "name": station.name,
    "identifier": station.code,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": station.city,
      "addressRegion": station.state,
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": station.lat,
      "longitude": station.lng
    },
    "image": imageUrl,
    "url": `https://stationsense.in/en/stations/${station.code.toLowerCase()}`
  };

  return (
    <main className="min-h-screen bg-stone-50 dark:bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <StationHero 
        station={{
          ...station,
          imageUrl,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
          category: (station as any).category || "A1",
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
          platforms: (station as any).platforms || 0
        }} 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-8">
            <PremiumCard className="p-0 border-none bg-transparent shadow-none" delay={0.2}>
              <PlatformStatus stationCode={station.code} />
            </PremiumCard>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <PremiumCard className="p-0 border-none bg-transparent shadow-none" delay={0.3}>
                <CrowdIntelligence stationCode={station.code} />
              </PremiumCard>
              <PremiumCard className="p-8" delay={0.4}>
                <h3 className="text-xl font-black flex items-center gap-3 mb-8">
                  <Briefcase className="w-6 h-6 text-primary" /> Hub Facilities
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { icon: Wifi, label: "Free RailWire", status: "Active" },
                    { icon: Coffee, label: "Food Hub", status: "Open" },
                    { icon: Accessibility, label: "Smart Access", status: "Available" },
                    { icon: Briefcase, label: "Cloak Room", status: "Open" }
                  ].map((facility, i) => (
                    <div key={i} className="flex flex-col p-4 bg-stone-100 dark:bg-white/5 rounded-2xl group cursor-pointer hover:bg-stone-200 dark:hover:bg-white/10 transition-colors">
                      <facility.icon className="w-6 h-6 text-primary mb-3" />
                      <span className="font-black text-sm">{facility.label}</span>
                      <span className="text-[10px] text-green-600 font-black uppercase tracking-widest">{facility.status}</span>
                    </div>
                  ))}
                </div>
              </PremiumCard>
            </div>

            <PremiumCard className="p-0 overflow-hidden h-[450px]" delay={0.5}>
              <div className="p-8 absolute top-0 left-0 z-10 pointer-events-none">
                <h3 className="text-xl font-black flex items-center gap-3 drop-shadow-md text-white">
                  <MapIcon className="w-6 h-6 text-primary" /> Live Layout
                </h3>
              </div>
              <div className="w-full h-full bg-stone-200 dark:bg-stone-900 flex flex-col items-center justify-center gap-4">
                <div className="relative w-20 h-20">
                  <div className="absolute inset-0 bg-primary/20 blur-xl animate-pulse rounded-full" />
                  <MapIcon className="relative w-20 h-20 text-primary/40" />
                </div>
                <p className="text-stone-500 font-black uppercase tracking-[0.2em] text-xs">Synchronizing Maps...</p>
              </div>
            </PremiumCard>
          </div>

          {/* Right Column: Sidebar info */}
          <div className="space-y-8">
            <PremiumCard className="p-8 bg-primary text-white border-none shadow-xl shadow-primary/20" delay={0.4}>
              <h3 className="text-xl font-black flex items-center gap-3 mb-6 text-white">
                <ShieldAlert className="w-6 h-6 text-white" /> Rapid Response
              </h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-stone-200 font-bold">Railway Help</span>
                  <span className="font-black text-3xl">139</span>
                </div>
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <span className="text-stone-200 font-bold">RPF Force</span>
                  <span className="font-black text-3xl">182</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-stone-200 font-bold">Medical Assist</span>
                  <span className="font-black text-3xl">102</span>
                </div>
              </div>
              <button className="w-full mt-8 py-4 bg-white text-primary font-black rounded-2xl shadow-2xl hover:scale-[1.02] active:scale-95 transition-all">
                TRIGGER SOS
              </button>
            </PremiumCard>

            <PremiumCard className="p-8" delay={0.5}>
              <h3 className="text-xl font-black flex items-center gap-3 mb-8">
                <Hotel className="w-6 h-6 text-primary" /> Premium Stays
              </h3>
              <div className="space-y-6">
                {[
                  { name: "The Taj Palace", dist: "0.5km", price: "₹8,500" },
                  { name: "Radisson Blu", dist: "1.2km", price: "₹6,200" },
                  { name: "Railway Yatri Niwas", dist: "0.1km", price: "₹800" }
                ].map((hotel, i) => (
                  <div key={i} className="flex justify-between items-center group cursor-pointer">
                    <div>
                      <p className="font-black group-hover:text-primary transition-colors">{hotel.name}</p>
                      <p className="text-xs text-stone-400 font-bold uppercase tracking-widest">{hotel.dist} from station</p>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-lg">{hotel.price}</p>
                      <p className="text-[10px] text-stone-400 font-black uppercase tracking-tighter">Per Night</p>
                    </div>
                  </div>
                ))}
              </div>
            </PremiumCard>

            <PremiumCard className="p-8" delay={0.6}>
              <h3 className="text-xl font-black flex items-center gap-3 mb-8">
                <Car className="w-6 h-6 text-primary" /> Hub Connectivity
              </h3>
              <div className="grid grid-cols-2 gap-4">
                {["Uber/Ola", "Metro Rail", "Bus Stand", "Auto Stand"].map((hub) => (
                  <div key={hub} className="p-4 bg-stone-100 dark:bg-white/5 rounded-2xl text-center group cursor-pointer hover:bg-stone-200 dark:hover:bg-white/10 transition-colors">
                    <span className="text-xs font-black uppercase tracking-widest">{hub}</span>
                  </div>
                ))}
              </div>
            </PremiumCard>
          </div>

        </div>
      </div>
    </main>
  );
}
