import { useMemo, useState } from 'react'
import { calculateEMI } from '../utils/calculateEMI.js'
import './EMICalculator.css'

const DEFAULT_FORM = {
  principal: 500000,
  annualRate: 11.5,
  tenureMonths: 36,
}

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

function EMICalculator() {
  const [form, setForm] = useState(DEFAULT_FORM)

  const result = useMemo(
    () => calculateEMI({ principal: form.principal, annualRate: form.annualRate, tenureMonths: form.tenureMonths }),
    [form],
  )

  const handleChange = (event) => {
    const { name, value } = event.target
    const numericValue = Number(value)
    setForm((prev) => ({
      ...prev,
      [name]: Number.isNaN(numericValue) ? 0 : numericValue,
    }))
  }

  return (
    <section className="emi-calculator">
      <header>
        <h2>Digital EMI Calculator</h2>
        <p>
          Understand your repayment schedule with a detailed breakdown of principal and interest outflow based on
          reducing balance.
        </p>
      </header>
      <div className="emi-calculator__layout">
        <form className="emi-calculator__form">
          <label htmlFor="principal">Loan Amount (₹)</label>
          <input
            id="principal"
            name="principal"
            type="number"
            min="0"
            value={form.principal}
            onChange={handleChange}
          />

          <label htmlFor="annualRate">Annual Interest Rate (%)</label>
          <input
            id="annualRate"
            name="annualRate"
            type="number"
            step="0.1"
            min="0"
            value={form.annualRate}
            onChange={handleChange}
          />

          <label htmlFor="tenureMonths">Tenure (months)</label>
          <input
            id="tenureMonths"
            name="tenureMonths"
            type="number"
            min="1"
            value={form.tenureMonths}
            onChange={handleChange}
          />
        </form>
        <div className="emi-calculator__summary">
          <div>
            <span>Your Monthly EMI</span>
            <strong>{formatCurrency(result.emi)}</strong>
          </div>
          <div>
            <span>Total Interest Payable</span>
            <strong>{formatCurrency(result.totalInterest)}</strong>
          </div>
          <div>
            <span>Total Payment (Principal + Interest)</span>
            <strong>{formatCurrency(result.totalPayment)}</strong>
          </div>
        </div>
      </div>
      <div className="emi-calculator__breakdown">
        <h3>Breakdown by Month</h3>
        <div className="emi-calculator__table">
          <div className="emi-calculator__row emi-calculator__row--head">
            <span>Month</span>
            <span>Interest</span>
            <span>Principal</span>
            <span>Balance</span>
          </div>
          {result.schedule.slice(0, 12).map((entry) => (
            <div key={entry.month} className="emi-calculator__row">
              <span>{entry.month}</span>
              <span>{formatCurrency(entry.interestComponent)}</span>
              <span>{formatCurrency(entry.principalComponent)}</span>
              <span>{formatCurrency(entry.balance)}</span>
            </div>
          ))}
          {result.schedule.length > 12 && (
            <div className="emi-calculator__row emi-calculator__row--note">
              <span>Showing first 12 months. Download full schedule from dashboard.</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default EMICalculator

