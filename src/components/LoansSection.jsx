import './LoansSection.css'

const loanProducts = [
  {
    name: 'Personal Loan',
    rate: '10.99% p.a.',
    tenure: '12 - 60 months',
    description: 'For travel, wedding, medical emergencies, or any personal demand.',
  },
  {
    name: 'Home Loan',
    rate: '8.65% p.a.',
    tenure: '5 - 30 years',
    description: 'Own your dream home with flexible repayment and balance transfer options.',
  },
  {
    name: 'Education Loan',
    rate: '9.25% p.a.',
    tenure: '3 - 12 years',
    description: 'Fund higher education in India or abroad with moratorium benefits.',
  },
  {
    name: 'Car Loan',
    rate: '8.99% p.a.',
    tenure: '1 - 7 years',
    description: 'Drive home a new car with quick approvals and 100% on-road funding.',
  },
  {
    name: 'Loan Against Property',
    rate: '9.75% p.a.',
    tenure: '5 - 15 years',
    description: 'Leverage your property for business expansion or large personal needs.',
  },
]

function LoansSection({ compact = false }) {
  return (
    <section className="loans" id="loans">
      {!compact && (
        <header className="loans__header">
          <h2>Smart Credit Solutions for Every Need</h2>
          <p>
            Explore personalized loan offers from trusted partners. Compare interest rates, tenures, and processing fees
            before you apply.
          </p>
        </header>
      )}
      <div className={`loans__grid ${compact ? 'loans__grid--compact' : ''}`}>
        {loanProducts.map((loan) => (
          <article key={loan.name} className="loans__card">
            <h3>{loan.name}</h3>
            <p>{loan.description}</p>
            <div className="loans__meta">
              <div>
                <span>Interest Rate</span>
                <strong>{loan.rate}</strong>
              </div>
              <div>
                <span>Tenure</span>
                <strong>{loan.tenure}</strong>
              </div>
            </div>
            <button type="button">Check Eligibility</button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default LoansSection

