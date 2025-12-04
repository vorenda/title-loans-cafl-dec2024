import { getPayload } from 'payload'
import config from '../src/payload.config'
import servicesData from '../service-schema-template.json'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config()

async function populateServices() {
  console.log('🚀 Starting services population...')

  const payload = await getPayload({ config })

  // Check if services already exist
  const existing = await payload.find({
    collection: 'services',
    limit: 1,
  })

  if (existing.docs.length > 0) {
    console.log('⚠️  Services already exist. Skipping...')
    return
  }

  console.log(`📝 Creating ${servicesData.services.length} services...`)

  for (const service of servicesData.services) {
    try {
      const created = await payload.create({
        collection: 'services',
        data: {
          name: service.name,
          slug: service.slug,
          category: service.category,
          shortDescription: service.shortDescription,
          fullDescription: service.fullDescription,
          // Transform arrays to match Payload schema
          benefits: service.benefits.map((b) => ({ benefit: b })),
          requirements: service.requirements.map((r) => ({ requirement: r })),
          process: service.process,
          faqs: service.faqs,
          keywords: service.keywords.map((k) => ({ keyword: k })),
          // relatedServices will be empty initially, can be populated later
          relatedServices: [],
        },
      })
      console.log(`✅ Created: ${service.name} (${service.slug})`)
    } catch (error) {
      console.error(`❌ Failed to create ${service.name}:`, error)
    }
  }

  console.log('✅ Services population complete!')
  process.exit(0)
}

populateServices().catch((error) => {
  console.error('❌ Error:', error)
  process.exit(1)
})
