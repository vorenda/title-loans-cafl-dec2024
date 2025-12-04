import Link from 'next/link'
import { getSettings, getServices } from '@/lib/data'
import TrustSignals from '@/components/TrustSignals'
import ServiceCard from '@/components/ServiceCard'
import ClickToCall from '@/components/ClickToCall'

export default async function HomePage() {
  const settings = await getSettings()
  const services = await getServices()
  const phoneNumber = settings.primaryPhone || '(888) 555-0123'

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="hero-content">
            <h1>Get Cash Fast with Your Vehicle Title</h1>
            <p className="hero-subtitle">
              Keep driving your car while getting the money you need. Fast approval, flexible
              terms, and transparent rates.
            </p>
            <div className="hero-cta-group">
              <ClickToCall phoneNumber={phoneNumber}>Get Started - Call {phoneNumber}</ClickToCall>
              <Link href="/apply" className="btn btn-secondary btn-lg">
                Apply Online
              </Link>
            </div>
            <div className="hero-features">
              <div className="feature-item">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Same-Day Funding</span>
              </div>
              <div className="feature-item">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Keep Your Car</span>
              </div>
              <div className="feature-item">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                <span>Safe & Secure</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <TrustSignals />

      {/* Services Overview */}
      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Title Loan Services</h2>
            <p>Fast, flexible financing solutions tailored to your needs</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                name={service.name}
                slug={service.slug}
                description={service.shortDescription || ''}
              />
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Get cash in three simple steps</p>
          </div>
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Apply Online or Call</h3>
              <p>Fill out our simple application or call us directly. Takes just 5 minutes.</p>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Get Approved</h3>
              <p>
                We&apos;ll review your application and your vehicle&apos;s value. Most approvals
                happen in minutes.
              </p>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Receive Your Cash</h3>
              <p>Get your money the same day. Keep driving your car while you repay the loan.</p>
            </div>
          </div>
          <div className="process-cta">
            <ClickToCall phoneNumber={phoneNumber}>
              Start Your Application - Call {phoneNumber}
            </ClickToCall>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Need Cash Today?</h2>
            <p>
              Our friendly team is ready to help you get the money you need with your vehicle title.
            </p>
            <div className="cta-buttons">
              <ClickToCall phoneNumber={phoneNumber}>Call {phoneNumber}</ClickToCall>
              <Link href="/apply" className="btn btn-secondary btn-lg">
                Apply Online Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
