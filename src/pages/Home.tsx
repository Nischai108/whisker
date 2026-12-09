import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { breeds, catFacts, getBreedOfTheDay } from '../data/breeds'
import { careGuides, journalArticles } from '../data/editorial'
import { useWhisker } from '../context/WhiskerContext'

export default function Home() {
  const { savedBreeds, toggleSavedBreed } = useWhisker()
  const [factIndex, setFactIndex] = useState(0)
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [emailError, setEmailError] = useState('')

  const featured = getBreedOfTheDay()
  const popularBreeds = breeds.slice(0, 6)

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setEmailError('Please enter a valid email address.')
      return
    }
    setEmailError('')
    setSubscribed(true)
    setEmail('')
  }

  return (
    <div>
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow">ISSUE 01 · EDITORIAL CAT MAGAZINE</span>
          <h1>
            Curious minds. <em>Soft paws.</em> A world of cats.
          </h1>
          <p className="hero-intro">
            Whisker is an editorial companion for cat lovers—bringing together a 15-breed
            encyclopedia, vet-conscious care guides, thoughtful stories, playful arcade challenges,
            and a warm feline community.
          </p>
          <div className="hero-actions">
            <Link to="/breeds" className="button button-dark">
              Explore 15 Breeds →
            </Link>
            <Link to="/finder" className="text-link">
              Take the Breed Finder
            </Link>
          </div>
          <p className="hero-note">
            <span>🐾</span> Curated photography · Practical care · Zero clutter
          </p>
        </div>

        <div className="hero-visual">
          <img
            src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=1100"
            alt="Portrait of a Maine Coon cat in warm natural light"
          />
          <div className="hero-stamp">
            <span>15</span>
            <small>BREEDS</small>
          </div>
          <Link to={`/breeds/${featured.id}`} className="floating-note">
            <span>CAT OF THE DAY</span>
            <strong>{featured.name}</strong>
            <small>{featured.tagline} →</small>
          </Link>
        </div>
      </section>

      <section className="band band-tint">
        <div className="container split-feature">
          <img src={featured.image} alt={featured.name} className="feature-photo" />
          <div>
            <span className="eyebrow">CAT OF THE DAY · {featured.origin.toUpperCase()}</span>
            <h2>Meet the <em>{featured.name}</em></h2>
            <p className="lead">{featured.summary}</p>
            <div className="pill-row">
              <span className="pill">{featured.size}</span>
              <span className="pill">{featured.coat} coat</span>
              <span className="pill">{featured.activity} activity</span>
              <span className="pill">{featured.lifespan}</span>
            </div>
            <p className="fact-inline">
              <strong>Editorial note:</strong> {featured.fact}
            </p>
            <div className="hero-actions">
              <Link to={`/breeds/${featured.id}`} className="button button-dark">
                Read full profile
              </Link>
              <Link to="/compare" className="text-link">
                Compare with another breed
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container section-block">
        <div className="section-head">
          <div>
            <span className="eyebrow">THE ENCYCLOPEDIA</span>
            <h2>Explore popular cat breeds</h2>
          </div>
          <Link to="/breeds" className="text-link">View all 15 breeds →</Link>
        </div>

        <div className="breed-grid">
          {popularBreeds.map((breed) => {
            const isSaved = savedBreeds.includes(breed.id)
            return (
              <article key={breed.id} className="breed-card">
                <Link to={`/breeds/${breed.id}`} className="breed-card-media">
                  <img src={breed.image} alt={breed.name} loading="lazy" />
                </Link>
                <div className="breed-card-body">
                  <div className="card-meta-row">
                    <span className="eyebrow">{breed.origin}</span>
                    <button
                      type="button"
                      className={isSaved ? 'heart-btn saved' : 'heart-btn'}
                      onClick={() => toggleSavedBreed(breed.id)}
                      aria-label={isSaved ? `Remove ${breed.name} from saved` : `Save ${breed.name}`}
                    >
                      {isSaved ? '♥' : '♡'}
                    </button>
                  </div>
                  <h3>
                    <Link to={`/breeds/${breed.id}`}>{breed.name}</Link>
                  </h3>
                  <p>{breed.tagline}.</p>
                  <div className="pill-row">
                    <span className="pill">{breed.size}</span>
                    <span className="pill">{breed.coat}</span>
                    <span className="pill">{breed.activity} energy</span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </section>

      <section className="container section-block">
        <div className="editorial-banner">
          <div>
            <span className="eyebrow">PERSONALISED DISCOVERY</span>
            <h2>Find the feline temperament that fits your home.</h2>
            <p>
              Answer six thoughtful questions about your living space, grooming routine, and daily
              rhythm. We’ll match you with breeds—and explain why each fits.
            </p>
          </div>
          <Link to="/finder" className="button button-light">
            Start Breed Finder →
          </Link>
        </div>
      </section>

      <section className="band band-tint">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">CAT CARE CENTRE</span>
              <h2>Trustworthy essentials for every life stage</h2>
            </div>
            <Link to="/care" className="text-link">All 9 care categories →</Link>
          </div>
          <div className="card-grid-4">
            {careGuides.slice(0, 4).map((guide) => (
              <Link key={guide.id} to={`/care#${guide.id}`} className="editorial-card">
                <span className="eyebrow">{guide.category}</span>
                <h3>{guide.title}</h3>
                <p>{guide.summary}</p>
                <span className="card-link">Read guide →</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container section-block two-col-cards">
        <div className="fact-box">
          <span className="eyebrow">DID YOU KNOW?</span>
          <h3>“{catFacts[factIndex]}”</h3>
          <button
            type="button"
            className="button button-dark"
            onClick={() => setFactIndex((i) => (i + 1) % catFacts.length)}
          >
            Another cat fact ↻
          </button>
        </div>

        <div className="arcade-box">
          <span className="eyebrow">GAMES ARCADE</span>
          <h3>Play with your cat knowledge</h3>
          <p>
            Test your reflexes in <strong>Paw Pop</strong>, identify silhouettes in{' '}
            <strong>Guess the Breed</strong>, match pairs in <strong>Memory Match</strong>, or
            tackle <strong>Cat Trivia</strong>.
          </p>
          <Link to="/games" className="button button-dark">
            Enter the Arcade →
          </Link>
        </div>
      </section>

      <section className="container section-block">
        <div className="section-head">
          <div>
            <span className="eyebrow">THE CAT JOURNAL</span>
            <h2>Stories, behaviour & slow living</h2>
          </div>
          <Link to="/journal" className="text-link">Read all stories →</Link>
        </div>
        <div className="journal-grid">
          {journalArticles.slice(0, 3).map((article) => (
            <Link key={article.id} to={`/journal#${article.id}`} className="journal-card">
              <img src={article.image} alt={article.title} loading="lazy" />
              <div className="journal-card-body">
                <span className="eyebrow">{article.collection} · {article.readTime}</span>
                <h3>{article.title}</h3>
                <p>{article.subtitle}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="band band-tint">
        <div className="container newsletter-box">
          <div>
            <span className="eyebrow">SUNDAY DISPATCH</span>
            <h2>Notes for curious cat people.</h2>
            <p>One calm email a week with breed spotlights, seasonal care tips, and reader photos.</p>
          </div>
          {subscribed ? (
            <div className="success-box">
              <strong>You’re on the list! 🐾</strong>
              <p>Welcome to Whisker’s Sunday dispatch.</p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="newsletter-form" noValidate>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                aria-label="Email address"
              />
              <button type="submit" className="button button-dark">Subscribe</button>
              {emailError && <span className="form-error">{emailError}</span>}
            </form>
          )}
        </div>
      </section>
    </div>
  )
}
