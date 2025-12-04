import Link from 'next/link'
import { getSettings } from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'
import ClickToCall from '@/components/ClickToCall'
import TrustSignals from '@/components/TrustSignals'

export const metadata = {
  title: 'About Us - Title Loans Pro',
  description:
    'Learn about our commitment to providing fast, transparent title loan services. Licensed lender with years of experience helping customers get cash fast.',
}

export default async function AboutPage() {
  const settings = await getSettings()
  const phoneNumber = settings.primaryPhone || '(888) 555-0123'
  const businessName = settings.siteName || 'Title Loans Pro'

  return (
    <>
      <section className="service-hero">
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="service-hero-content">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'About' }]} />
            <h1>About {businessName}</h1>
            <p className="service-subtitle">
              Licensed title loan provider committed to fast, transparent, and reliable service.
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

      <TrustSignals />

      <section className="services-section">
        <div className="container">
          <div className="section-header">
            <h2>Our Commitment to You</h2>
            <p>Transparent lending with your best interests in mind</p>
          </div>
          <div className="overview-text">
            <h3>Who We Are</h3>
            <p>
              {businessName} is a licensed title loan provider dedicated to helping people get the
              cash they need quickly and responsibly. We understand that financial emergencies
              don&apos;t wait, which is why we&apos;ve streamlined our approval process to get you
              funded the same day.
            </p>

            <h3>Our Mission</h3>
            <p>
              Our mission is simple: provide fast, transparent, and affordable title loan services
              while treating every customer with respect and dignity. We believe in clear
              communication, honest rates, and exceptional service.
            </p>

            <h3>Licensed & Regulated</h3>
            <p>
              We&apos;re fully licensed in every state we operate in and comply with all local and
              federal lending regulations. Our rates are transparent, our terms are clear, and we
              never surprise you with hidden fees.
            </p>

            <h3>Why Choose Us</h3>
            <ul style={{ listStyle: 'disc', marginLeft: '2rem' }}>
              <li>Same-day funding in most cases</li>
              <li>Keep driving your vehicle while you repay</li>
              <li>Transparent rates with no hidden fees</li>
              <li>Licensed and regulated in every state we serve</li>
              <li>Flexible repayment options</li>
              <li>Exceptional customer service</li>
            </ul>

            <h3>Our Process</h3>
            <p>
              We&apos;ve designed our process to be as simple and fast as possible. Apply online or
              by phone, get approved in minutes, and receive your cash the same day. We handle all
              the paperwork and make the process stress-free.
            </p>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Experience the Difference</h2>
            <p>Call us today to learn why thousands of customers trust us with their title loans.</p>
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
