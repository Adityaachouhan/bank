import './AdsSection.css'

const partnerAds = [
  {
    name: 'Axis Bank',
    headline: 'Personal Loans @ 10.49%',
    description: 'Quick disbursal within 24 hours with zero foreclosure charges on floating rate loans.',
  },
  {
    name: 'HDFC Bank',
    headline: 'Home Loan Top-up',
    description: 'Slash your EMI by switching home loan balance to HDFC Bank with attractive interest rates.',
  },
  {
    name: 'Bajaj Finserv',
    headline: 'Flexi Pay EMI Card',
    description: 'Pay for large purchases in manageable EMIs across 1 million+ partner stores.',
  },
]

function AdsSection() {
  return (
    <section className="ads">
      <header className="ads__header">
        <span>Partner Spotlight</span>
        <h2>Handpicked Offers Curated for You</h2>
      </header>
      <div className="ads__grid">
        {partnerAds.map((ad) => (
          <article key={ad.name} className="ads__card">
            <div>
              <h3>{ad.headline}</h3>
              <p>{ad.description}</p>
            </div>
            <button type="button">View Offer</button>
          </article>
        ))}
      </div>
    </section>
  )
}

export default AdsSection

