import { useEffect, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { WhiskerProvider, useWhisker } from './context/WhiskerContext'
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

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function GlobalSearchModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('')
  const navigate = useNavigate()

  if (!open) return null

  const q = query.trim().toLowerCase()
  const matchedBreeds = q
    ? breeds.filter((b) => `${b.name} ${b.tagline} ${b.origin} ${b.temperament.join(' ')}`.toLowerCase().includes(q)).slice(0, 5)
    : breeds.slice(0, 4)
  const matchedCare = q
    ? careGuides.filter((c) => `${c.title} ${c.category} ${c.summary}`.toLowerCase().includes(q)).slice(0, 4)
    : careGuides.slice(0, 3)
  const matchedJournal = q
    ? journalArticles.filter((j) => `${j.title} ${j.collection} ${j.subtitle}`.toLowerCase().includes(q)).slice(0, 3)
    : journalArticles.slice(0, 2)

  const go = (to: string) => {
    onClose()
    setQuery('')
    navigate(to)
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Search Whisker" onClick={onClose}>
      <div className="search-modal" onClick={(e) => e.stopPropagation()}>
        <div className="search-modal-head">
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 15 breeds, care guides, or journal stories..."
            aria-label="Search Whisker"
          />
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close search">✕</button>
        </div>

        <div className="search-results">
          <div>
            <span className="eyebrow">BREEDS</span>
            {matchedBreeds.length === 0 ? <p className="muted-small">No matching breeds.</p> : (
              matchedBreeds.map((b) => (
                <button key={b.id} type="button" className="search-row" onClick={() => go(`/breeds/${b.id}`)}>
                  <strong>{b.name}</strong>
                  <span>{b.tagline}</span>
                </button>
              ))
            )}
          </div>

          <div>
            <span className="eyebrow">CARE CENTRE</span>
            {matchedCare.length === 0 ? <p className="muted-small">No matching guides.</p> : (
              matchedCare.map((c) => (
                <button key={c.id} type="button" className="search-row" onClick={() => go(`/care#${c.id}`)}>
                  <strong>{c.title}</strong>
                  <span>{c.category}</span>
                </button>
              ))
            )}
          </div>

          <div>
            <span className="eyebrow">CAT JOURNAL</span>
            {matchedJournal.length === 0 ? <p className="muted-small">No matching articles.</p> : (
              matchedJournal.map((j) => (
                <button key={j.id} type="button" className="search-row" onClick={() => go(`/journal#${j.id}`)}>
                  <strong>{j.title}</strong>
                  <span>{j.readTime}</span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function Layout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [showTop, setShowTop] = useState(false)
  const { savedBreeds, savedArticles, darkMode, toggleDarkMode, user } = useWhisker()

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 450)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setMenuOpen(false)
  const totalSaved = savedBreeds.length + savedArticles.length

  return (
    <>
      <ScrollToTop />
      <header className="site-header">
        <div className="header-inner">
          <Link to="/" className="brand" onClick={close}>
            whisker<span>.</span>
          </Link>

          <button
            type="button"
            className="menu-button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>

          <nav className={menuOpen ? 'main-nav open' : 'main-nav'} aria-label="Main navigation">
            <NavLink to="/" end onClick={close}>Home</NavLink>
            <NavLink to="/breeds" onClick={close}>Breeds</NavLink>
            <NavLink to="/finder" onClick={close}>Breed Finder</NavLink>
            <NavLink to="/compare" onClick={close}>Compare</NavLink>
            <NavLink to="/care" onClick={close}>Care</NavLink>
            <NavLink to="/journal" onClick={close}>Journal</NavLink>
            <NavLink to="/games" onClick={close}>Arcade</NavLink>
            <NavLink to="/community" onClick={close}>Community</NavLink>
            <NavLink to="/about" onClick={close}>About</NavLink>
          </nav>

          <div className="header-tools">
            <button
              type="button"
              className="icon-btn"
              onClick={() => setSearchOpen(true)}
              aria-label="Open global search"
              title="Search Whisker"
            >
              ⌕
            </button>
            <button
              type="button"
              className="icon-btn"
              onClick={toggleDarkMode}
              aria-label="Toggle dark mode"
              title={darkMode ? 'Switch to warm cream mode' : 'Switch to evening reading mode'}
            >
              {darkMode ? '☀' : '☾'}
            </button>
            <Link to="/favourites" className="favourite-nav" onClick={close} title="Saved & Profile">
              ♡ <span>{user ? user.name.split(' ')[0] : 'Saved'}</span>
              <b>{totalSaved}</b>
            </Link>
          </div>
        </div>
      </header>

      <GlobalSearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      <main>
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
                <span className="eyebrow">404 · LOST IN THE CAT TREE</span>
                <h1>That page wandered off.</h1>
                <p>Even the most curious cats lose track of a sunbeam occasionally.</p>
                <Link className="button button-dark" to="/">Return home</Link>
              </section>
            }
          />
        </Routes>
      </main>

      {showTop && (
        <button
          type="button"
          className="back-to-top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
        >
          ↑
        </button>
      )}

      <footer className="site-footer">
        <div className="footer-main">
          <div>
            <Link to="/" className="brand footer-brand">
              whisker<span>.</span>
            </Link>
            <p>Curious minds. Soft paws. An editorial world of cats, care, and community.</p>
          </div>
          <div className="footer-grid-links">
            <div>
              <span className="eyebrow">DISCOVER</span>
              <Link to="/breeds">15-Breed Encyclopedia</Link>
              <Link to="/finder">Breed Finder</Link>
              <Link to="/compare">Compare Breeds</Link>
              <Link to="/games">Games Arcade</Link>
            </div>
            <div>
              <span className="eyebrow">READ & CONNECT</span>
              <Link to="/care">Cat Care Centre</Link>
              <Link to="/journal">Cat Journal</Link>
              <Link to="/community">Cat Community</Link>
              <Link to="/favourites">Profile & Saved</Link>
            </div>
            <div>
              <span className="eyebrow">TRUST</span>
              <Link to="/about">About & Mission</Link>
              <Link to="/about#editorial">Editorial Standards</Link>
              <Link to="/about#disclaimer">Medical Disclaimer</Link>
              <Link to="/about#contact">Contact Us</Link>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Whisker Magazine</span>
          <span>Informational content only — always consult a licensed veterinarian for medical advice. 🐾</span>
        </div>
      </footer>
    </>
  )
}

export default function App() {
  return (
    <WhiskerProvider>
      <BrowserRouter>
        <Layout />
      </BrowserRouter>
    </WhiskerProvider>
  )
}
