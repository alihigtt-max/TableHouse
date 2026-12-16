import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

function NavBar() {
  const [isOpen, setIsOpen] = useState(false)

  function closeMenu() {
    setIsOpen(false)
  }

  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/" onClick={closeMenu}>
          TableHouse
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          aria-controls="mainNav"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className={`collapse navbar-collapse ${isOpen ? 'show' : ''}`} id="mainNav">
          <div className="navbar-nav ms-auto gap-md-3">
            <NavLink className="nav-link" to="/" end onClick={closeMenu}>Home</NavLink>
            <NavLink className="nav-link" to="/login" onClick={closeMenu}>Login</NavLink>
            <NavLink className="nav-link" to="/register" onClick={closeMenu}>Register</NavLink>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
