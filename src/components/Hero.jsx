import './Hero.css'
import { heroVisual } from '../assets/index.js'

function Hero() {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1>Instant Loans Tailored to Your Financial Goals</h1>
        <p>
          Compare offers from leading banks and NBFCs, check your eligibility instantly, and choose flexible repayment
          options that keep you in control.
        </p>
        <div className="hero__actions">
          <a className="hero__primary" href="#loans">
            Explore Loans
          </a>
          <a className="hero__secondary" href="#cibil">
            Check CIBIL Score
          </a>
        </div>
      </div>
      <div className="hero__visual">
        <img src={heroVisual} alt="Dashboard overview illustration" />
        <div className="hero__card">
          <div className="hero__card-header">
            <span>Quick Snapshot</span>
          </div>
          <ul>
            <li>
              <strong>₹50K - ₹25L</strong>
              <span>Loan Range</span>
            </li>
            <li>
              <strong>10.49% p.a.</strong>
              <span>Starting Interest</span>
            </li>
            <li>
              <strong>24 hrs</strong>
              <span>Average Approval</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default Hero

