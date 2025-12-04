import Link from 'next/link'
import { notFound } from 'next/navigation'
import {
  getStatePageBySlug,
  getCitiesByState,
  getStatePages,
  getSettings,
  getServices,
} from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'
import ClickToCall from '@/components/ClickToCall'
import CityCard from '@/components/CityCard'
import ComplianceDisclaimer from '@/components/ComplianceDisclaimer'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{
    state: string
  }>
}

export async function generateStaticParams() {
  const states = await getStatePages()
  return states.map((state) => ({
    state: state.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: slug } = await params
  const statePage = await getStatePageBySlug(slug)

  if (!statePage) {
    return {
      title: 'State Not Found',
    }
  }

  return {
    title: `Title Loans in ${statePage.stateName} - Licensed & Regulated`,
    description: `Get fast title loans in ${statePage.stateName}. Licensed lender serving ${statePage.stateName} with transparent rates and same-day funding.`,
  }
}

export default async function StatePage({ params }: Props) {
  const { state: slug } = await params
  const statePage = await getStatePageBySlug(slug)
  const settings = await getSettings()
  const phoneNumber = settings.primaryPhone || '(888) 555-0123'

  if (!statePage) {
    notFound()
  }

  const cities = await getCitiesByState(slug)
  const services = await getServices()

  return (
    <>
      <section className="state-hero">
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="state-hero-content">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Locations', href: '/locations' },
                { label: statePage.stateName },
              ]}
            />
            <h1>Title Loans in {statePage.stateName}</h1>
            <p className="state-subtitle">
              Licensed title loan provider serving {cities.length}{' '}
              {cities.length === 1 ? 'city' : 'cities'} in {statePage.stateName}
            </p>
            <div className="state-hero-cta">
              <ClickToCall phoneNumber={phoneNumber}>Call {phoneNumber}</ClickToCall>
              <Link href="/apply" className="btn btn-secondary btn-lg">
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="state-overview-section">
        <div className="container">
          <div className="state-overview-content">
            <div className="overview-text">
              <h2>Title Loans in {statePage.stateName}</h2>
              <p>
                We&apos;re proud to serve residents of {statePage.stateName} with fast, reliable title
                loan services. Our licensed lending professionals understand {statePage.stateName}{' '}
                regulations and work hard to provide transparent, affordable financing options.
              </p>
              <p>
                Whether you need emergency cash, want to consolidate debt, or have unexpected
                expenses, our {statePage.stateName} title loan services can help. We offer same-day
                funding, flexible repayment terms, and you keep driving your vehicle.
              </p>
            </div>
            <div className="overview-stats">
              <div className="stat-card">
                <div className="stat-number">{cities.length}</div>
                <div className="stat-label">Cities Served</div>
              </div>
              <div className="stat-card">
                <div className="stat-number">{services.length}</div>
                <div className="stat-label">Loan Types</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {(statePage.maxLoanAmount || statePage.maxApr || statePage.maxLoanTerm || statePage.licensingAuthority) && (
        <section className="compliance-section">
          <div className="container">
            <div className="compliance-content">
              <h2>{statePage.stateName} Title Loan Regulations</h2>
              <div className="compliance-grid">
                {statePage.maxLoanAmount && (
                  <div className="compliance-card">
                    <h3>Maximum Loan Amount</h3>
                    <p>{statePage.maxLoanAmount}</p>
                  </div>
                )}
                {statePage.maxApr && (
                  <div className="compliance-card">
                    <h3>Maximum APR</h3>
                    <p>{statePage.maxApr}</p>
                  </div>
                )}
                {statePage.maxLoanTerm && (
                  <div className="compliance-card">
                    <h3>Maximum Term</h3>
                    <p>{statePage.maxLoanTerm}</p>
                  </div>
                )}
                {statePage.licensingAuthority && (
                  <div className="compliance-card">
                    <h3>Licensing Authority</h3>
                    <p>{statePage.licensingAuthority}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="cities-section">
        <div className="container">
          <div className="section-header">
            <h2>Cities We Serve in {statePage.stateName}</h2>
            <p>Find title loan services in your city</p>
          </div>
          <div className="cities-grid">
            {cities.map((city) => (
              <CityCard
                key={city.id}
                cityName={city.cityName}
                stateSlug={slug}
                citySlug={city.slug}
              />
            ))}
          </div>
        </div>
      </section>

      <ComplianceDisclaimer
        stateName={statePage.stateName}
        regulations={{
          maxLoanAmount: statePage.maxLoanAmount || undefined,
          maxAPR: statePage.maxApr || undefined,
          maxTermDays: statePage.maxLoanTerm || undefined,
          licensingAuthority: statePage.licensingAuthority || undefined,
        }}
      />

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Get Title Loans in {statePage.stateName} Today</h2>
            <p>Call us now to speak with a licensed lending professional in your area.</p>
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
