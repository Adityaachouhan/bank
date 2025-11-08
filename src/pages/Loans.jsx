import LoansSection from '../components/LoansSection.jsx'
import AdsSection from '../components/AdsSection.jsx'
import FAQ from '../components/FAQ.jsx'
import './Loans.css'

function Loans() {
  return (
    <div className="loans-page">
      <section className="loans-page__intro">
        <h1>Loans for Every Milestone</h1>
        <p>
          Compare offers across personal, home, education, vehicle, and property-backed loans to find the one that fits
          your repayment appetite.
        </p>
      </section>
      <LoansSection compact />
      <AdsSection />
      <FAQ />
    </div>
  )
}

export default Loans

