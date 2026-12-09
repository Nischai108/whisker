
import { Link } from 'react-router-dom'
import { breeds } from '../data/breeds'

type FavouritesProps = {
  savedBreeds: string[]
  onToggleSaved: (id: string) => void
}

function Favourites({ savedBreeds, onToggleSaved }: FavouritesProps) {
  const favouriteBreeds = breeds.filter((breed) =>
    savedBreeds.includes(breed.id),
  )

  return (
    <section className="section breeds-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">YOUR LITTLE COLLECTION</span>
          <h2>
            Favourite <em>friends.</em>
          </h2>
        </div>

        <p>
          All the lovely cat breeds you've saved in one place.
        </p>
      </div>

      {favouriteBreeds.length === 0 ? (
        <div className="empty-favourites">
          <span>🐈</span>
          <h3>No favourites just yet!</h3>
          <p>Explore the breeds and save the cats you love.</p>

          <Link to="/breeds" className="primary-button">
            Explore cat breeds ↗
          </Link>
        </div>
      ) : (
        <div className="breed-grid">
          {favouriteBreeds.map((breed) => (
            <article className="breed-card" key={breed.id}>
              <div className="breed-image">
                <img src={breed.image} alt={breed.name} />

                <button
                  className="save-button saved"
                  onClick={() => onToggleSaved(breed.id)}
                  aria-label={`Remove ${breed.name} from favourites`}
                >
                  ♥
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
                  View details →
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Favourites
