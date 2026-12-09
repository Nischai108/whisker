
import { Link, useParams } from 'react-router-dom'
import { breeds } from '../data/breeds'

function BreedDetail() {
  const { id } = useParams()

  const breed = breeds.find((item) => item.id === id)

  if (!breed) {
    return (
      <section className="section">
        <h2>Oops! Breed not found.</h2>
        <Link to="/breeds" className="primary-button">
          Back to breeds
        </Link>
      </section>
    )
  }

  return (
    <section className="section breed-detail">
      <Link to="/breeds" className="text-button">
        ← Back to all breeds
      </Link>

      <div className="breed-detail-content">
        <div className="breed-detail-image">
          <img src={breed.image} alt={breed.name} />
        </div>

        <div className="breed-detail-info">
          <span className="eyebrow">{breed.country}</span>

          <h1>{breed.name}</h1>

          <p>{breed.description}</p>

          <div className="breed-facts">
            <div>
              <span>Size</span>
              <strong>{breed.size}</strong>
            </div>

            <div>
              <span>Grooming</span>
              <strong>{breed.grooming}</strong>
            </div>

            <div>
              <span>Activity</span>
              <strong>{breed.activity}</strong>
            </div>
          </div>

          <h3>Personality</h3>

          <div className="personality-tags">
            {breed.personality.map((trait) => (
              <span key={trait}>{trait}</span>
            ))}
          </div>

          <Link to="/breeds" className="primary-button">
            Explore more breeds ↗
          </Link>
        </div>
      </div>
    </section>
  )
}

export default BreedDetail
