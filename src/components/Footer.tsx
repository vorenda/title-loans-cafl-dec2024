import Link from 'next/link'
import { getSettings, getServices } from '@/lib/data'

export default async function Footer() {
  const settings = await getSettings()
  const services = await getServices()
  const phoneNumber = settings.primaryPhone || '(888) 555-0123'
  const businessName = settings.siteName || 'Title Loans Pro'
  const currentYear = new Date().getFullYear()

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-column">
            <h4>{businessName}</h4>
            <p>Licensed title loan provider serving communities with fast, reliable cash solutions.</p>
            <a href={`tel:${phoneNumber}`} className="footer-phone">
              {phoneNumber}
            </a>
          </div>
          <div className="footer-column">
            <h4>Services</h4>
            <ul>
              {services.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link href={`/services/${service.slug}`}>{service.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li>
                <Link href="/about">About Us</Link>
              </li>
              <li>
                <Link href="/locations">Locations</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>
          <div className="footer-column">
            <h4>Legal</h4>
            <ul>
              <li>
                <Link href="/apply">Apply Now</Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-disclaimer">
          <p>
            <strong>Important Disclosure:</strong> Title loans are high-cost loans and may not be
            suitable for everyone. Loan amounts, rates, and terms vary by state and are subject to
            state regulations. Please borrow responsibly and only if you can afford to repay. Late
            payments may result in additional fees and could affect your credit. Your vehicle serves
            as collateral and may be repossessed if you default on the loan. Contact your
            state&apos;s financial regulatory authority for more information about title loans in
            your area.
          </p>
        </div>
        <div className="footer-bottom">
          <p>
            &copy; {currentYear} {businessName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
