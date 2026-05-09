import fs from 'fs';
import path from 'path';

async function validateStations() {
  console.log('🚆 Starting Station Data Audit...');
  
  const stationsPath = path.join(process.cwd(), 'src/data/stations.json');
  if (!fs.existsSync(stationsPath)) {
    console.error('❌ stations.json not found!');
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(stationsPath, 'utf8'));
  const stations = Array.isArray(data) ? data : data.stations || [];

  console.log(`📊 Total stations found: ${stations.length}`);
  
  if (stations.length < 8000) {
    console.warn(`⚠️ Dataset seems small (${stations.length} stations). Expected 8000+ for production.`);
  }

  const coreStations = ['NDLS', 'BSB', 'SBC', 'YPR', 'CSMT', 'HWH'];
  for (const code of coreStations) {
    const found = stations.find(s => (s.code || s.id) === code);
    if (!found) {
      console.error(`❌ Core station ${code} missing from dataset!`);
      process.exit(1);
    } else {
      console.log(`✅ ${code} validated.`);
    }
  }

  console.log('✅ Station data validation complete.');
}

validateStations().catch(err => {
  console.error(err);
  process.exit(1);
});
