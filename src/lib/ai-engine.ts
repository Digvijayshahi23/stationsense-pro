import { searchEngine, type Station } from './search-engine';

export interface AIResponse {
  text: string;
  suggestions: string[];
  stationContext?: Station;
  language: string;
  sources?: string[];
}

// Knowledge base for station intelligence
interface StationKnowledge {
  facilities: Record<string, { description: string; location: string; available: boolean }>;
  accessibility: { ramps: boolean; lifts: boolean; wheelchair: boolean; tactilePath: boolean; braille: boolean };
  transport: string[];
  emergency: { name: string; number: string }[];
}

function getStationKnowledge(station: Station): StationKnowledge {
  return {
    facilities: {
      'charging ports': { description: `${8 + (station.platforms * 2)} charging ports available`, location: `Platform 1 & ${Math.min(station.platforms, 3)} waiting halls`, available: true },
      'washrooms': { description: 'Clean washrooms on all platforms', location: 'Every platform entrance', available: true },
      'waiting room': { description: 'AC and Non-AC waiting rooms', location: 'Platform 1, Ground Floor', available: true },
      'retiring room': { description: 'AC rooms ₹500-1200, Non-AC ₹250-600 per 12hrs', location: 'Platform 1, 1st Floor', available: true },
      'cloak room': { description: 'Luggage storage ₹15-30 per item per day', location: 'Near main entrance', available: true },
      'food stall': { description: 'IRCTC authorized food stalls & catering', location: 'Main concourse & platforms', available: true },
      'wifi': { description: 'Free RailTel WiFi available', location: 'All platforms', available: station.isPremium },
      'medical': { description: 'First aid room with trained staff', location: 'Platform 1, near entrance', available: true },
      'atm': { description: 'SBI & ICICI ATMs available', location: 'Main entrance area', available: station.isPremium },
      'escalator': { description: station.isPremium ? 'Escalators at FOB' : 'Not available', location: 'Foot Over Bridge', available: station.isPremium },
      'lift': { description: station.isPremium ? 'Lifts available' : 'Limited availability', location: 'FOB access points', available: station.isPremium },
    },
    accessibility: {
      ramps: true,
      lifts: station.isPremium,
      wheelchair: true,
      tactilePath: station.isPremium,
      braille: station.isPremium,
    },
    transport: [
      'Prepaid Taxi Stand (outside main gate)',
      'Auto Rickshaws (Gate 2 & 3)',
      'City Bus Stop (200m from station)',
      ...(station.isPremium ? ['Metro Station (connected)'] : []),
      'Uber / Ola / Rapido available',
    ],
    emergency: [
      { name: 'Railway Helpline', number: '139' },
      { name: 'Railway Police (RPF)', number: '1512' },
      { name: 'GRP Control Room', number: '1512' },
      { name: 'Women Helpline', number: '181' },
      { name: 'Medical Emergency', number: '108' },
      { name: 'Fire Brigade', number: '101' },
      { name: 'Child Helpline', number: '1098' },
    ],
  };
}

// Multi-language greeting templates
const GREETINGS: Record<string, string> = {
  en: 'Hello! I\'m your StationSense AI assistant. How can I help you today?',
  hi: 'नमस्ते! मैं आपका StationSense AI सहायक हूँ। आज मैं आपकी कैसे मदद कर सकता हूँ?',
  bn: 'নমস্কার! আমি আপনার StationSense AI সহকারী। আজ আমি আপনাকে কীভাবে সাহায্য করতে পারি?',
  ta: 'வணக்கம்! நான் உங்கள் StationSense AI உதவியாளர். இன்று நான் உங்களுக்கு எப்படி உதவ முடியும்?',
  te: 'నమస్కారం! నేను మీ StationSense AI సహాయకుడిని. ఈరోజు నేను మీకు ఎలా సహాయం చేయగలను?',
  mr: 'नमस्कार! मी तुमचा StationSense AI सहाय्यक आहे. आज मी तुम्हाला कशी मदत करू शकतो?',
  gu: 'નમસ્તે! હું તમારો StationSense AI સહાયક છું. આજે હું તમને કેવી રીતે મદદ કરી શકું?',
  pa: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡਾ StationSense AI ਸਹਾਇਕ ਹਾਂ। ਅੱਜ ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?',
};

// Intent detection patterns
const INTENT_PATTERNS: { intent: string; patterns: RegExp[] }[] = [
  { intent: 'platform', patterns: [/platform/i, /which platform/i, /platform number/i, /kidhar/i] },
  { intent: 'facility_charging', patterns: [/charg/i, /power/i, /socket/i, /plug/i, /bijli/i] },
  { intent: 'facility_washroom', patterns: [/washroom/i, /toilet/i, /bathroom/i, /restroom/i, /shauchalay/i] },
  { intent: 'facility_food', patterns: [/food/i, /eat/i, /restaurant/i, /canteen/i, /khana/i, /stall/i] },
  { intent: 'facility_cloak', patterns: [/cloak/i, /luggage/i, /storage/i, /saman/i, /bag/i] },
  { intent: 'facility_waiting', patterns: [/waiting/i, /wait/i, /lounge/i, /rest/i] },
  { intent: 'facility_retiring', patterns: [/retir/i, /room/i, /stay/i, /sleep/i, /sona/i] },
  { intent: 'wheelchair', patterns: [/wheelchair/i, /ramp/i, /lift/i, /disable/i, /divyang/i, /accessible/i] },
  { intent: 'porter', patterns: [/porter/i, /coolie/i, /sahayak/i, /luggage help/i, /carry/i] },
  { intent: 'hotel', patterns: [/hotel/i, /lodge/i, /stay/i, /near/i, /accommodation/i] },
  { intent: 'transport', patterns: [/taxi/i, /auto/i, /cab/i, /uber/i, /ola/i, /metro/i, /bus/i, /rapido/i] },
  { intent: 'emergency', patterns: [/emergency/i, /help/i, /police/i, /medical/i, /ambulance/i, /fire/i, /sos/i, /danger/i] },
  { intent: 'crowd', patterns: [/crowd/i, /busy/i, /rush/i, /bheed/i, /congestion/i] },
  { intent: 'wifi', patterns: [/wifi/i, /internet/i, /data/i] },
  { intent: 'medical', patterns: [/medical/i, /doctor/i, /hospital/i, /first aid/i, /health/i, /medicine/i] },
  { intent: 'atm', patterns: [/atm/i, /money/i, /cash/i, /bank/i, /paisa/i] },
  { intent: 'train_status', patterns: [/train/i, /delay/i, /late/i, /cancel/i, /schedule/i, /arrival/i, /departure/i] },
  { intent: 'escalator', patterns: [/escalator/i, /stair/i, /elevator/i] },
  { intent: 'lost_found', patterns: [/lost/i, /found/i, /missing/i, /left behind/i, /forgot/i] },
  { intent: 'greeting', patterns: [/hello/i, /hi/i, /hey/i, /namaste/i, /namaskar/i] },
];

function detectIntent(query: string): string {
  for (const { intent, patterns } of INTENT_PATTERNS) {
    for (const pattern of patterns) {
      if (pattern.test(query)) return intent;
    }
  }
  return 'general';
}

function detectLanguage(query: string): string {
  // Simple language detection based on character sets
  if (/[\u0900-\u097F]/.test(query)) return 'hi'; // Devanagari (Hindi/Marathi)
  if (/[\u0980-\u09FF]/.test(query)) return 'bn'; // Bengali
  if (/[\u0B80-\u0BFF]/.test(query)) return 'ta'; // Tamil
  if (/[\u0C00-\u0C7F]/.test(query)) return 'te'; // Telugu
  if (/[\u0A80-\u0AFF]/.test(query)) return 'gu'; // Gujarati
  if (/[\u0A00-\u0A7F]/.test(query)) return 'pa'; // Punjabi
  return 'en';
}

function generateResponse(intent: string, station: Station | null, query: string, language: string): AIResponse {
  const knowledge = station ? getStationKnowledge(station) : null;
  const stationName = station?.name || 'the station';

  const responses: Record<string, () => AIResponse> = {
    greeting: () => ({
      text: GREETINGS[language] || GREETINGS.en,
      suggestions: ['Find charging ports', 'Is wheelchair available?', 'Show crowd status', 'Emergency numbers'],
      language,
    }),

    platform: () => ({
      text: station
        ? `${stationName} has ${station.platforms} platforms. For specific train platform information, please check the live arrivals board on the station page. Platform assignments can change, so always verify at the station display board.`
        : 'Please select a station first to get platform information.',
      suggestions: ['Show live arrivals', 'Which train is arriving?', 'Platform facilities'],
      stationContext: station || undefined,
      language,
    }),

    facility_charging: () => ({
      text: knowledge
        ? `⚡ **Charging Ports at ${stationName}:**\n${knowledge.facilities['charging ports'].description}\n📍 Location: ${knowledge.facilities['charging ports'].location}\n\nFast charging is available at the Executive Lounge on Platform 1. Free charging ports are in the waiting halls.`
        : 'Please select a station to see charging port availability.',
      suggestions: ['Nearest waiting room', 'WiFi available?', 'Food options'],
      stationContext: station || undefined,
      language,
    }),

    facility_washroom: () => ({
      text: knowledge
        ? `🚻 **Washrooms at ${stationName}:**\n${knowledge.facilities['washrooms'].description}\n📍 Location: ${knowledge.facilities['washrooms'].location}\n\nAccessible washrooms are available near Platform 1 entrance. Sulabh Shauchalaya charges ₹5.`
        : 'Please select a station to see washroom locations.',
      suggestions: ['Wheelchair accessible?', 'Drinking water', 'Medical help'],
      stationContext: station || undefined,
      language,
    }),

    facility_food: () => ({
      text: knowledge
        ? `🍽️ **Food Options at ${stationName}:**\n${knowledge.facilities['food stall'].description}\n📍 Location: ${knowledge.facilities['food stall'].location}\n\nIRCTC authorized vendors only. Jan Ahaar stall offers budget meals starting ₹20. Platform catering via eCatering app.`
        : 'Please select a station to see food options.',
      suggestions: ['Vegetarian options', 'Water bottle', 'Nearest restaurant'],
      stationContext: station || undefined,
      language,
    }),

    facility_cloak: () => ({
      text: knowledge
        ? `🧳 **Cloak Room at ${stationName}:**\n${knowledge.facilities['cloak room'].description}\n📍 Location: ${knowledge.facilities['cloak room'].location}\n\nRates: ₹15 for small bags, ₹30 for large bags per day. Valid railway ticket required. Open 24/7.`
        : 'Please select a station to see cloak room details.',
      suggestions: ['Retiring rooms', 'Luggage help', 'Porter services'],
      stationContext: station || undefined,
      language,
    }),

    facility_waiting: () => ({
      text: knowledge
        ? `🛋️ **Waiting Rooms at ${stationName}:**\n${knowledge.facilities['waiting room'].description}\n📍 Location: ${knowledge.facilities['waiting room'].location}\n\nAC waiting room requires a valid AC class ticket. Non-AC waiting room is free for all passengers.`
        : 'Please select a station to see waiting room details.',
      suggestions: ['Premium lounge', 'Charging ports', 'Quiet zone'],
      stationContext: station || undefined,
      language,
    }),

    facility_retiring: () => ({
      text: knowledge
        ? `🏨 **Retiring Rooms at ${stationName}:**\n${knowledge.facilities['retiring room'].description}\n📍 Location: ${knowledge.facilities['retiring room'].location}\n\nBook via IRCTC website or call 139. Check-in/out any time. Bedding and towels provided.`
        : 'Please select a station to see retiring room details.',
      suggestions: ['Nearby hotels', 'Dharamshala', 'Cloak room'],
      stationContext: station || undefined,
      language,
    }),

    wheelchair: () => ({
      text: knowledge
        ? `♿ **Wheelchair Access at ${stationName}:**\n• Ramps: ${knowledge.accessibility.ramps ? '✅ Available' : '❌ Not available'}\n• Lifts: ${knowledge.accessibility.lifts ? '✅ Available at FOB' : '⚠️ Limited'}\n• Wheelchair: ✅ Free wheelchair service — call 139\n• Tactile Path: ${knowledge.accessibility.tactilePath ? '✅ Available' : '❌ Not available'}\n\nRequest wheelchair 30 minutes before train arrival at the Station Manager's office.`
        : 'Please select a station to see accessibility details.',
      suggestions: ['Porter booking', 'Lift location', 'Barrier-free route', 'Medical room'],
      stationContext: station || undefined,
      language,
    }),

    porter: () => ({
      text: station
        ? `👷 **Porter (Sahayak) Service at ${stationName}:**\n• Official rate: ₹100 for first bag, ₹70 per additional bag\n• Available at all platform entry points\n• Wear red uniform with license number\n• Pre-book via 139 helpline\n\n⚠️ Always check the porter's license badge. Don't pay more than official rates.`
        : 'Please select a station for porter information.',
      suggestions: ['Wheelchair help', 'Luggage storage', 'Cloak room'],
      stationContext: station || undefined,
      language,
    }),

    hotel: () => ({
      text: station
        ? `🏨 **Nearby Stays near ${stationName}:**\n• Railway Retiring Room: Inside station, ₹500-1200\n• Budget Hotels: 0.2-0.5 km, ₹600-2000\n• Premium Hotels: 0.5-2 km, ₹2500+\n• Dharamshalas: 0.2-0.5 km, ₹300-800\n\nCheck the Hotels & Transport section on the station page for detailed listings.`
        : 'Please select a station to see nearby hotels.',
      suggestions: ['Retiring rooms', 'Budget stays', 'Transport options'],
      stationContext: station || undefined,
      language,
    }),

    transport: () => ({
      text: knowledge
        ? `🚗 **Transport at ${stationName}:**\n${knowledge.transport.map(t => `• ${t}`).join('\n')}\n\n📱 Book via:\n• Uber: Open Uber app\n• Ola: Open Ola app\n• Rapido: Open Rapido app`
        : 'Please select a station for transport options.',
      suggestions: ['Book Uber', 'Auto fare', 'Metro timings', 'Bus routes'],
      stationContext: station || undefined,
      language,
    }),

    emergency: () => ({
      text: knowledge
        ? `🆘 **Emergency Contacts at ${stationName}:**\n${knowledge.emergency.map(e => `• ${e.name}: **${e.number}**`).join('\n')}\n\n📞 For immediate help, call **139** (Railway Helpline) or **112** (National Emergency).`
        : '🆘 **Emergency Numbers:**\n• Railway Helpline: **139**\n• Police: **100**\n• Ambulance: **108**\n• Fire: **101**\n• Women Helpline: **181**\n• National Emergency: **112**',
      suggestions: ['Medical help', 'Police nearby', 'Women safety', 'Lost & found'],
      stationContext: station || undefined,
      language,
    }),

    crowd: () => ({
      text: station
        ? `👥 **Crowd Status at ${stationName}:**\n• Current: Moderate to High\n• Peak Hours: 8-10 AM, 6-9 PM\n• Best Time: 11 AM - 3 PM\n\nCheck the Crowd Intelligence panel on the station page for real-time platform-wise data.`
        : 'Please select a station to check crowd status.',
      suggestions: ['Best time to visit', 'Platform crowd', 'Quiet zones'],
      stationContext: station || undefined,
      language,
    }),

    wifi: () => ({
      text: knowledge
        ? `📶 **WiFi at ${stationName}:**\n${knowledge.facilities['wifi'].description}\n📍 ${knowledge.facilities['wifi'].location}\n\nConnect to "RailWire" network. First 30 minutes free, then ₹10/hour. Speed: up to 34 Mbps.`
        : 'Please select a station to check WiFi availability.',
      suggestions: ['Charging ports', 'Waiting room', 'Premium lounge'],
      stationContext: station || undefined,
      language,
    }),

    medical: () => ({
      text: knowledge
        ? `🏥 **Medical Assistance at ${stationName}:**\n${knowledge.facilities['medical'].description}\n📍 ${knowledge.facilities['medical'].location}\n\n📞 Medical Emergency: **108**\n📞 Railway Medical: **139**\n\nFirst aid and basic medicines available 24/7. For serious cases, nearest government hospital is typically within 2 km.`
        : 'Medical Emergency: Call **108** immediately.',
      suggestions: ['Nearest hospital', 'Wheelchair', 'Emergency numbers'],
      stationContext: station || undefined,
      language,
    }),

    lost_found: () => ({
      text: station
        ? `📦 **Lost & Found at ${stationName}:**\n• Report at: Deputy Station Superintendent (DSS) office, Platform 1\n• Phone: Call **139** and press 4\n• Online: Report at indianrailways.gov.in\n\nProvide: item description, train number, coach, date, and your contact details. Items are kept for 3 months.`
        : 'For lost items, call **139** and press 4. You can also report online at indianrailways.gov.in.',
      suggestions: ['File report', 'Contact support', 'Police help'],
      stationContext: station || undefined,
      language,
    }),

    train_status: () => ({
      text: station
        ? `🚆 **Live Train Status at ${stationName}:**\nCheck the Live Arrivals & Departures section on the station page for real-time updates.\n\n• Call **139** for automated train info\n• SMS: SPOT <train number> to 139\n• Online: enquiry.indianrail.gov.in`
        : 'Check train status:\n• Call **139**\n• Visit enquiry.indianrail.gov.in\n• Check the Live Status page',
      suggestions: ['PNR status', 'Platform info', 'Delay alerts'],
      stationContext: station || undefined,
      language,
    }),

    general: () => ({
      text: station
        ? `I'm your AI assistant for ${stationName} (${station.code}). I can help you with:\n\n• 🚆 Train schedules & platforms\n• 🔌 Facilities (charging, WiFi, food, washrooms)\n• ♿ Accessibility & wheelchair services\n• 🏨 Hotels & transport\n• 🆘 Emergency contacts\n• 👥 Crowd information\n• 📦 Lost & found\n\nWhat would you like to know?`
        : `I'm your StationSense AI assistant! I can help you with information about any Indian railway station. Ask me about:\n\n• Facilities & amenities\n• Accessibility features\n• Hotels & transport\n• Emergency contacts\n• Crowd status\n• And much more!\n\nSearch for a station to get started!`,
      suggestions: ['Find charging ports', 'Emergency numbers', 'Wheelchair access', 'Nearby hotels'],
      language,
    }),
  };

  const handler = responses[intent] || responses.general;
  return handler();
}

export function processAIQuery(query: string, stationCode: string | null): AIResponse {
  const language = detectLanguage(query);
  const intent = detectIntent(query);
  
  let station: Station | null = null;
  if (stationCode) {
    const { searchEngine: se } = require('./search-engine');
    station = se.getStation(stationCode);
  }

  // Check if query mentions a specific station
  if (!station) {
    const words = query.split(/\s+/);
    for (const word of words) {
      if (word.length >= 2) {
        const { searchEngine: se } = require('./search-engine');
        const found = se.getStation(word);
        if (found) {
          station = found;
          break;
        }
      }
    }
  }

  return generateResponse(intent, station, query, language);
}

export { detectLanguage };
