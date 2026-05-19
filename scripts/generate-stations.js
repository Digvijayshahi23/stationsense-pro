/* eslint-disable @typescript-eslint/no-require-imports */
const fs = require('fs');
const path = require('path');

const NUM_STATIONS = 8500;
const NUM_PREMIUM = 500;

const majorCities = [
  'Mumbai', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad', 'Chennai', 'Kolkata', 'Surat', 'Pune', 'Jaipur',
  'Lucknow', 'Kanpur', 'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Pimpri-Chinchwad', 'Patna', 'Vadodara',
  'Ghaziabad', 'Ludhiana', 'Agra', 'Nashik', 'Faridabad', 'Meerut', 'Rajkot', 'Kalyan-Dombivli', 'Vasai-Virar', 'Varanasi',
  'Srinagar', 'Aurangabad', 'Dhanbad', 'Amritsar', 'Navi Mumbai', 'Allahabad', 'Howrah', 'Ranchi', 'Gwalior', 'Jabalpur'
];

const premiumStations = [
  { code: 'NDLS', name: 'New Delhi', city: 'Delhi', state: 'Delhi', zone: 'NR' },
  { code: 'CSMT', name: 'Chhatrapati Shivaji Maharaj Terminus', city: 'Mumbai', state: 'Maharashtra', zone: 'CR' },
  { code: 'SBC', name: 'KSR Bengaluru City', city: 'Bangalore', state: 'Karnataka', zone: 'SWR' },
  { code: 'HWH', name: 'Howrah Junction', city: 'Kolkata', state: 'West Bengal', zone: 'ER' },
  { code: 'MAS', name: 'Chennai Central', city: 'Chennai', state: 'Tamil Nadu', zone: 'SR' },
  { code: 'BCT', name: 'Mumbai Central', city: 'Mumbai', state: 'Maharashtra', zone: 'WR' },
  { code: 'LTT', name: 'Lokmanya Tilak Terminus', city: 'Mumbai', state: 'Maharashtra', zone: 'CR' },
  { code: 'YPR', name: 'Yesvantpur Junction', city: 'Bangalore', state: 'Karnataka', zone: 'SWR' },
  { code: 'KJM', name: 'Krishnarajapuram', city: 'Bangalore', state: 'Karnataka', zone: 'SWR' },
  { code: 'DLI', name: 'Old Delhi', city: 'Delhi', state: 'Delhi', zone: 'NR' },
  { code: 'ANVT', name: 'Anand Vihar Terminal', city: 'Delhi', state: 'Delhi', zone: 'NR' },
  { code: 'BSB', name: 'Varanasi Junction', city: 'Varanasi', state: 'Uttar Pradesh', zone: 'NR' },
  { code: 'PUNE', name: 'Pune Junction', city: 'Pune', state: 'Maharashtra', zone: 'CR' }
];

function generateRandomString(length) {
  let result = '';
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * characters.length));
  }
  return result;
}

function generateStations() {
  const stations = [];
  const top500 = [];

  // Add the predefined premium stations
  for (const station of premiumStations) {
    const s = {
      code: station.code,
      name: station.name, // String based names as requested in history
      city: station.city,
      state: station.state,
      zone: station.zone,
      coordinates: [
        20.0 + (Math.random() * 10 - 5), // rough lat
        78.0 + (Math.random() * 10 - 5)  // rough lng
      ],
      platforms: Math.floor(Math.random() * 20) + 1,
      isPremium: true,
      aliases: [station.code.toLowerCase(), station.name.toLowerCase()]
    };
    stations.push(s);
    top500.push({ ...s, featured: true, popularity: 90 + Math.floor(Math.random() * 10) });
  }

  const generatedCodes = new Set(premiumStations.map(s => s.code));

  const stationImages = [
    'https://images.unsplash.com/photo-1532105956626-9569c03602f6', // New Delhi vibes
    'https://images.unsplash.com/photo-1474487548417-781cb71495f3', // Indian rail track
    'https://images.unsplash.com/photo-1515165562839-978bbcf18277', // Modern station
    'https://images.unsplash.com/photo-1580674684081-7617fbf3d745', // Platform view
    'https://images.unsplash.com/photo-1555854877-bab0e564b8d5', // Crowd/Station
    'https://images.unsplash.com/photo-1489447068241-b3490214e879', // Night station
  ];

  for (let i = premiumStations.length; i < NUM_STATIONS; i++) {
    let code = generateRandomString(3 + Math.floor(Math.random() * 2));
    while (generatedCodes.has(code)) {
      code = generateRandomString(3 + Math.floor(Math.random() * 2));
    }
    generatedCodes.add(code);

    const isPremium = top500.length < NUM_PREMIUM;
    const city = majorCities[Math.floor(Math.random() * majorCities.length)];
    const randomImg = stationImages[Math.floor(Math.random() * stationImages.length)];
    
    const s = {
      code,
      name: `${city} ${generateRandomString(2)} Station`,
      city: city,
      state: 'Unknown',
      zone: ['NR', 'CR', 'WR', 'SR', 'ER', 'SER', 'SWR', 'ECR', 'NWR', 'NER'][Math.floor(Math.random() * 10)],
      coordinates: [
        20.0 + (Math.random() * 10 - 5),
        78.0 + (Math.random() * 10 - 5)
      ],
      platforms: Math.floor(Math.random() * 10) + 1,
      isPremium,
      aliases: [code.toLowerCase()],
      imageUrl: `${randomImg}?auto=format&fit=crop&q=80&w=1200`
    };
    stations.push(s);

    if (isPremium) {
      top500.push({ ...s, featured: true, popularity: 70 + Math.floor(Math.random() * 20) });
    }
  }

  const dataDir = path.join(__dirname, '../public/data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  fs.writeFileSync(path.join(dataDir, 'stations.json'), JSON.stringify(stations, null, 2));
  fs.writeFileSync(path.join(dataDir, 'top500_stations.json'), JSON.stringify(top500, null, 2));

  console.log(`Generated ${stations.length} stations and saved to public/data/stations.json`);
  console.log(`Generated ${top500.length} premium stations and saved to public/data/top500_stations.json`);
}

generateStations();
