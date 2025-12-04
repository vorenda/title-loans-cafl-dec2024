import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getServiceBySlug, getServices, getSettings } from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'
import ClickToCall from '@/components/ClickToCall'
import type { Metadata } from 'next'

type Props = {
  params: Promise<{
    service: string
  }>
}

export async function generateStaticParams() {
  const services = await getServices()
  return services.map((service) => ({
    service: service.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { service: slug } = await params
  const service = await getServiceBySlug(slug)

  if (!service) {
    return {
      title: 'Service Not Found',
    }
  }

  return {
    title: `${service.name} - Title Loans Pro`,
    description: service.shortDescription || `Learn about our ${service.name} services.`,
  }
}

export default async function ServicePage({ params }: Props) {
  const { service: slug } = await params
  const service = await getServiceBySlug(slug)
  const settings = await getSettings()
  const phoneNumber = settings.primaryPhone || '(888) 555-0123'

  if (!service) {
    notFound()
  }

  return (
    <>
      <section className="service-hero">
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="service-hero-content">
            <Breadcrumbs
              items={[
                { label: 'Home', href: '/' },
                { label: 'Services', href: '/services' },
                { label: service.name },
              ]}
            />
            <h1>{service.name}</h1>
            <p className="service-subtitle">{service.shortDescription}</p>
            <div className="service-hero-cta">
              <ClickToCall phoneNumber={phoneNumber}>Get Started - Call {phoneNumber}</ClickToCall>
              <Link href="/apply" className="btn btn-secondary btn-lg">
                Apply Online
              </Link>
            </div>
          </div>
        </div>
      </section>

      {service.fullDescription && (
        <section className="services-section">
          <div className="container">
            <div className="overview-text">
              <p>{service.shortDescription}</p>
            </div>
          </div>
        </section>
      )}

      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Get approved in three simple steps</p>
          </div>
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Apply Online or Call</h3>
              <p>Fill out our simple application or call us directly.</p>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Get Approved Fast</h3>
              <p>We&apos;ll review your vehicle and provide instant approval.</p>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Receive Your Cash</h3>
              <p>Get funded the same day and keep driving your vehicle.</p>
            </div>
          </div>
          <div className="process-cta">
            <ClickToCall phoneNumber={phoneNumber}>
              Start Your Application - Call {phoneNumber}
            </ClickToCall>
          </div>
        </div>
      </section>

      <section className="requirements-section">
        <div className="container">
          <div className="section-header">
            <h2>What You&apos;ll Need</h2>
            <p>Simple requirements to get started</p>
          </div>
          <div className="requirements-content">
            <ul className="requirements-list">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Vehicle title in your name</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Government-issued photo ID</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Proof of income</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Proof of residence</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <span>Vehicle for inspection</span>
              </li>
            </ul>
            <div className="cta-box">
              <h3>Ready to Apply?</h3>
              <p>Get your cash in as little as 30 minutes</p>
              <ClickToCall phoneNumber={phoneNumber}>Call {phoneNumber}</ClickToCall>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Get {service.name} Today</h2>
            <p>Our team is ready to help you get approved and funded quickly.</p>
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
