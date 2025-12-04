import Link from 'next/link'
import { getSettings } from '@/lib/data'

export default async function Header() {
  const settings = await getSettings()
  const phoneNumber = settings.primaryPhone || '(888) 555-0123'
  const businessName = settings.siteName || 'Title Loans Pro'

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <Link href="/">{businessName}</Link>
          </div>
          <nav className="main-nav">
            <button className="mobile-menu-toggle" aria-label="Toggle menu">
              <span></span>
              <span></span>
              <span></span>
            </button>
            <ul className="nav-list">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/locations">Locations</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </nav>
          <a href={`tel:${phoneNumber}`} className="btn btn-primary header-cta">
            Call Now: {phoneNumber}
          </a>
        </div>
      </div>
    </header>
  )
}
