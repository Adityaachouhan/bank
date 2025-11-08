import ContactSection from '../components/Contact.jsx'
import './Contact.css'

function ContactPage() {
  return (
    <div className="contact-page">
      <section className="contact-page__intro">
        <h1>Contact Us</h1>
        <p>
          We are committed to making credit simple and transparent. Share your details and our experts will reach out
          within 24 hours.
        </p>
      </section>
      <ContactSection />
    </div>
  )
}

export default ContactPage

