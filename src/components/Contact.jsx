import './Contact.css'

function Contact() {
  return (
    <section className="contact">
      <div className="contact__info">
        <h2>We are here to help</h2>
        <p>
          Reach out to our onboarding experts for assistance with applications, eligibility checks, or product
          recommendations tailored to your financial goals.
        </p>
        <div className="contact__cards">
          <div>
            <strong>Phone</strong>
            <span>1800-120-4367 (Toll Free)</span>
          </div>
          <div>
            <strong>Email</strong>
            <span>support@finedge.in</span>
          </div>
          <div>
            <strong>Office</strong>
            <span>FinEdge Finance Pvt. Ltd., Bengaluru, India</span>
          </div>
        </div>
      </div>
      <form className="contact__form">
        <label htmlFor="contactName">Full Name</label>
        <input id="contactName" name="contactName" type="text" placeholder="Enter your full name" />

        <label htmlFor="contactEmail">Email</label>
        <input id="contactEmail" name="contactEmail" type="email" placeholder="name@example.com" />

        <label htmlFor="contactTopic">Loan Type</label>
        <select id="contactTopic" name="contactTopic">
          <option value="personal">Personal Loan</option>
          <option value="home">Home Loan</option>
          <option value="education">Education Loan</option>
          <option value="car">Car Loan</option>
          <option value="lap">Loan Against Property</option>
        </select>

        <label htmlFor="contactMessage">Message</label>
        <textarea id="contactMessage" name="contactMessage" rows="4" placeholder="Share your requirement"></textarea>

        <button type="submit">Submit Query</button>
      </form>
    </section>
  )
}

export default Contact

