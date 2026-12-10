import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import CatImage from '../components/CatImage'
import { breeds } from '../data/breeds'
import { journalArticles } from '../data/editorial'
import { useWhisker } from '../context/WhiskerContext'

export default function Favourites() {
  const {
    savedBreeds,
    toggleSavedBreed,
    savedArticles,
    toggleSavedArticle,
    recentlyViewed,
    compareIds,
    toggleCompare,
    user,
    loginUser,
    logoutUser,
    badges,
    arcadeScores,
  } = useWhisker()

  const [name, setName] = useState('')
  const [handle, setHandle] = useState('')
  const [catName, setCatName] = useState('')
  const [bio, setBio] = useState('')

  const favBreedItems = breeds.filter((b) => savedBreeds.includes(b.id))
  const favArticleItems = journalArticles.filter((a) => savedArticles.includes(a.id))
  const recentItems = recentlyViewed
    .map((id) => breeds.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b))

  const handleLogin = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    loginUser({
      name: name.trim(),
      handle: handle.trim()
        ? handle.startsWith('@')
          ? handle.trim()
          : `@${handle.trim()}`
        : `@${name.trim().toLowerCase().replace(/\s+/g, '_')}`,
      catName: catName.trim() || 'Future Cat',
      bio: bio.trim() || 'Reader of Whisker Magazine.',
    })
  }

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <span className="eyebrow">PERSONAL SPACE</span>
        <h1>
          Your profile & <em>saved collection</em>
        </h1>
        <p className="lead">
          Your saved breeds, journal stories, arcade badges, and visitor profile—stored neatly in
          your browser.
        </p>
      </div>

      <section className="editorial-card" style={{ marginBottom: 32 }}>
        {user ? (
          <div className="card-meta-row">
            <div>
              <span className="eyebrow">
                VISITOR PROFILE · JOINED {user.joinedAt.toUpperCase()}
              </span>
              <h2>
                {user.name} <span className="muted-small">{user.handle}</span>
              </h2>
              <p>{user.bio}</p>
              <p className="muted-small">
                Cat companion: <strong>{user.catName}</strong> · Badges:{' '}
                <strong>{badges.length}/4</strong> · Paw Pop Best:{' '}
                <strong>{arcadeScores.pawPopBest}</strong>
              </p>
            </div>
            <button type="button" className="button button-light" onClick={logoutUser}>
              Sign out
            </button>
          </div>
        ) : (
          <form onSubmit={handleLogin} className="composer-form">
            <span className="eyebrow">CREATE A VISITOR PROFILE</span>
            <h3>Personalise your Whisker profile</h3>
            <div className="composer-grid">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name *"
                required
              />
              <input
                type="text"
                value={handle}
                onChange={(e) => setHandle(e.target.value)}
                placeholder="@handle (optional)"
              />
              <input
                type="text"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="Your cat’s name (optional)"
              />
              <input
                type="text"
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Short bio (optional)"
              />
            </div>
            <button type="submit" className="button button-dark">
              Save profile
            </button>
          </form>
        )}
      </section>

      {badges.length > 0 && (
        <section className="editorial-card" style={{ marginBottom: 32 }}>
          <span className="eyebrow">ARCADE ACHIEVEMENTS</span>
          <div className="pill-row" style={{ marginTop: 12 }}>
            {badges.map((b) => (
              <span key={b} className="pill pill-earned">
                ★ {b}
              </span>
            ))}
          </div>
        </section>
      )}

      <section className="section-block">
        <span className="eyebrow">SAVED BREEDS ({favBreedItems.length})</span>
        {favBreedItems.length === 0 ? (
          <div className="empty-state">
            <h3>No saved breeds yet.</h3>
            <p>Tap the heart icon on any breed card to keep a shortlist here.</p>
            <Link to="/breeds" className="button button-dark">
              Browse 15 Breeds
            </Link>
          </div>
        ) : (
          <div className="breed-grid">
            {favBreedItems.map((b) => {
              const inCompare = compareIds.includes(b.id)
              return (
                <article key={b.id} className="breed-card">
                  <Link to={`/breeds/${b.id}`} className="breed-card-media">
                    <CatImage src={b.image} fallbackSrc={b.fallbackImage} alt={b.name} />
                  </Link>
                  <div className="breed-card-body">
                    <h3>
                      <Link to={`/breeds/${b.id}`}>{b.name}</Link>
                    </h3>
                    <p>{b.tagline}.</p>
                    <div className="card-footer-actions">
                      <button
                        type="button"
                        className="link-btn"
                        onClick={() => toggleSavedBreed(b.id)}
                      >
                        Remove
                      </button>
                      <button
                        type="button"
                        className={inCompare ? 'mini-btn active' : 'mini-btn'}
                        onClick={() => toggleCompare(b.id)}
                      >
                        {inCompare ? '✓ Compare' : '+ Compare'}
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </section>

      {favArticleItems.length > 0 && (
        <section className="section-block">
          <span className="eyebrow">SAVED JOURNAL ARTICLES ({favArticleItems.length})</span>
          <div className="card-grid-4">
            {favArticleItems.map((a) => (
              <div key={a.id} className="editorial-card">
                <span className="eyebrow">{a.collection}</span>
                <h3>{a.title}</h3>
                <div className="card-footer-actions">
                  <Link to={`/journal#${a.id}`} className="text-link">
                    Read
                  </Link>
                  <button
                    type="button"
                    className="link-btn"
                    onClick={() => toggleSavedArticle(a.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {recentItems.length > 0 && (
        <section className="section-block">
          <span className="eyebrow">RECENTLY VIEWED BREEDS</span>
          <div className="compare-picker">
            {recentItems.map((b) => (
              <Link key={b.id} to={`/breeds/${b.id}`} className="picker-chip">
                {b.name} →
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
