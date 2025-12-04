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

const statePages = [
  {
    stateCode: 'CA',
    stateName: 'California',
    slug: 'california',
    isLegal: true,
    maxApr: '30% per annum on loans $2,500+',
    maxLoanAmount: 'Up to vehicle fair market value',
    maxLoanTerm: '24-44 months typical',
    minLoanAmount: '$2,500 minimum',
    licensingAuthority: 'California Department of Financial Protection and Innovation (DFPI)',
    licensingPhone: '(866) 275-2677',
    regulations: {
      root: {
        type: 'root',
        children: [
          {
            type: 'heading',
            tag: 'h2',
            children: [{ type: 'text', text: 'California Title Loan Regulations' }]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Interest Rate Cap' }]
          },
          {
            type: 'paragraph',
            children: [{ type: 'text', text: 'California limits interest rates on title loans to a maximum of 30% APR for loans of $2,500 or more. This is one of the most consumer-friendly caps in the nation.' }]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Loan Terms' }]
          },
          {
            type: 'list',
            listType: 'bullet',
            children: [
              { type: 'listitem', children: [{ type: 'text', text: 'Minimum loan amount: $2,500' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Typical loan term: 24-44 months' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Maximum loan: Up to vehicle fair market value' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'No prepayment penalties allowed under Section 22307.5' }] }
            ]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Licensing Requirements' }]
          },
          {
            type: 'paragraph',
            children: [{ type: 'text', text: 'All title loan lenders must hold a California Financing Law License (CFL) issued by the DFPI. Unlicensed lending is prohibited.' }]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Fees' }]
          },
          {
            type: 'list',
            listType: 'bullet',
            children: [
              { type: 'listitem', children: [{ type: 'text', text: 'Maximum origination fee: $75 for loans over $2,500' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Repossession fees: Actual fees up to $500 for licensed agencies' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'No prepayment penalties allowed' }] }
            ]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Repossession Rules' }]
          },
          {
            type: 'paragraph',
            children: [{ type: 'text', text: 'Lenders must provide written notice before repossession. Maximum repossession fees are capped at $500 to licensed agencies. Grace period terms are defined in the loan agreement.' }]
          }
        ]
      }
    },
    consumerProtections: [
      { protection: '30% APR cap on loans $2,500 or more' },
      { protection: 'All lenders must be licensed by DFPI' },
      { protection: 'No prepayment penalties allowed (Section 22307.5)' },
      { protection: 'Clear disclosure of all costs required' },
      { protection: 'Written notice required before repossession' },
      { protection: 'Maximum origination fee of $75' },
      { protection: 'Verify lender license at dfpi.ca.gov' }
    ],
    disclaimer: 'This information is for general educational purposes only and may not reflect the most current legal developments. Laws and regulations change frequently. Title loans in California are regulated under the California Financing Law (Division 9). All lenders must be licensed by the California Department of Financial Protection and Innovation (DFPI). Always verify a lender\'s license at dfpi.ca.gov before signing any agreement. For the most accurate and up-to-date information, contact the DFPI at (866) 275-2677 or visit dfpi.ca.gov before making any financial decisions.',
    heroHeadline: 'Title Loans in California',
    heroSubheadline: 'Fast cash using your vehicle title - regulated by DFPI with strong consumer protections',
    metaTitle: 'California Title Loans | 30% APR Cap | Licensed by DFPI',
    metaDescription: 'Get a title loan in California with consumer protections. 30% APR cap on loans $2,500+, no prepayment penalties, licensed by DFPI. Verify lenders at dfpi.ca.gov.'
  },
  {
    stateCode: 'FL',
    stateName: 'Florida',
    slug: 'florida',
    isLegal: true,
    maxApr: '30% on first $2,000; 24% on $2,000-$3,000; 18% over $3,000',
    maxLoanAmount: 'Up to $25,000 under Chapter 516',
    maxLoanTerm: '30 days (extendable by mutual consent)',
    minLoanAmount: 'No minimum specified',
    licensingAuthority: 'Florida Office of Financial Regulation (OFR)',
    licensingPhone: '(850) 487-9687',
    regulations: {
      root: {
        type: 'root',
        children: [
          {
            type: 'heading',
            tag: 'h2',
            children: [{ type: 'text', text: 'Florida Title Loan Regulations' }]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Dual Regulatory Framework' }]
          },
          {
            type: 'paragraph',
            children: [{ type: 'text', text: 'Florida regulates title loans under two chapters: Chapter 537 (Title Loan Act) provides stronger consumer protections for smaller loans, while Chapter 516 (Consumer Finance) applies to larger loans up to $25,000.' }]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Interest Rate Structure' }]
          },
          {
            type: 'list',
            listType: 'bullet',
            children: [
              { type: 'listitem', children: [{ type: 'text', text: '30% per annum on the first $2,000' }] },
              { type: 'listitem', children: [{ type: 'text', text: '24% per annum on amounts from $2,000 to $3,000' }] },
              { type: 'listitem', children: [{ type: 'text', text: '18% per annum on amounts over $3,000' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Simple interest calculation only (no capitalized interest)' }] }
            ]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Loan Terms' }]
          },
          {
            type: 'list',
            listType: 'bullet',
            children: [
              { type: 'listitem', children: [{ type: 'text', text: 'Standard term: 30 days (extendable by mutual consent)' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Maximum loan: Up to $25,000 under Ch. 516' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Rollovers allowed but interest cannot exceed original rate' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'No prepayment penalties' }] }
            ]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Licensing Requirements' }]
          },
          {
            type: 'paragraph',
            children: [{ type: 'text', text: 'All title loan lenders must hold either a Title Loan Lender License (Ch. 537) or Consumer Finance License (Ch. 516) issued by the Florida Office of Financial Regulation.' }]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Fees' }]
          },
          {
            type: 'list',
            listType: 'bullet',
            children: [
              { type: 'listitem', children: [{ type: 'text', text: 'Maximum origination fee: $25 for credit investigation' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'Late payment fee: $15 monthly or $7.50 semimonthly (after 10 days)' }] },
              { type: 'listitem', children: [{ type: 'text', text: 'NSF fee: Greater of $20 or actual charge' }] }
            ]
          },
          {
            type: 'heading',
            tag: 'h3',
            children: [{ type: 'text', text: 'Repossession and Sale' }]
          },
          {
            type: 'paragraph',
            children: [{ type: 'text', text: 'Lenders must provide advance written notice before repossession. Before sale of the vehicle, borrowers must receive 10 days advance written notice. Borrowers have the right to reclaim the vehicle before sale by paying the balance plus costs. Any surplus from the sale must be returned within 30 days. Personal property must be stored for 45 days.' }]
          }
        ]
      }
    },
    consumerProtections: [
      { protection: '30% APR cap on first $2,000' },
      { protection: 'All lenders must be licensed by FL OFR' },
      { protection: 'Written agreement required' },
      { protection: '10 days notice before vehicle sale' },
      { protection: 'Surplus returned within 30 days after sale' },
      { protection: 'Right to reclaim vehicle before sale' },
      { protection: '45 days storage for personal property' },
      { protection: 'No prepayment penalties' },
      { protection: 'Simple interest calculation only' }
    ],
    disclaimer: 'This information is for general educational purposes only and may not reflect the most current legal developments. Laws and regulations change frequently. Title loans in Florida are regulated under Florida Statutes Chapter 537 (Title Loan Act) and Chapter 516 (Consumer Finance). All lenders must be licensed by the Florida Office of Financial Regulation (OFR). Always verify a lender\'s license before signing any agreement. For the most accurate and up-to-date information, contact the Florida OFR at (850) 487-9687 or visit www.flofr.gov before making any financial decisions.',
    heroHeadline: 'Title Loans in Florida',
    heroSubheadline: 'Fast cash using your vehicle title - regulated by FL OFR with tiered rate protections',
    metaTitle: 'Florida Title Loans | Licensed by FL OFR | Consumer Protections',
    metaDescription: 'Get a title loan in Florida with consumer protections. Tiered APR rates (30%/24%/18%), 10-day sale notice, surplus refund. Licensed by FL OFR.'
  }
]

async function writeStatePages() {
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

  console.log(`Populating ${statePages.length} state pages...`)

  let successCount = 0
  let errorCount = 0

  for (const statePage of statePages) {
    try {
      const result = await payload.create({
        collection: 'state-pages',
        data: statePage,
      })
      console.log(`✓ Created: ${statePage.stateName} (${statePage.slug})`)
      successCount++
    } catch (error: any) {
      console.error(`✗ Failed to create ${statePage.stateName}:`, error.message)
      errorCount++
    }
  }

  console.log(`\n=== SUMMARY ===`)
  console.log(`Total state pages: ${statePages.length}`)
  console.log(`Successfully created: ${successCount}`)
  console.log(`Failed: ${errorCount}`)

  // Verify final count
  const { totalDocs } = await payload.find({
    collection: 'state-pages',
    limit: 0,
  })

  console.log(`\nTotal state pages in CMS: ${totalDocs}`)

  process.exit(0)
}

writeStatePages().catch(error => {
  console.error('Fatal error:', error)
  process.exit(1)
})
