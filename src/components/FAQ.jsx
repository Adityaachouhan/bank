import { useState } from 'react'
import './FAQ.css'

const faqs = [
  {
    question: 'How quickly can I get a personal loan disbursed?',
    answer:
      'Most of our partner banks and NBFCs disburse personal loans within 24-48 hours post document verification and e-signature.',
  },
  {
    question: 'Will checking my CIBIL score with FinEdge impact it?',
    answer:
      'No, checking your CIBIL score through FinEdge counts as a soft inquiry and has zero impact on your credit score.',
  },
  {
    question: 'What documents are required for a loan against property?',
    answer:
      'You typically need KYC documents, income proof, bank statements, and property ownership documents. The exact list varies by lender.',
  },
  {
    question: 'Can I foreclose or prepay my loan early?',
    answer:
      'Yes, most lenders allow foreclosure with minimal charges. We highlight prepayment terms for every offer so you can plan ahead.',
  },
]

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0)

  const toggleFAQ = (index) => {
    setActiveIndex((prev) => (prev === index ? -1 : index))
  }

  return (
    <section className="faq">
      <header className="faq__header">
        <h2>Frequently Asked Questions</h2>
        <p>Find quick answers about eligibility, documentation, and repayment options.</p>
      </header>
      <div className="faq__list">
        {faqs.map((item, index) => {
          const isActive = index === activeIndex
          return (
            <div key={item.question} className={`faq__item ${isActive ? 'faq__item--active' : ''}`}>
              <button type="button" onClick={() => toggleFAQ(index)}>
                <span>{item.question}</span>
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M8 1.333a.667.667 0 0 1 .667.667v5.333H14a.667.667 0 1 1 0 1.333H8.667v5.334a.667.667 0 1 1-1.334 0V8.666H2a.667.667 0 1 1 0-1.333h5.333V2a.667.667 0 0 1 .667-.667z" />
                </svg>
              </button>
              <div className="faq__answer" aria-hidden={!isActive}>
                <p>{item.answer}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default FAQ

