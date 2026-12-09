
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { breeds } from '../data/breeds'

type BreedsProps = {
  savedBreeds: string[]
  onToggleSaved: (id: string) => void
}

function Breeds({ savedBreeds, onToggleSaved }: BreedsProps) {
  const [activeFilter, setActiveFilter] = useState('All cats')
  const [search, setSearch] = useState('')

  const filters = ['All cats', 'Fluffy', 'Calm', 'Social']

  const filteredBreeds = breeds.filter((breed) => {
    const matchesFilter =
      activeFilter === 'All cats' || breed.type === activeFilter

    const matchesSearch =
      breed.name.toLowerCase().includes(search.toLowerCase()) ||
      breed.country.toLowerCase().includes(search.toLowerCase())

    return matchesFilter && matchesSearch
  })

  return (
    <section className="section breeds-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">FIND YOUR FELINE FRIEND</span>
          <h2>
            Explore the <em>breeds.</em>
          </h2>
        </div>

        <p>
          Discover different cat breeds, their personalities,
          and the little things that make them special.
        </p>
      </div>

      <div className="breed-toolbar">
        <input
          className="breed-search"
          type="search"
          placeholder="Search cat breeds..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <span className="saved-count">
          ♡ {savedBreeds.length} saved
        </span>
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
        {filteredBreeds.map((breed) => {
          const isSaved = savedBreeds.includes(breed.id)

          return (
            <article className="breed-card" key={breed.id}>
              <div className="breed-image">
                <img
                  src={breed.image}
                  alt={breed.name}
                  loading="lazy"
                />

                <span className="breed-tag">{breed.type}</span>

                <button
                  className={`favourite-button ${isSaved ? 'saved' : ''}`}
                  onClick={() => onToggleSaved(breed.id)}
                  aria-label={
                    isSaved
                      ? `Remove ${breed.name} from favourites`
                      : `Add ${breed.name} to favourites`
                  }
                  aria-pressed={isSaved}
                >
                  {isSaved ? '♥' : '♡'}
                </button>
              </div>

              <div className="breed-info">
                <span className="breed-country">{breed.country}</span>
                <h3>{breed.name}</h3>
                <p>{breed.description}</p>

                <Link
                  to={`/breeds/${breed.id}`}
                  className="card-link"
                >
                  View details <span>→</span>
                </Link>
              </div>
            </article>
          )
        })}
      </div>

      {filteredBreeds.length === 0 && (
        <p className="empty-message">
          No breeds found. Try another search!
        </p>
      )}
    </section>
  )
}

export default Breeds
