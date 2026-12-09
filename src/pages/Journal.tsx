import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { journalArticles } from '../data/editorial'
import { useWhisker } from '../context/WhiskerContext'

export default function Journal() {
  const { hash } = useLocation()
  const { savedArticles, toggleSavedArticle } = useWhisker()
  const [activeId, setActiveId] = useState<string>(journalArticles[0].id)

  useEffect(() => {
    const cleanHash = hash.replace('#', '')
    if (cleanHash && journalArticles.some((a) => a.id === cleanHash)) {
      setActiveId(cleanHash)
    }
  }, [hash])

  const current = journalArticles.find((a) => a.id === activeId) ?? journalArticles[0]
  const isSaved = savedArticles.includes(current.id)

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <span className="eyebrow">THE CAT JOURNAL</span>
        <h1>Essays, behaviour & <em>feline life</em></h1>
        <p className="lead">
          Slow-read articles on understanding your cat, enriching indoor spaces, and responsible
          companionship.
        </p>
      </div>

      <div className="journal-layout">
        <aside className="journal-sidebar">
          <span className="eyebrow">ARTICLES</span>
          {journalArticles.map((art) => (
            <button
              key={art.id}
              type="button"
              className={art.id === current.id ? 'journal-nav-item active' : 'journal-nav-item'}
              onClick={() => setActiveId(art.id)}
            >
              <small>{art.collection}</small>
              <strong>{art.title}</strong>
              <span>{art.readTime}</span>
            </button>
          ))}
        </aside>

        <article id={current.id} className="journal-reader">
          <img src={current.image} alt={current.title} className="reader-hero-img" />
          <div className="card-meta-row">
            <span className="eyebrow">{current.collection}</span>
            <button
              type="button"
              className={isSaved ? 'button button-saved' : 'button button-light'}
              onClick={() => toggleSavedArticle(current.id)}
            >
              {isSaved ? '♥ Saved Article' : '♡ Save Article'}
            </button>
          </div>
          <h2>{current.title}</h2>
          <p className="lead">{current.subtitle}</p>
          <p className="muted-small">
            By <strong>{current.author}</strong> · {current.date} · {current.readTime}
          </p>

          <div className="toc-box">
            <span className="eyebrow">IN THIS STORY</span>
            <ul>
              {current.toc.map((heading) => <li key={heading}>{heading}</li>)}
            </ul>
          </div>

          {current.sections.map((sec) => (
            <section key={sec.heading} className="reader-section">
              <h3>{sec.heading}</h3>
              <p>{sec.body}</p>
            </section>
          ))}
        </article>
      </div>
    </div>
  )
}
