import EMICalculator from '../components/EMICalculator.jsx'
import AdsSection from '../components/AdsSection.jsx'
import './EMICalculatorPage.css'

function EMICalculatorPage() {
  return (
    <div className="emi-page">
      <section className="emi-page__intro">
        <h1>EMI Calculator</h1>
        <p>
          Estimate your monthly EMI with reducing balance method. Adjust loan amount, interest rate, and tenure to make
          informed borrowing decisions in seconds.
        </p>
      </section>
      <EMICalculator />
      <AdsSection />
    </div>
  )
}

export default EMICalculatorPage

