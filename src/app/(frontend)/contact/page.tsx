import Link from 'next/link'
import { getSettings, getStatePages } from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'
import ClickToCall from '@/components/ClickToCall'

export const metadata = {
  title: 'Contact Us - Get in Touch Today',
  description:
    'Contact us for fast title loan assistance. Call or apply online for same-day approval and funding.',
}

export default async function ContactPage() {
  const settings = await getSettings()
  const statePages = await getStatePages()
  const phoneNumber = settings.primaryPhone || '(888) 555-0123'
  const businessName = settings.siteName || 'Title Loans Pro'

  return (
    <>
      <section className="service-hero">
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="service-hero-content">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />
            <h1>Contact {businessName}</h1>
            <p className="service-subtitle">
              Get in touch with our team for fast, friendly title loan assistance.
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
            <h2>Get in Touch</h2>
            <p>We&apos;re here to help you get the cash you need</p>
          </div>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <h3>Call Us</h3>
              <p>Speak with a lending specialist now for instant assistance.</p>
              <a href={`tel:${phoneNumber}`} className="service-link">
                {phoneNumber}
              </a>
            </div>
            <div className="service-card">
              <div className="service-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
                  />
                </svg>
              </div>
              <h3>Apply Online</h3>
              <p>Fill out our quick online application and get approved in minutes.</p>
              <Link href="/apply" className="service-link">
                Start Application →
              </Link>
            </div>
            <div className="service-card">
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
              <h3>Find a Location</h3>
              <p>Find title loan services in your local area.</p>
              <Link href="/locations" className="service-link">
                View Locations →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="state-overview-section">
        <div className="container">
          <div className="section-header">
            <h2>States We Serve</h2>
            <p>Licensed and operating in the following states</p>
          </div>
          <div className="services-grid">
            {statePages.map((state) => (
              <Link
                key={state.id}
                href={`/locations/${state.slug}`}
                className="service-card"
                style={{ textDecoration: 'none' }}
              >
                <h3>{state.stateName}</h3>
                <span className="service-link">View Cities →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Call us now or apply online for fast approval and same-day funding.</p>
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
