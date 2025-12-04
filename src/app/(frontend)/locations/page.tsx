import Link from 'next/link'
import { getStatePages, getCitiesByState, getSettings } from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'
import ClickToCall from '@/components/ClickToCall'

export const metadata = {
  title: 'Service Locations - Find Title Loans Near You',
  description:
    'Find title loan services in your area. We serve multiple states and cities with fast, reliable cash solutions.',
}

export default async function LocationsPage() {
  const statePages = await getStatePages()
  const settings = await getSettings()
  const phoneNumber = settings.primaryPhone || '(888) 555-0123'

  // Get city counts for each state
  const statesWithCounts = await Promise.all(
    statePages.map(async (state) => {
      const cities = await getCitiesByState(state.slug)
      return {
        ...state,
        cityCount: cities.length,
      }
    }),
  )

  return (
    <>
      <section className="service-hero">
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="service-hero-content">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Locations' }]} />
            <h1>Our Service Locations</h1>
            <p className="service-subtitle">
              Find fast, reliable title loan services in your area. We&apos;re proud to serve communities
              across multiple states.
            </p>
            <div className="service-hero-cta">
              <ClickToCall phoneNumber={phoneNumber}>Call {phoneNumber}</ClickToCall>
              <Link href="/apply" className="btn btn-secondary btn-lg">
                Apply Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2>States We Serve</h2>
            <p>Licensed and operating in the following states</p>
          </div>
          <div className="services-grid">
            {statesWithCounts.map((state) => (
              <Link
                key={state.id}
                href={`/locations/${state.slug}`}
                className="service-card"
                style={{ textDecoration: 'none' }}
              >
                <div className="service-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <h3>{state.stateName}</h3>
                <p>
                  Serving {state.cityCount} {state.cityCount === 1 ? 'city' : 'cities'} in{' '}
                  {state.stateName}
                </p>
                <span className="service-link">View Cities →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Find Title Loans Near You</h2>
            <p>
              Select your state above to see all available locations, or call us to speak with a
              local representative.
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
