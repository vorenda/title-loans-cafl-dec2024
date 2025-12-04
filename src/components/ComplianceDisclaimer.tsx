type ComplianceDisclaimerProps = {
  stateName?: string
  regulations?: {
    maxLoanAmount?: string
    maxAPR?: string
    maxTermDays?: string
    licensingAuthority?: string
  }
}

export default function ComplianceDisclaimer({ stateName, regulations }: ComplianceDisclaimerProps) {
  return (
    <section className="compliance-disclaimer-section">
      <div className="container">
        <div className="disclaimer-box">
          <h3>Important Lending Disclosure</h3>
          <p>
            Title loans are high-cost, short-term loans that use your vehicle as collateral. They
            should only be used for emergency financial needs and not as a long-term financial
            solution.
          </p>
          {stateName && regulations && (
            <div className="disclaimer-details">
              {regulations.maxLoanAmount && (
                <div className="detail-item">
                  <strong>Maximum Loan Amount ({stateName}):</strong> {regulations.maxLoanAmount}
                </div>
              )}
              {regulations.maxAPR && (
                <div className="detail-item">
                  <strong>Maximum APR ({stateName}):</strong> {regulations.maxAPR}
                </div>
              )}
              {regulations.maxTermDays && (
                <div className="detail-item">
                  <strong>Maximum Term ({stateName}):</strong> {regulations.maxTermDays}
                </div>
              )}
              {regulations.licensingAuthority && (
                <div className="detail-item">
                  <strong>Licensing Authority:</strong> {regulations.licensingAuthority}
                </div>
              )}
            </div>
          )}
          <p style={{ marginTop: '1.5rem' }}>
            <strong>Warning:</strong> Failure to repay your loan may result in repossession of your
            vehicle, additional fees, and damage to your credit score. Please borrow responsibly.
          </p>
        </div>
      </div>
    </section>
  )
}
