import { getStationByCode, searchStations, Station } from './station-data';
import { RailwayAPI, TrainStatus, PNRStatus, CrowdData } from './railway-api';

export type AIIntent = 'STATION_INFO' | 'PNR_STATUS' | 'LIVE_STATUS' | 'FACILITY' | 'NEARBY' | 'MAP' | 'GREETING' | 'UNKNOWN';

export interface AIResponse {
  intent: AIIntent;
  text: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data?: any;
  suggestions?: string[];
}

export async function processRailwayQuery(query: string, locale: string = 'en'): Promise<AIResponse> {
  const q = query.toLowerCase();

  const pnrMatch = q.match(/\b\d{10}\b/);
  if (pnrMatch) {
    const pnr = pnrMatch[0];
    const status = await RailwayAPI.getPNRStatus(pnr);
    return {
      intent: 'PNR_STATUS',
      text: locale === 'hi' 
        ? `यहाँ आपके PNR ${pnr} का स्टेटस है। आपकी यात्रा सुखद हो!` 
        : `Here is the status for your PNR ${pnr}. Have a safe journey!`,
      data: status,
      suggestions: ['Check train status', 'Station facilities']
    };
  }

  const foundStations = searchStations(query);
  const station = foundStations[0];

  if (station) {
    if (q.includes('train') || q.includes('status') || q.includes('arrival') || q.includes('departure')) {
      const liveStatus = await RailwayAPI.getLiveStationStatus(station.code);
      return {
        intent: 'LIVE_STATUS',
        text: locale === 'hi'
          ? `${station.name} पर ट्रेनों की लाइव स्थिति यहाँ दी गई है।`
          : `Here is the live train status at ${station.name}.`,
        data: { station, trains: liveStatus },
        suggestions: [`Food at ${station.code}`, `Hotels near ${station.code}`]
      };
    }

    if (q.includes('map') || q.includes('location') || q.includes('where')) {
      return {
        intent: 'MAP',
        text: locale === 'hi'
          ? `${station.name} का मैप यहाँ है।`
          : `Here is the visual map for ${station.name}.`,
        data: { station },
        suggestions: [`Facilities at ${station.code}`, `Live status ${station.code}`]
      };
    }

    if (q.includes('food') || q.includes('eat') || q.includes('charging') || q.includes('wifi') || q.includes('wheelchair')) {
      return {
        intent: 'FACILITY',
        text: locale === 'hi'
          ? `${station.name} पर उपलब्ध सुविधाएं यहाँ दी गई हैं।`
          : `Here are the facilities available at ${station.name}.`,
        data: { station, facilities: station.facilities },
        suggestions: [`Live status ${station.code}`, `Map of ${station.code}`]
      };
    }

    if (q.includes('hotel') || q.includes('stay') || q.includes('nearby') || q.includes('metro') || q.includes('bus')) {
      const hotels = await RailwayAPI.getNearbyHotels(station.code);
      return {
        intent: 'NEARBY',
        text: locale === 'hi'
          ? `${station.name} के पास रुकने और यात्रा के विकल्प यहाँ हैं।`
          : `Here are the stay and travel options near ${station.name}.`,
        data: { station, hotels },
        suggestions: [`Facilities at ${station.code}`, `SOS ${station.code}`]
      };
    }

    const crowd = await RailwayAPI.getCrowdData(station.code);
    return {
      intent: 'STATION_INFO',
      text: locale === 'hi'
        ? `${station.name} (${station.code}) के बारे में विस्तृत जानकारी यहाँ है।`
        : `Here is the detailed intelligence for ${station.name} (${station.code}).`,
      data: { station, crowd },
      suggestions: [`Live status ${station.code}`, `Facilities ${station.code}`, `Hotels near ${station.code}`]
    };
  }

  if (q.includes('hello') || q.includes('hi') || q.includes('hey') || q.includes('namaste')) {
    return {
      intent: 'GREETING',
      text: locale === 'hi'
        ? 'नमस्ते! मैं सेनसेई हूँ, आपका AI स्टेशन मास्टर। मैं आपकी कैसे मदद कर सकता हूँ?'
        : "Namaste! I'm Sensei, your AI station master. How can I assist your journey today?",
      suggestions: ['New Delhi station info', 'Check PNR 1234567890', 'Live status Mumbai']
    };
  }

  return {
    intent: 'UNKNOWN',
    text: locale === 'hi'
      ? "क्षमा करें, मुझे वह स्टेशन नहीं मिला। क्या आप स्टेशन का नाम या कोड फिर से बता सकते हैं?"
      : "I couldn't find that specific station. Could you please provide the station name or 4-letter code?",
    suggestions: ['NDLS Info', 'CSMT Live Status', 'SBC Facilities']
  };
}
