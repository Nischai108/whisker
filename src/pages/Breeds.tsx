import { useState } from 'react'
import { Link } from 'react-router-dom'
import CatImage from '../components/CatImage'
import { breeds } from '../data/breeds'
import { useWhisker } from '../context/WhiskerContext'

type SortOption = 'featured' | 'name' | 'affection' | 'playfulness' | 'low-shedding'

export default function Breeds() {
  const { savedBreeds, toggleSavedBreed, compareIds, toggleCompare, clearCompare } = useWhisker()
  const [search, setSearch] = useState('')
  const [size, setSize] = useState('All')
  const [coat, setCoat] = useState('All')
  const [grooming, setGrooming] = useState('All')
  const [activity, setActivity] = useState('All')
  const [apartmentOnly, setApartmentOnly] = useState(false)
  const [familyOnly, setFamilyOnly] = useState(false)
  const [sortBy, setSortBy] = useState<SortOption>('featured')

  const filtered = breeds
    .filter((b) => {
      const matchesSearch =
        !search.trim() ||
        `${b.name} ${b.origin} ${b.tagline} ${b.temperament.join(' ')}`
          .toLowerCase()
          .includes(search.trim().toLowerCase())
      if (!matchesSearch) return false
      if (size !== 'All' && b.size !== size) return false
      if (coat !== 'All' && b.coat !== coat) return false
      if (grooming !== 'All' && b.grooming !== grooming) return false
      if (activity !== 'All' && b.activity !== activity) return false
      if (apartmentOnly && !b.apartmentFriendly) return false
      if (familyOnly && !b.familyFriendly) return false
      return true
    })
    .slice()
    .sort((a, b) => {
      if (sortBy === 'name') return a.name.localeCompare(b.name)
      if (sortBy === 'affection') return b.traits.affection - a.traits.affection
      if (sortBy === 'playfulness') return b.traits.playfulness - a.traits.playfulness
      if (sortBy === 'low-shedding') return a.traits.shedding - b.traits.shedding
      return 0
    })

  const compareBreeds = compareIds
    .map((id) => breeds.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b))

  const resetFilters = () => {
    setSearch('')
    setSize('All')
    setCoat('All')
    setGrooming('All')
    setActivity('All')
    setApartmentOnly(false)
    setFamilyOnly(false)
    setSortBy('featured')
  }

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <span className="eyebrow">CAT ENCYCLOPEDIA · 15 PROFILES</span>
        <h1>
          Explore <em>cat breeds</em>
        </h1>
        <p className="lead">
          Filter by coat, size, grooming commitment, and lifestyle—or pick up to three breeds to
          compare side by side.
        </p>
      </div>

      <section className="filter-bar" aria-label="Filter cat breeds">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search breed, trait, or origin..."
          aria-label="Search breeds"
        />
        <select value={size} onChange={(e) => setSize(e.target.value)} aria-label="Size filter">
          <option value="All">All sizes</option>
          <option value="Small">Small</option>
          <option value="Medium">Medium</option>
          <option value="Large">Large</option>
        </select>
        <select value={coat} onChange={(e) => setCoat(e.target.value)} aria-label="Coat filter">
          <option value="All">All coats</option>
          <option value="Hairless">Hairless</option>
          <option value="Short">Short</option>
          <option value="Medium">Medium</option>
          <option value="Long">Long</option>
        </select>
        <select
          value={grooming}
          onChange={(e) => setGrooming(e.target.value)}
          aria-label="Grooming filter"
        >
          <option value="All">Any grooming</option>
          <option value="Low">Low grooming</option>
          <option value="Moderate">Moderate grooming</option>
          <option value="High">High grooming</option>
        </select>
        <select
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
          aria-label="Activity filter"
        >
          <option value="All">Any activity</option>
          <option value="Low">Low activity</option>
          <option value="Moderate">Moderate activity</option>
          <option value="High">High activity</option>
        </select>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          aria-label="Sort breeds"
        >
          <option value="featured">Sort: Editorial order</option>
          <option value="name">Sort: Name (A–Z)</option>
          <option value="affection">Sort: Most affectionate</option>
          <option value="playfulness">Sort: Most playful</option>
          <option value="low-shedding">Sort: Lowest shedding</option>
        </select>
        <label className="check-pill">
          <input
            type="checkbox"
            checked={apartmentOnly}
            onChange={(e) => setApartmentOnly(e.target.checked)}
          />
          Apartment-friendly
        </label>
        <label className="check-pill">
          <input
            type="checkbox"
            checked={familyOnly}
            onChange={(e) => setFamilyOnly(e.target.checked)}
          />
          Family-friendly
        </label>
      </section>

      <div className="results-bar">
        <span>
          Showing <strong>{filtered.length}</strong> of {breeds.length} breeds
        </span>
        <div className="results-actions">
          <Link to="/compare" className="text-link">
            Compare selected ({compareIds.length}/3) →
          </Link>
          <button type="button" className="link-btn" onClick={resetFilters}>
            Reset filters
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <h3>No breeds match that exact combination.</h3>
          <p>Try widening one of the filters or clearing your search.</p>
          <button type="button" className="button button-dark" onClick={resetFilters}>
            Show all 15 breeds
          </button>
        </div>
      ) : (
        <div className="breed-grid">
          {filtered.map((breed) => {
            const isSaved = savedBreeds.includes(breed.id)
            const inCompare = compareIds.includes(breed.id)
            return (
              <article key={breed.id} className="breed-card">
                <Link to={`/breeds/${breed.id}`} className="breed-card-media">
                  <CatImage
                    src={breed.image}
                    fallbackSrc={breed.fallbackImage}
                    alt={breed.name}
                  />
                </Link>
                <div className="breed-card-body">
                  <div className="card-meta-row">
                    <span className="eyebrow">{breed.origin}</span>
                    <button
                      type="button"
                      className={isSaved ? 'heart-btn saved' : 'heart-btn'}
                      onClick={() => toggleSavedBreed(breed.id)}
                      aria-label={isSaved ? `Unsave ${breed.name}` : `Save ${breed.name}`}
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
                    <span className="pill">{breed.grooming} grooming</span>
                  </div>
                  <div className="card-footer-actions">
                    <Link to={`/breeds/${breed.id}`} className="text-link">
                      Full profile
                    </Link>
                    <button
                      type="button"
                      className={inCompare ? 'mini-btn active' : 'mini-btn'}
                      onClick={() => toggleCompare(breed.id)}
                    >
                      {inCompare ? '✓ In compare' : '+ Compare'}
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {compareBreeds.length > 0 && (
        <aside className="compare-tray" aria-label="Selected breeds to compare">
          <div className="compare-tray-items">
            <span className="eyebrow">COMPARE ({compareBreeds.length}/3)</span>
            {compareBreeds.map((b) => (
              <span key={b.id} className="tray-chip">
                <CatImage src={b.image} fallbackSrc={b.fallbackImage} alt={b.name} />
                <span>{b.name}</span>
                <button
                  type="button"
                  onClick={() => toggleCompare(b.id)}
                  aria-label={`Remove ${b.name} from compare`}
                >
                  ×
                </button>
              </span>
            ))}
          </div>
          <div className="compare-tray-actions">
            <button type="button" className="link-btn" onClick={clearCompare}>
              Clear
            </button>
            <Link to="/compare" className="button button-dark">
              Compare now →
            </Link>
          </div>
        </aside>
      )}
    </div>
  )
}
