import './Footer.css'
import { logo } from '../assets/index.js'

const footerLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Support', href: '#' },
]

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__brand">
          <img src={logo} alt="FinEdge" />
          <div>
            <h3>FinEdge</h3>
            <p>Empowering smarter credit decisions for every Indian household.</p>
          </div>
        </div>
        <div className="footer__links">
          {footerLinks.map(({ label, href }) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </div>
      </div>
      <p className="footer__note">© {new Date().getFullYear()} FinEdge Finance Pvt. Ltd. All rights reserved.</p>
    </footer>
  )
}

export default Footer

