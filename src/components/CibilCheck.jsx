import './CibilCheck.css'

function CibilCheck() {
  return (
    <section className="cibil-check" id="cibil">
      <div className="cibil-check__copy">
        <h2>Check Your CIBIL Score in Minutes</h2>
        <p>
          Stay loan-ready with monthly score tracking, actionable insights, and personalized tips to boost your credit
          profile.
        </p>
        <ul>
          <li>No impact on your credit score</li>
          <li>Alerts for score changes and new loan offers</li>
          <li>Detailed credit health report in your inbox</li>
        </ul>
      </div>
      <form className="cibil-check__form">
        <label htmlFor="fullName">Full Name</label>
        <input id="fullName" name="fullName" type="text" placeholder="Enter your full name" />

        <label htmlFor="email">Email Address</label>
        <input id="email" name="email" type="email" placeholder="name@example.com" />

        <label htmlFor="mobile">Mobile Number</label>
        <input id="mobile" name="mobile" type="tel" placeholder="10-digit mobile number" />

        <button type="submit">Get Free Score</button>
        <span className="cibil-check__note">We respect your privacy. Your details are always secure with us.</span>
      </form>
    </section>
  )
}

export default CibilCheck

