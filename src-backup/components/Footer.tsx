
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="logo footer-logo">
            whisker<span>.</span>
          </Link>

          <p>A little corner of the internet for cat people.</p>
        </div>

        <div className="footer-links">
          <Link to="/">Home</Link>
          <Link to="/breeds">Cat breeds</Link>
          <Link to="/games">Games</Link>
          <Link to="/care">Care guide</Link>
          <Link to="/about">About</Link>
          <Link to="/favourites">Favourites</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <span>
          © 2026 Whisker. Made with love and a little cat hair.
        </span>

        <span>Stay curious. Stay pawsitive. 🐾</span>
      </div>
    </footer>
  )
}

export default Footer
