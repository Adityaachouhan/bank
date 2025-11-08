import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import './Navbar.css'
import { logo } from '../assets/index.js'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleToggle = () => {
    setIsMenuOpen((prev) => !prev)
  }

  const closeMenu = () => setIsMenuOpen(false)

  return (
    <header className="navbar">
      <div className="navbar__logo">
        <img src={logo} alt="FinEdge" />
        <span className="navbar__name">FinEdge</span>
      </div>
      <button className="navbar__toggle" type="button" onClick={handleToggle}>
        <span />
        <span />
        <span />
      </button>
      <nav className={`navbar__links ${isMenuOpen ? 'navbar__links--open' : ''}`}>
        <NavLink to="/" className={({ isActive }) => (isActive ? 'active' : undefined)} onClick={closeMenu}>
          Home
        </NavLink>
        <NavLink to="/loans" className={({ isActive }) => (isActive ? 'active' : undefined)} onClick={closeMenu}>
          Loans
        </NavLink>
        <NavLink
          to="/emi-calculator"
          className={({ isActive }) => (isActive ? 'active' : undefined)}
          onClick={closeMenu}
        >
          EMI Calculator
        </NavLink>
        <NavLink to="/contact" className={({ isActive }) => (isActive ? 'active' : undefined)} onClick={closeMenu}>
          Contact
        </NavLink>
      </nav>
    </header>
  )
}

export default Navbar

