import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getCityPageBySlug,
  getCityPages,
  getSettings,
  getServices,
  getStatePageBySlug,
} from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'
import ClickToCall from '@/components/ClickToCall'
import ServiceCard from '@/components/ServiceCard'
import ComplianceDisclaimer from '@/components/ComplianceDisclaimer'
import type { Metadata } from 'next'
import type { StatePage } from '@/payload-types'

type Props = {
  params: Promise<{
    state: string
    city: string
  }>
}

export async function generateStaticParams() {
  const cityPages = await getCityPages()
  return cityPages
    .filter((city) => typeof city.statePage === 'object' && city.statePage !== null)
    .map((city) => {
      const statePage = city.statePage as StatePage
      // Strip state code from city slug (e.g., "miami-fl" -> "miami")
      const citySlugWithoutState = city.slug.replace(/-[a-z]{2}$/, '')
      return {
        state: statePage.slug,
        city: citySlugWithoutState,
      }
    })
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: stateSlug, city: citySlugParam } = await params

  // Get state page to determine state code
  const statePage = await getStatePageBySlug(stateSlug)
  if (!statePage) {
    return {
      title: 'City Not Found',
    }
  }

  // Construct full city slug with state code (e.g., "miami" -> "miami-fl")
  const fullCitySlug = `${citySlugParam}-${statePage.stateCode.toLowerCase()}`
  const cityPage = await getCityPageBySlug(stateSlug, fullCitySlug)

  if (!cityPage) {
    return {
      title: 'City Not Found',
    }
  }

  return {
    title: `Title Loans in ${cityPage.cityName}, ${statePage?.stateCode || ''} - Fast Cash Today`,
    description: `Get fast title loans in ${cityPage.cityName}, ${statePage?.stateCode || ''}. Licensed lender with same-day funding. Call ${cityPage.localPhone || '(888) 555-0123'} for instant approval.`,
  }
}

export default async function CityPage({ params }: Props) {
  const { state: stateSlug, city: citySlugParam } = await params

  // Get state page to determine state code
  const statePage = await getStatePageBySlug(stateSlug)
  if (!statePage) {
    notFound()
  }

  // Construct full city slug with state code (e.g., "miami" -> "miami-fl")
  const fullCitySlug = `${citySlugParam}-${statePage.stateCode.toLowerCase()}`

  const cityPage = await getCityPageBySlug(stateSlug, fullCitySlug)
  const settings = await getSettings()
  const phoneNumber = cityPage?.localPhone || settings.primaryPhone || '(888) 555-0123'

  if (!cityPage) {
    notFound()
  }

  const services = await getServices()
  const statePageData = typeof cityPage.statePage === 'object' ? cityPage.statePage as StatePage : statePage

  // Schema for local business
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FinancialService',
    name: `Title Loans Pro - ${cityPage.cityName}`,
    telephone: phoneNumber,
    areaServed: {
      '@type': 'City',
      name: cityPage.cityName,
      addressRegion: statePageData?.stateCode || '',
    },
    description: `Licensed title loan provider serving ${cityPage.cityName}, ${statePageData?.stateCode || ''}`,
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="city-hero">
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="city-hero-content">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Locations', href: '/locations' },
                { label: statePageData?.stateName || '', href: `/locations/${stateSlug}` },
                { label: cityPage.cityName },
              ]}
            />
            <h1>
              Title Loans in {cityPage.cityName}, {statePageData?.stateCode || ''}
            </h1>
            <p className="city-subtitle">
              Fast, licensed title loan services in {cityPage.cityName}. Get cash the same day and
              keep driving your vehicle.
            </p>
            <div className="city-hero-cta">
              <ClickToCall phoneNumber={phoneNumber}>
                Call {cityPage.cityName} - {phoneNumber}
              </ClickToCall>
              <Link href="/apply" className="btn btn-secondary btn-lg">
                Apply Online
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2>Title Loan Services in {cityPage.cityName}</h2>
            <p>All loan types available for {cityPage.cityName} residents</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                name={`${service.name} in ${cityPage.cityName}`}
                slug={service.slug}
                description={service.shortDescription || ''}
              />
            ))}
          </div>
        </div>
      </section>

      {cityPage.landmarksContent && (
        <section className="local-landmarks-section">
          <div className="container">
            <div className="landmarks-content">
              <h2>Serving {cityPage.cityName} Residents</h2>
              <div dangerouslySetInnerHTML={{ __html: cityPage.landmarksContent }} />
            </div>
          </div>
        </section>
      )}

      <section className="why-local-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose Us in {cityPage.cityName}</h2>
            <p>Local service, fast approvals, transparent rates</p>
          </div>
          <div className="local-benefits-grid">
            <div className="local-benefit-card">
              <h3>Local {cityPage.cityName} Service</h3>
              <p>
                Call our {cityPage.cityName} number at{' '}
                <a href={`tel:${phoneNumber}`}>{phoneNumber}</a> to speak with someone who
                understands the local area.
              </p>
            </div>
            <div className="local-benefit-card">
              <h3>Same-Day Funding</h3>
              <p>
                Get approved and funded the same day in {cityPage.cityName}. Most loans close in
                under an hour.
              </p>
            </div>
            <div className="local-benefit-card">
              <h3>Keep Your Vehicle</h3>
              <p>
                Drive your car, truck, or motorcycle while you repay. We only hold the title, not
                the vehicle.
              </p>
            </div>
            <div className="local-benefit-card">
              <h3>{statePageData?.stateCode || ''} Licensed</h3>
              <p>
                Fully licensed and compliant with all {statePageData?.stateCode || 'state'} lending regulations.
                Transparent rates, no hidden fees.
              </p>
            </div>
          </div>
        </div>
      </section>

      <ComplianceDisclaimer
        stateName={statePageData?.stateName}
        regulations={{
          maxLoanAmount: statePageData?.maxLoanAmount || undefined,
          maxAPR: statePageData?.maxApr || undefined,
          maxTermDays: statePageData?.maxLoanTerm || undefined,
          licensingAuthority: statePageData?.licensingAuthority || undefined,
        }}
      />

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Get Cash Today in {cityPage.cityName}</h2>
            <p>
              Call our local {cityPage.cityName} number now for instant approval and same-day
              funding.
            </p>
            <div className="cta-buttons">
              <ClickToCall phoneNumber={phoneNumber}>Call {phoneNumber}</ClickToCall>
              <Link href="/apply" className="btn btn-secondary btn-lg">
                Apply Online
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
