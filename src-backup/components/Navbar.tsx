
import { Link, NavLink } from 'react-router-dom'
import { useState } from 'react'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="header">
      <Link to="/" className="logo" onClick={closeMenu}>
        whisker<span>.</span>
      </Link>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <NavLink to="/" onClick={closeMenu}>
          Home
        </NavLink>

        <NavLink to="/breeds" onClick={closeMenu}>
          Cat breeds
        </NavLink>

        <NavLink to="/games" onClick={closeMenu}>
          Games
        </NavLink>

        <NavLink to="/care" onClick={closeMenu}>
          Care guide
        </NavLink>

        <NavLink to="/about" onClick={closeMenu}>
          About
        </NavLink>
      </nav>

      <Link to="/favourites" className="saved-link" onClick={closeMenu}>
        ♡ Favourites
      </Link>
    </header>
  )
}

export default Navbar
