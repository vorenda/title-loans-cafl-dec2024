import Link from 'next/link'
import { getSettings } from '@/lib/data'
import Breadcrumbs from '@/components/Breadcrumbs'
import ClickToCall from '@/components/ClickToCall'

export const metadata = {
  title: 'Apply for a Title Loan - Fast Online Application',
  description:
    'Apply for a title loan online in minutes. Get instant approval and same-day funding. Keep driving your vehicle.',
}

export default async function ApplyPage() {
  const settings = await getSettings()
  const phoneNumber = settings.primaryPhone || '(888) 555-0123'

  return (
    <>
      <section className="service-hero">
        <div className="hero-pattern"></div>
        <div className="container">
          <div className="service-hero-content">
            <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Apply' }]} />
            <h1>Apply for a Title Loan</h1>
            <p className="service-subtitle">
              Get started with our quick online application or call us for instant phone approval.
            </p>
            <div className="service-hero-cta">
              <ClickToCall phoneNumber={phoneNumber}>Call for Instant Approval</ClickToCall>
            </div>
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
                <span>Vehicle title in your name (no liens)</span>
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
                <span>Government-issued photo ID (driver&apos;s license, state ID, passport)</span>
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
                <span>Proof of income (pay stubs, bank statements, tax returns)</span>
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
                <span>Proof of residence (utility bill, lease agreement)</span>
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
                <span>Vehicle for inspection (we come to you)</span>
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
                <span>Vehicle insurance and registration</span>
              </li>
            </ul>
            <div className="cta-box">
              <h3>Prefer to Apply by Phone?</h3>
              <p>Call us now for instant approval. Most loans funded in under an hour.</p>
              <ClickToCall phoneNumber={phoneNumber}>Call {phoneNumber}</ClickToCall>
            </div>
          </div>
        </div>
      </section>

      <section className="process-section">
        <div className="container">
          <div className="section-header">
            <h2>How the Application Process Works</h2>
            <p>Three simple steps to get your cash</p>
          </div>
          <div className="process-steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Submit Application</h3>
              <p>
                Call us or fill out our online form. Takes just 5 minutes to provide basic
                information.
              </p>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Get Approved</h3>
              <p>
                We&apos;ll review your application and vehicle value. Most approvals happen in minutes.
              </p>
            </div>
            <div className="step-connector"></div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Receive Your Cash</h3>
              <p>Get funded the same day. Keep driving your vehicle while you repay the loan.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Common questions about our application process</p>
          </div>
          <div className="faq-list">
            <div className="faq-item">
              <div className="faq-question">
                <span>How long does approval take?</span>
              </div>
              <div className="faq-answer">
                <p>
                  Most applications are approved within minutes. Once approved, you can get your
                  cash the same day.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                <span>Do I need good credit?</span>
              </div>
              <div className="faq-answer">
                <p>
                  No! Your credit score doesn&apos;t determine approval. We base our loans on your
                  vehicle&apos;s value and your ability to repay.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                <span>Can I keep driving my car?</span>
              </div>
              <div className="faq-answer">
                <p>
                  Yes! We only hold the title as collateral. You keep your vehicle and can continue
                  driving it normally.
                </p>
              </div>
            </div>
            <div className="faq-item">
              <div className="faq-question">
                <span>How much can I borrow?</span>
              </div>
              <div className="faq-answer">
                <p>
                  Loan amounts vary by state and vehicle value. Call us for a free quote based on
                  your specific situation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Apply?</h2>
            <p>Call us now for instant approval and same-day funding.</p>
            <div className="cta-buttons">
              <ClickToCall phoneNumber={phoneNumber}>Call {phoneNumber}</ClickToCall>
              <Link href="/locations" className="btn btn-secondary btn-lg">
                Find Local Office
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
