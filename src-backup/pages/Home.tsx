
import { Link } from 'react-router-dom'
import { breeds } from '../data/breeds'

function Home() {
  return (
    <>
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
            <Link to="/breeds" className="primary-button">
              Explore cat breeds <span>↗</span>
            </Link>

            <Link to="/care" className="text-button">
              Learn to care <span>→</span>
            </Link>
          </div>

          <div className="hero-note">
            <span className="paw">🐾</span>
            Made for people who love cats
          </div>
        </div>

        <div className="hero-image">
          <img
            src={breeds[1].image}
            alt="A beautiful cat"
          />

          <div className="featured-label">
            <small>CAT OF THE WEEK</small>
            <h3>Meet Marmalade</h3>
          </div>

          <div className="hero-sticker">
            Purrfect
            <br />
            companions!
          </div>
        </div>
      </section>

      <section className="section breeds-section">
        <div className="section-heading">
          <div>
            <span className="eyebrow">FIND YOUR FELINE FRIEND</span>
            <h2>
              Meet the <em>breeds.</em>
            </h2>
          </div>

          <p>
            Every cat has a personality of its own.
            Find the one that speaks to your heart.
          </p>
        </div>

        <div className="breed-grid">
          {breeds.map((breed) => (
            <article className="breed-card" key={breed.id}>
              <div className="breed-image">
                <img src={breed.image} alt={breed.name} loading="lazy" />
                <span className="breed-tag">{breed.type}</span>
              </div>

              <div className="breed-info">
                <span className="breed-country">{breed.country}</span>
                <h3>{breed.name}</h3>
                <p>{breed.description}</p>

                <Link
                  to={`/breeds/${breed.id}`}
                  className="card-link"
                >
                  Discover breed <span>→</span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="hero-actions">
          <Link to="/breeds" className="primary-button">
            Explore all breeds <span>↗</span>
          </Link>
        </div>
      </section>
    </>
  )
}

export default Home
