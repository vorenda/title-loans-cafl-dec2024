import fs from 'fs'
import path from 'path'

// Manually load .env file BEFORE importing config
const envPath = path.resolve(process.cwd(), '.env')
const envContent = fs.readFileSync(envPath, 'utf-8')
envContent.split('\n').forEach(line => {
  const trimmedLine = line.trim()
  if (trimmedLine && !trimmedLine.startsWith('#')) {
    const [key, ...values] = trimmedLine.split('=')
    if (key && values.length > 0) {
      process.env[key] = values.join('=').trim()
    }
  }
})

console.log('Environment loaded:', {
  DATABASE_URI: process.env.DATABASE_URI,
  PAYLOAD_SECRET: process.env.PAYLOAD_SECRET ? 'Set' : 'Missing',
  PORT: process.env.PORT
})

// NOW import config after env is set
import { getPayload } from 'payload'
import config from '../src/payload.config'

const locations = [
  {
    name: "Los Angeles",
    slug: "los-angeles-ca",
    stateCode: "CA",
    stateName: "California",
    county: "Los Angeles County",
    population: 3898747,
    areaCode: "213",
    localPhone: "(213) 555-0123",
    landmarks: [
      { landmark: "Griffith Observatory" },
      { landmark: "Hollywood Sign" },
      { landmark: "Santa Monica Pier" },
      { landmark: "Getty Center" },
      { landmark: "Staples Center (Crypto.com Arena)" }
    ],
    highways: [
      { highway: "I-405 (San Diego Freeway)" },
      { highway: "I-10 (Santa Monica Freeway)" },
      { highway: "US-101 (Hollywood Freeway)" },
      { highway: "I-710 (Long Beach Freeway)" },
      { highway: "I-5 (Golden State Freeway)" }
    ],
    exits: [
      { exit: "I-405 Exit 53 (Sunset Blvd - Hollywood)" },
      { exit: "I-10 Exit 8 (Downtown LA)" },
      { exit: "I-5 Exit 74 (Downtown LA)" }
    ],
    latitude: 34.0522,
    longitude: -118.2437
  },
  {
    name: "San Diego",
    slug: "san-diego-ca",
    stateCode: "CA",
    stateName: "California",
    county: "San Diego County",
    population: 1423851,
    areaCode: "619",
    localPhone: "(619) 555-0124",
    landmarks: [
      { landmark: "San Diego Zoo" },
      { landmark: "Balboa Park" },
      { landmark: "Torrey Pines State Reserve" },
      { landmark: "USS Midway Museum" },
      { landmark: "Sunset Cliffs Natural Park" }
    ],
    highways: [
      { highway: "I-5 (Santa Fe Freeway)" },
      { highway: "I-8 (Kumeyaay Highway)" },
      { highway: "I-805 (South Bay Freeway)" },
      { highway: "CA-163 (Cabrillo Freeway)" },
      { highway: "US-101 (Pacific Coast Highway)" }
    ],
    exits: [
      { exit: "I-5 Exit 17 (Downtown San Diego)" },
      { exit: "I-5 Exit 27 (Balboa Park)" },
      { exit: "I-8 Exit 9 (Mission Valley)" }
    ],
    latitude: 32.7157,
    longitude: -117.1611
  },
  {
    name: "San Jose",
    slug: "san-jose-ca",
    stateCode: "CA",
    stateName: "California",
    county: "Santa Clara County",
    population: 1013240,
    areaCode: "408",
    localPhone: "(408) 555-0125",
    landmarks: [
      { landmark: "Tech Museum of Innovation" },
      { landmark: "San Jose Museum of Art" },
      { landmark: "Happy Hollow Park & Zoo" },
      { landmark: "Winchester Mystery House" },
      { landmark: "Christmas in the Park" }
    ],
    highways: [
      { highway: "I-280 (Junipero Serra Freeway)" },
      { highway: "US-101 (Bayshore Freeway)" },
      { highway: "I-880 (Nimitz Freeway)" },
      { highway: "CA-87 (Guadalupe Parkway)" },
      { highway: "CA-85 (Santa Cruz Freeway)" }
    ],
    exits: [
      { exit: "US-101 Exit 47 (Downtown San Jose)" },
      { exit: "I-280 Exit 33 (Downtown)" },
      { exit: "CA-87 Exit 10 (Tech Park)" }
    ],
    latitude: 37.3382,
    longitude: -121.8863
  },
  {
    name: "San Francisco",
    slug: "san-francisco-ca",
    stateCode: "CA",
    stateName: "California",
    county: "San Francisco County",
    population: 873965,
    areaCode: "415",
    localPhone: "(415) 555-0126",
    landmarks: [
      { landmark: "Golden Gate Bridge" },
      { landmark: "Cable Cars" },
      { landmark: "Alcatraz Island" },
      { landmark: "Painted Ladies (Victorian Houses)" },
      { landmark: "Transamerica Pyramid" }
    ],
    highways: [
      { highway: "US-101 (Bayshore Freeway)" },
      { highway: "I-80 (Eastshore Freeway)" },
      { highway: "CA-1 (Pacific Coast Highway)" },
      { highway: "CA-35 (Skyline Boulevard)" },
      { highway: "I-280 (Junipero Serra Freeway)" }
    ],
    exits: [
      { exit: "US-101 Exit 428 (Golden Gate Bridge)" },
      { exit: "I-80 Exit 2 (Ferry Building)" },
      { exit: "US-101 Exit 433 (South Bay)" }
    ],
    latitude: 37.7749,
    longitude: -122.4194
  },
  {
    name: "Fresno",
    slug: "fresno-ca",
    stateCode: "CA",
    stateName: "California",
    county: "Fresno County",
    population: 542107,
    areaCode: "559",
    localPhone: "(559) 555-0127",
    landmarks: [
      { landmark: "Forestiere Underground Gardens" },
      { landmark: "Fresno Metropolitan Museum" },
      { landmark: "Roeding Park" },
      { landmark: "Tower Theatre" },
      { landmark: "Sequoia National Park (nearby)" }
    ],
    highways: [
      { highway: "I-99 (State Route 99)" },
      { highway: "CA-41 (Yosemite Freeway)" },
      { highway: "CA-180 (Kings Canyon Highway)" },
      { highway: "CA-168 (High Sierra Access Road)" },
      { highway: "US-395 (Inyo Kern Freeway)" }
    ],
    exits: [
      { exit: "CA-99 Exit 155 (Downtown Fresno)" },
      { exit: "CA-41 Exit 87 (Highway 99)" },
      { exit: "CA-180 Exit 16 (Highway 41)" }
    ],
    latitude: 36.7378,
    longitude: -119.7871
  },
  {
    name: "Miami",
    slug: "miami-fl",
    stateCode: "FL",
    stateName: "Florida",
    county: "Miami-Dade County",
    population: 467963,
    areaCode: "305",
    localPhone: "(305) 555-0128",
    landmarks: [
      { landmark: "Art Deco Historic District" },
      { landmark: "Wynwood Walls (Murals)" },
      { landmark: "Vizcaya Museum & Gardens" },
      { landmark: "Pérez Art Museum Miami" },
      { landmark: "South Pointe Park" }
    ],
    highways: [
      { highway: "I-95 (Atlantic Coast Freeway)" },
      { highway: "Floridas Turnpike" },
      { highway: "US-441 (Dixie Highway)" },
      { highway: "I-395 (Dolphin Express)" },
      { highway: "Biscayne Boulevard (US-1)" }
    ],
    exits: [
      { exit: "I-95 Exit 12 (Downtown Miami)" },
      { exit: "I-95 Exit 15 (Wynwood)" },
      { exit: "I-395 Exit 2A (Wynwood Walls)" }
    ],
    latitude: 25.7617,
    longitude: -80.1918
  },
  {
    name: "Orlando",
    slug: "orlando-fl",
    stateCode: "FL",
    stateName: "Florida",
    county: "Orange County",
    population: 307573,
    areaCode: "407",
    localPhone: "(407) 555-0129",
    landmarks: [
      { landmark: "Walt Disney World Resort" },
      { landmark: "Universal Orlando Resort" },
      { landmark: "SeaWorld Orlando" },
      { landmark: "Kennedy Space Center (nearby)" },
      { landmark: "Icon Park" }
    ],
    highways: [
      { highway: "I-4 (Dwight D. Eisenhower Freeway)" },
      { highway: "Floridas Turnpike" },
      { highway: "US-441 (Orange Blossom Trail)" },
      { highway: "SR-408 (East-West Expressway)" },
      { highway: "SR-417 (Central Florida Expressway)" }
    ],
    exits: [
      { exit: "I-4 Exit 67 (Magic Kingdom/Disney)" },
      { exit: "I-4 Exit 75A (Universal Orlando)" },
      { exit: "I-4 Exit 62 (Downtown Orlando)" }
    ],
    latitude: 28.5383,
    longitude: -81.3792
  },
  {
    name: "Tampa",
    slug: "tampa-fl",
    stateCode: "FL",
    stateName: "Florida",
    county: "Hillsborough County",
    population: 399700,
    areaCode: "813",
    localPhone: "(813) 555-0130",
    landmarks: [
      { landmark: "Busch Gardens Tampa Bay" },
      { landmark: "Florida Aquarium" },
      { landmark: "Ybor City Historic District" },
      { landmark: "Hyde Park (Shopping/Dining)" },
      { landmark: "Lowry Park Zoo" }
    ],
    highways: [
      { highway: "I-275 (Lee Roy Selmon Expressway)" },
      { highway: "I-4 (Dwight D. Eisenhower Freeway)" },
      { highway: "I-75 (Sunshine State Freeway)" },
      { highway: "Floridas Turnpike" },
      { highway: "US-41 (Tampa Bay Bypass)" }
    ],
    exits: [
      { exit: "I-275 Exit 41 (Downtown Tampa)" },
      { exit: "I-75 Exit 254 (Busch Gardens)" },
      { exit: "I-4 Exit 2 (Westshore)" }
    ],
    latitude: 27.9506,
    longitude: -82.4572
  },
  {
    name: "Jacksonville",
    slug: "jacksonville-fl",
    stateCode: "FL",
    stateName: "Florida",
    county: "Duval County",
    population: 949611,
    areaCode: "904",
    localPhone: "(904) 555-0131",
    landmarks: [
      { landmark: "St. Johns River" },
      { landmark: "Riverside/Five Points Historic District" },
      { landmark: "MOSH (Museum of Science & History)" },
      { landmark: "Cummer Museum of Art & Gardens" },
      { landmark: "Downtown Jacksonville Skyline" }
    ],
    highways: [
      { highway: "I-95 (Atlantic Coast Freeway)" },
      { highway: "I-10 (Trenton to Jacksonville Freeway)" },
      { highway: "US-1 (Atlantic Highway)" },
      { highway: "US-17 (North-South Highway)" },
      { highway: "SR-13 (San Marco Avenue)" }
    ],
    exits: [
      { exit: "I-95 Exit 353 (Downtown Jacksonville)" },
      { exit: "I-10 Exit 356A (Downtown)" },
      { exit: "I-95 Exit 347 (Southside)" }
    ],
    latitude: 30.3322,
    longitude: -81.6557
  },
  {
    name: "Fort Lauderdale",
    slug: "fort-lauderdale-fl",
    stateCode: "FL",
    stateName: "Florida",
    county: "Broward County",
    population: 182760,
    areaCode: "954",
    localPhone: "(954) 555-0132",
    landmarks: [
      { landmark: "Las Olas Boulevard (Shopping/Dining)" },
      { landmark: "Beach at Fort Lauderdale" },
      { landmark: "Riverwalk" },
      { landmark: "Museum of Discovery & Science" },
      { landmark: "Bahia Mar Marina (Yachts)" }
    ],
    highways: [
      { highway: "I-95 (Atlantic Coast Freeway)" },
      { highway: "I-595 (Cypress Creek Freeway)" },
      { highway: "Floridas Turnpike" },
      { highway: "US-1 (Federal Highway)" },
      { highway: "A1A (Atlantic Highway)" }
    ],
    exits: [
      { exit: "I-95 Exit 28 (Downtown Fort Lauderdale)" },
      { exit: "I-595 Exit 7 (Las Olas Blvd)" },
      { exit: "I-95 Exit 31 (Beach)" }
    ],
    latitude: 26.1224,
    longitude: -80.1373
  }
]

async function populateLocations() {
  console.log('Initializing Payload...')

  // Import dynamically to ensure env vars are loaded
  const { postgresAdapter } = await import('@payloadcms/db-postgres')

  // Ensure config has necessary environment variables
  const configWithEnv = await config

  const payload = await getPayload({
    config: {
      ...configWithEnv,
      secret: process.env.PAYLOAD_SECRET || 'title-loans-secret-key-change-in-production',
      db: postgresAdapter({
        pool: {
          connectionString: process.env.DATABASE_URI
        }
      })
    }
  })

  console.log(`Populating ${locations.length} locations...`)

  let successCount = 0
  let errorCount = 0

  for (const location of locations) {
    try {
      const result = await payload.create({
        collection: 'locations',
        data: location,
      })
      console.log(`✓ Created: ${location.name} (${location.slug})`)
      successCount++
    } catch (error: any) {
      console.error(`✗ Failed to create ${location.name}:`, error.message)
      errorCount++
    }
  }

  console.log(`\n=== SUMMARY ===`)
  console.log(`Total locations: ${locations.length}`)
  console.log(`Successfully created: ${successCount}`)
  console.log(`Failed: ${errorCount}`)

  // Verify final count
  const { totalDocs } = await payload.find({
    collection: 'locations',
    limit: 0,
  })

  console.log(`\nTotal locations in CMS: ${totalDocs}`)

  process.exit(0)
}

populateLocations().catch(error => {
  console.error('Fatal error:', error)
  process.exit(1)
})
