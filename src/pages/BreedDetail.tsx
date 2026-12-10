import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import CatImage from '../components/CatImage'
import { breeds } from '../data/breeds'
import { useWhisker } from '../context/WhiskerContext'

function TraitBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="trait-row">
      <div className="trait-label">
        <span>{label}</span>
        <strong>{value}/5</strong>
      </div>
      <div className="trait-dots" aria-label={`${label}: ${value} out of 5`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <span key={n} className={n <= value ? 'trait-dot filled' : 'trait-dot'} />
        ))}
      </div>
    </div>
  )
}

export default function BreedDetail() {
  const { id } = useParams()
  const { savedBreeds, toggleSavedBreed, compareIds, toggleCompare, markViewedBreed, showToast } =
    useWhisker()
  const [copied, setCopied] = useState(false)

  const breed = breeds.find((b) => b.id === id)

  useEffect(() => {
    if (breed) markViewedBreed(breed.id)
  }, [breed?.id, markViewedBreed])

  if (!breed) {
    return (
      <section className="container empty-state">
        <span className="eyebrow">BREED NOT FOUND</span>
        <h1>We couldn’t find that cat profile.</h1>
        <Link to="/breeds" className="button button-dark">
          Back to all breeds
        </Link>
      </section>
    )
  }

  const isSaved = savedBreeds.includes(breed.id)
  const inCompare = compareIds.includes(breed.id)
  const similar = breeds.filter((b) => breed.similarIds.includes(b.id))

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      showToast('Profile link copied to clipboard')
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <article className="container page-wrap">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/breeds">Breeds</Link> / <span>{breed.name}</span>
      </nav>

      <div className="detail-hero">
        <figure className="detail-figure">
          <CatImage
            src={breed.image}
            fallbackSrc={breed.fallbackImage}
            alt={breed.name}
            className="detail-photo"
            loading="eager"
          />
          <figcaption className="photo-credit">Photo: {breed.photoCredit}</figcaption>
        </figure>
        <div>
          <span className="eyebrow">{breed.origin.toUpperCase()}</span>
          <h1>{breed.name}</h1>
          <p className="lead">{breed.summary}</p>
          <div className="pill-row">
            {breed.temperament.map((t) => (
              <span key={t} className="pill">
                {t}
              </span>
            ))}
          </div>
          <div className="hero-actions" style={{ marginTop: 24 }}>
            <button
              type="button"
              className={isSaved ? 'button button-saved' : 'button button-dark'}
              onClick={() => toggleSavedBreed(breed.id)}
            >
              {isSaved ? '♥ Saved to Favourites' : '♡ Save Breed'}
            </button>
            <button
              type="button"
              className="button button-light"
              onClick={() => toggleCompare(breed.id)}
            >
              {inCompare ? '✓ Added to Compare' : '+ Add to Compare'}
            </button>
            <button type="button" className="link-btn" onClick={handleShare}>
              {copied ? 'Link copied!' : 'Share profile'}
            </button>
          </div>
        </div>
      </div>

      <section className="stats-strip">
        <div>
          <small>SIZE & WEIGHT</small>
          <strong>
            {breed.size} ({breed.weightRange})
          </strong>
        </div>
        <div>
          <small>COAT</small>
          <strong>{breed.coat}</strong>
        </div>
        <div>
          <small>GROOMING</small>
          <strong>{breed.grooming}</strong>
        </div>
        <div>
          <small>ACTIVITY</small>
          <strong>{breed.activity}</strong>
        </div>
        <div>
          <small>LIFESPAN</small>
          <strong>{breed.lifespan}</strong>
        </div>
        <div>
          <small>APARTMENT</small>
          <strong>{breed.apartmentFriendly ? 'Well-suited' : 'Needs extra space'}</strong>
        </div>
      </section>

      <section className="editorial-card trait-panel">
        <div className="section-head" style={{ marginBottom: 16 }}>
          <div>
            <span className="eyebrow">AT A GLANCE · TEMPERAMENT PROFILE</span>
            <h2>Characteristic scores</h2>
          </div>
          <span className="muted-small">1 = low · 5 = high</span>
        </div>
        <div className="trait-grid">
          <TraitBar label="Affection & bonding" value={breed.traits.affection} />
          <TraitBar label="Playfulness & energy" value={breed.traits.playfulness} />
          <TraitBar label="Vocality & chatter" value={breed.traits.vocality} />
          <TraitBar label="Shedding level" value={breed.traits.shedding} />
          <TraitBar label="Kid & family friendliness" value={breed.traits.kidFriendly} />
        </div>
      </section>

      <div className="detail-grid">
        <section className="editorial-card">
          <span className="eyebrow">ORIGIN & HISTORY</span>
          <h2>Where the {breed.name} began</h2>
          <p>{breed.history}</p>
        </section>

        <section className="editorial-card">
          <span className="eyebrow">PHYSICAL APPEARANCE</span>
          <h2>Signature look</h2>
          <p>{breed.appearance}</p>
        </section>

        <section className="editorial-card">
          <span className="eyebrow">TEMPERAMENT</span>
          <h2>Personality at home</h2>
          <p>{breed.personality}</p>
        </section>

        <section className="editorial-card">
          <span className="eyebrow">COAT & GROOMING</span>
          <h2>Keeping them comfortable</h2>
          <p>{breed.groomingNotes}</p>
        </section>

        <section className="editorial-card">
          <span className="eyebrow">ACTIVITY & PLAY</span>
          <h2>Exercise & enrichment</h2>
          <p>{breed.exerciseNotes}</p>
        </section>

        <section className="editorial-card">
          <span className="eyebrow">NUTRITION</span>
          <h2>Diet considerations</h2>
          <p>{breed.dietNotes}</p>
        </section>

        <section className="editorial-card">
          <span className="eyebrow">FAMILY & HOME</span>
          <h2>Compatibility & environment</h2>
          <p>
            <strong>Household:</strong> {breed.compatibility}
          </p>
          <p>
            <strong>Living space:</strong> {breed.livingEnvironment}
          </p>
        </section>

        <section className="editorial-card warning-card">
          <span className="eyebrow">HEALTH CONSIDERATIONS</span>
          <h2>Preventive veterinary care</h2>
          <p>{breed.healthNotes}</p>
          <small>
            Always consult a licensed veterinarian for tailored health advice and screening.
          </small>
        </section>
      </div>

      <section className="section-block">
        <span className="eyebrow">FREQUENTLY ASKED QUESTIONS</span>
        <h2>Common questions about the {breed.name}</h2>
        <div className="faq-list">
          {breed.faqs.map((f) => (
            <details key={f.q} className="faq-item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="section-block">
        <div className="section-head">
          <div>
            <span className="eyebrow">IF YOU LIKE THE {breed.name.toUpperCase()}</span>
            <h2>Similar breeds to explore</h2>
          </div>
          <Link to="/compare" className="text-link">
            Open Comparison Tool →
          </Link>
        </div>
        <div className="breed-grid">
          {similar.map((sim) => (
            <Link key={sim.id} to={`/breeds/${sim.id}`} className="breed-card">
              <div className="breed-card-media">
                <CatImage src={sim.image} fallbackSrc={sim.fallbackImage} alt={sim.name} />
              </div>
              <div className="breed-card-body">
                <span className="eyebrow">{sim.origin}</span>
                <h3>{sim.name}</h3>
                <p>{sim.tagline}.</p>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </article>
  )
}
