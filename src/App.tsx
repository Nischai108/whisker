import { Analytics } from '@vercel/analytics/react'
import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { useWhisker } from './context/WhiskerContext'
import { breeds } from './data/breeds'
import { careGuides, journalArticles } from './data/editorial'
import Home from './pages/Home'
import Breeds from './pages/Breeds'
import BreedDetail from './pages/BreedDetail'
import Compare from './pages/Compare'
import BreedFinder from './pages/BreedFinder'
import Care from './pages/Care'
import Journal from './pages/Journal'
import Games from './pages/Games'
import Community from './pages/Community'
import Favourites from './pages/Favourites'
import About from './pages/About'

const navItems = [
  { to: '/breeds', label: 'Breeds' },
  { to: '/compare', label: 'Compare' },
  { to: '/finder', label: 'Breed Finder' },
  { to: '/care', label: 'Care Guides' },
  { to: '/journal', label: 'Journal' },
  { to: '/games', label: 'Games' },
  { to: '/community', label: 'Community' },
  { to: '/about', label: 'About' },
]

function SearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

function SunIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  )
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [pathname, hash])
  return null
}

function GlobalSearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    if (open) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null

  const q = query.trim().toLowerCase()
  const matchedBreeds = q
    ? breeds.filter((b) =>
        `${b.name} ${b.origin} ${b.temperament.join(' ')} ${b.coat} ${b.size}`
          .toLowerCase()
          .includes(q)
      )
    : breeds.slice(0, 4)

  const matchedGuides = q
    ? careGuides.filter((g) => `${g.title} ${g.category} ${g.summary}`.toLowerCase().includes(q))
    : careGuides.slice(0, 3)

  const matchedArticles = q
    ? journalArticles.filter((a) =>
        `${a.title} ${a.collection} ${a.subtitle}`.toLowerCase().includes(q)
      )
    : journalArticles.slice(0, 2)

  const go = (path: string) => {
    onClose()
    setQuery('')
    navigate(path)
  }

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Global Search"
      onClick={onClose}
    >
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-head">
          <input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search breeds, care guides, journal stories..."
            aria-label="Search Whisker"
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">
            <CloseIcon />
          </button>
        </div>

        <div className="search-results">
          <div className="search-group">
            <span className="eyebrow">Breeds ({matchedBreeds.length})</span>
            {matchedBreeds.slice(0, 5).map((b) => (
              <button
                key={b.id}
                type="button"
                className="search-row"
                onClick={() => go(`/breeds/${b.id}`)}
              >
                <strong>{b.name}</strong>
                <span>
                  {b.origin} &middot; {b.coat} coat &middot; {b.size}
                </span>
              </button>
            ))}
          </div>

          <div className="search-group">
            <span className="eyebrow">Care Guides ({matchedGuides.length})</span>
            {matchedGuides.slice(0, 4).map((g) => (
              <button
                key={g.id}
                type="button"
                className="search-row"
                onClick={() => go(`/care#${g.id}`)}
              >
                <strong>{g.title}</strong>
                <span>{g.category}</span>
              </button>
            ))}
          </div>

          <div className="search-group">
            <span className="eyebrow">Journal ({matchedArticles.length})</span>
            {matchedArticles.slice(0, 3).map((a) => (
              <button
                key={a.id}
                type="button"
                className="search-row"
                onClick={() => go(`/journal#${a.id}`)}
              >
                <strong>{a.title}</strong>
                <span>{a.readTime}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const { theme, toggleTheme, savedBreeds, user, toast, cloudMode } = useWhisker()
  const [searchOpen, setSearchOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const onShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setSearchOpen((v) => !v)
      }
    }
    const onScroll = () => setShowTop(window.scrollY > 420)
    window.addEventListener('keydown', onShortcut)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('keydown', onShortcut)
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <div className="app-shell">
      <ScrollToTop />

      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand" onClick={() => setMobileMenu(false)}>
            Whisker<span>.</span>
          </Link>

          <nav className={mobileMenu ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? 'active' : undefined)}
                onClick={() => setMobileMenu(false)}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-tools">
            <button
              type="button"
              className="search-trigger"
              onClick={() => setSearchOpen(true)}
              aria-label="Search Whisker (Ctrl+K)"
            >
              <SearchIcon />
              <span className="search-trigger-label">Search</span>
              <kbd>Ctrl K</kbd>
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={toggleTheme}
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
              title="Toggle theme"
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
            <Link to="/favourites" className="favourite-nav" onClick={() => setMobileMenu(false)}>
              <span>{user ? user.name.split(' ')[0] : 'Saved'}</span>
              <b>{savedBreeds.length}</b>
            </Link>
            <button
              type="button"
              className="menu-button"
              onClick={() => setMobileMenu((v) => !v)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenu ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/breeds" element={<Breeds />} />
          <Route path="/breeds/:id" element={<BreedDetail />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/finder" element={<BreedFinder />} />
          <Route path="/care" element={<Care />} />
          <Route path="/journal" element={<Journal />} />
          <Route path="/games" element={<Games />} />
          <Route path="/community" element={<Community />} />
          <Route path="/favourites" element={<Favourites />} />
          <Route path="/about" element={<About />} />
          <Route
            path="*"
            element={
              <section className="container empty-state">
                <span className="eyebrow">404 &middot; PAGE NOT FOUND</span>
                <h1>This curious cat wandered off the map.</h1>
                <p>The page you&rsquo;re looking for doesn&rsquo;t exist, but 15 cat breeds are waiting.</p>
                <Link to="/" className="button button-dark">
                  Return Home
                </Link>
              </section>
            }
          />
        </Routes>
      </main>

      <footer className="site-footer">
        <div className="footer-main">
          <div style={{ maxWidth: 320 }}>
            <Link to="/" className="brand footer-brand">
              Whisker<span>.</span>
            </Link>
            <p style={{ fontSize: 13, lineHeight: 1.7, color: '#cbd5cf', marginTop: 12 }}>
              An editorial cat magazine and knowledge companion crafted for curious owners,
              first-time adopters, and lifelong feline admirers.
            </p>
            <span className="sync-badge">
              {cloudMode === 'supabase' ? '● Live Cloud Sync Active' : '○ Local Storage Mode'}
            </span>
          </div>

          <div className="footer-grid-links">
            <div>
              <span className="eyebrow">Explore</span>
              <Link to="/breeds">All 15 Breeds</Link>
              <Link to="/compare">Compare Breeds</Link>
              <Link to="/finder">Breed Finder Quiz</Link>
              <Link to="/care">Cat Care Centre</Link>
            </div>
            <div>
              <span className="eyebrow">Read &amp; Play</span>
              <Link to="/journal">The Cat Journal</Link>
              <Link to="/games">Games Arcade</Link>
              <Link to="/community">Community Feed</Link>
              <Link to="/favourites">Saved &amp; Profile</Link>
            </div>
            <div>
              <span className="eyebrow">Standards</span>
              <Link to="/about">About Whisker</Link>
              <Link to="/about#editorial">Editorial Standards</Link>
              <Link to="/about#disclaimer">Medical Disclaimer</Link>
              <Link to="/about#credits">Photo Credits</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Whisker Magazine. Made with warmth for cat lovers.</span>
          <span>Educational content only &mdash; always consult a licensed veterinarian.</span>
        </div>
      </footer>

      {showTop && (
        <button
          type="button"
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          &uarr;
        </button>
      )}

      {toast && (
        <div className="toast-pill" role="status" aria-live="polite">
          <span>{'🐾'}</span>
          <span>{toast}</span>
        </div>
      )}

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <Analytics />
    </div>
  )
}
