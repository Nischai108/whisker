
import { Link } from 'react-router-dom'

function About() {
  return (
    <section className="section about-page">
      <div className="about-content">
        <span className="eyebrow">A LITTLE ABOUT US</span>

        <h1>
          A world made
          <br />
          for <em>cat people.</em>
        </h1>

        <p>
          Whisker is a little corner of the internet created for
          everyone who believes life is better with cats.
        </p>

        <p>
          Whether you're discovering your first cat breed,
          learning how to care for your furry companion, or
          simply looking for a little feline fun, we're here
          to make every moment special.
        </p>

        <p>
          Our goal is simple: bring cat lovers together through
          helpful guides, delightful discoveries and a shared
          love for our four-legged friends.
        </p>

        <div className="about-highlight">
          <span>🐾</span>
          <h3>Stay curious. Stay pawsitive.</h3>
          <p>Because every cat deserves a little extra love.</p>
        </div>

        <Link to="/breeds" className="primary-button">
          Explore Whisker <span>↗</span>
        </Link>
      </div>

      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=1000"
          alt="A lovely cat looking at the camera"
        />
      </div>
    </section>
  )
}

export default About
