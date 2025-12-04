import Link from 'next/link'
import { getServices, getSettings } from '@/lib/data'
import ServiceCard from '@/components/ServiceCard'
import Breadcrumbs from '@/components/Breadcrumbs'
import ClickToCall from '@/components/ClickToCall'

export const metadata = {
  title: 'Title Loan Services - All Loan Types',
  description:
    'Explore our complete range of title loan services. From car title loans to same-day cash, we have the solution you need.',
}

export default async function ServicesPage() {
  const services = await getServices()
  const settings = await getSettings()
  const phoneNumber = settings.primaryPhone || '(888) 555-0123'

  return (
    <>
      <section className="service-hero">
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="service-hero-content">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Services' }]} />
            <h1>Our Title Loan Services</h1>
            <p className="service-subtitle">
              Fast, flexible financing solutions designed to meet your unique needs. Choose from our
              range of title loan services.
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

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Get Started?</h2>
            <p>Our team is standing by to help you get the cash you need today.</p>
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
