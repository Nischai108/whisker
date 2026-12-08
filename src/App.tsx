import { useState } from 'react'
import './App.css'

type Breed = {
  name: string
  country: string
  type: string
  description: string
  image: string
}

const breeds: Breed[] = [
  {
    name: 'Maine Coon',
    country: 'United States',
    type: 'Fluffy',
    description: 'A gentle giant with a big heart and a beautiful coat.',
    image:
      'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=800',
  },
  {
    name: 'British Shorthair',
    country: 'Great Britain',
    type: 'Calm',
    description: 'A relaxed companion who loves a peaceful afternoon.',
    image:
      'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=800',
  },
  {
    name: 'Siamese',
    country: 'Thailand',
    type: 'Social',
    description: 'A curious, chatty friend who loves being around people.',
    image:
      'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?w=800',
  },
]

const filters = ['All cats', 'Fluffy', 'Calm', 'Social']

function App() {
  const [activeFilter, setActiveFilter] = useState('All cats')
  const [savedBreeds, setSavedBreeds] = useState<string[]>([])
  const [menuOpen, setMenuOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const filteredBreeds =
    activeFilter === 'All cats'
      ? breeds
      : breeds.filter((breed) => breed.type === activeFilter)

  const toggleSaved = (name: string) => {
    setSavedBreeds((current) =>
      current.includes(name)
        ? current.filter((breed) => breed !== name)
        : [...current, name],
    )
  }

  const handleSubscribe = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (email.trim()) {
      setSubscribed(true)
      setEmail('')
    }
  }

  return (
    <div className="website">
      <header className="header">
        <a href="#home" className="logo">
          whisker<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          <a href="#home" onClick={() => setMenuOpen(false)}>
            Home
          </a>
          <a href="#breeds" onClick={() => setMenuOpen(false)}>
            Cat breeds
          </a>
          <a href="#care" onClick={() => setMenuOpen(false)}>
            Care guide
          </a>
          <a href="#newsletter" onClick={() => setMenuOpen(false)}>
            Community
          </a>
        </nav>

        <a href="#breeds" className="saved-link">
          ♡ Saved ({savedBreeds.length})
        </a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">A LITTLE WORLD OF CATS</span>

            <h1>
              Curious minds.
              <br />
              <span>Soft paws.</span>
            </h1>

            <p>
              Everything you need to know about your feline friends.
              Discover breeds, learn how to care for them, and fall in
              love a little more every day.
            </p>

            <div className="hero-actions">
              <a href="#breeds" className="primary-button">
                Explore cat breeds <span>↗</span>
              </a>
              <a href="#care" className="text-button">
                Learn to care <span>→</span>
              </a>
            </div>

            <div className="hero-note">
              <span className="paw">🐾</span>
              Made for people who love cats
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=1000"
              alt="A beautiful ginger cat"
            />

            <div className="featured-label">
              <small>CAT OF THE WEEK</small>
              <h3>Meet Marmalade</h3>
            </div>

            <div className="hero-sticker">Purrfect<br />companions!</div>
          </div>
        </section>

        <section className="breeds-section section" id="breeds">
          <div className="section-heading">
            <div>
              <span className="eyebrow">FIND YOUR FELINE FRIEND</span>
              <h2>Meet the <em>breeds.</em></h2>
            </div>

            <p>
              Every cat has a personality of its own.
              Find the one that speaks to your heart.
            </p>
          </div>

          <div className="filter-buttons">
            {filters.map((filter) => (
              <button
                key={filter}
                className={activeFilter === filter ? 'filter active' : 'filter'}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="breed-grid">
            {filteredBreeds.map((breed) => (
              <article className="breed-card" key={breed.name}>
                <div className="breed-image">
                  <img src={breed.image} alt={breed.name} loading="lazy" />

                  <button
                    className={
                      savedBreeds.includes(breed.name)
                        ? 'save-button saved'
                        : 'save-button'
                    }
                    onClick={() => toggleSaved(breed.name)}
                    aria-label={`Save ${breed.name}`}
                  >
                    {savedBreeds.includes(breed.name) ? '♥' : '♡'}
                  </button>

                  <span className="breed-tag">{breed.type}</span>
                </div>

                <div className="breed-info">
                  <span className="breed-country">{breed.country}</span>
                  <h3>{breed.name}</h3>
                  <p>{breed.description}</p>

                  <button
                    className="card-link"
                    onClick={() => toggleSaved(breed.name)}
                  >
                    {savedBreeds.includes(breed.name)
                      ? 'Remove from saved'
                      : 'Save this breed'}{' '}
                    <span>→</span>
                  </button>
                </div>
              </article>
            ))}
          </div>

          {filteredBreeds.length === 0 && (
            <p className="empty-message">No breeds found in this category.</p>
          )}
        </section>

        <section className="care-section section" id="care">
          <div className="care-intro">
            <span className="eyebrow">A HAPPY CAT IS A HEALTHY CAT</span>
            <h2>
              Little things.
              <br />
              <em>Big love.</em>
            </h2>
            <p>
              Good care is all about understanding your cat's needs.
              Here are a few simple ways to keep your furry friend happy.
            </p>
            <a href="#newsletter" className="primary-button">
              Get more tips <span>↗</span>
            </a>
          </div>

          <div className="care-list">
            <article className="care-item">
              <span className="care-number">01</span>
              <div>
                <h3>Food & nutrition</h3>
                <p>Give your cat balanced meals and fresh water every day.</p>
              </div>
              <span className="care-icon">🥣</span>
            </article>

            <article className="care-item">
              <span className="care-number">02</span>
              <div>
                <h3>Play & exercise</h3>
                <p>Keep those paws moving with toys and fun playtime.</p>
              </div>
              <span className="care-icon">🧶</span>
            </article>

            <article className="care-item">
              <span className="care-number">03</span>
              <div>
                <h3>Grooming & hygiene</h3>
                <p>Regular brushing and a clean litter box go a long way.</p>
              </div>
              <span className="care-icon">🪮</span>
            </article>

            <article className="care-item">
              <span className="care-number">04</span>
              <div>
                <h3>Health checkups</h3>
                <p>Visit your veterinarian for regular health checkups.</p>
              </div>
              <span className="care-icon">🩺</span>
            </article>
          </div>
        </section>

        <section className="newsletter-section" id="newsletter">
          <div className="newsletter-content">
            <span className="eyebrow">A NOTE FROM THE CAT CORNER</span>
            <h2>
              More purrs.
              <br />
              Less scrolling.
            </h2>
            <p>
              Get adorable cat stories, helpful care tips, and little
              reminders to make your cat's day.
            </p>

            {subscribed ? (
              <div className="success-message">
                You're on the list! Thanks for joining our cat community. 🐾
              </div>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                />
                <button type="submit">Count me in ↗</button>
              </form>
            )}

            <small className="newsletter-note">
              No spam. Just pawsome things.
            </small>
          </div>

          <div className="newsletter-decoration">🐈</div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-top">
          <div>
            <a href="#home" className="logo footer-logo">
              whisker<span>.</span>
            </a>
            <p>A little corner of the internet for cat people.</p>
          </div>

          <div className="footer-links">
            <a href="#home">Home</a>
            <a href="#breeds">Cat breeds</a>
            <a href="#care">Care guide</a>
            <a href="#newsletter">Community</a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Whisker. Made with love and a little cat hair.</span>
          <span>Stay curious. Stay pawsitive. 🐾</span>
        </div>
      </footer>
    </div>
  )
}

export default App