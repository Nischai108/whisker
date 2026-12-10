import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import CatImage from '../components/CatImage'
import { journalArticles } from '../data/editorial'
import { useWhisker } from '../context/WhiskerContext'

export default function Journal() {
  const { hash } = useLocation()
  const { savedArticles, toggleSavedArticle } = useWhisker()
  const [activeId, setActiveId] = useState<string>(journalArticles[0].id)
  const [readProgress, setReadProgress] = useState(0)

  useEffect(() => {
    const cleanHash = hash.replace('#', '')
    if (cleanHash && journalArticles.some((a) => a.id === cleanHash)) {
      setActiveId(cleanHash)
    }
  }, [hash])

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement
      const total = doc.scrollHeight - doc.clientHeight
      setReadProgress(total > 0 ? Math.min(100, Math.round((window.scrollY / total) * 100)) : 0)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [activeId])

  const currentIdx = Math.max(0, journalArticles.findIndex((a) => a.id === activeId))
  const current = journalArticles[currentIdx] ?? journalArticles[0]
  const nextArticle = journalArticles[(currentIdx + 1) % journalArticles.length]
  const isSaved = savedArticles.includes(current.id)

  return (
    <>
      <div className="reading-progress-bar" aria-hidden="true">
        <div style={{ width: `${readProgress}%` }} />
      </div>

      <div className="container page-wrap">
        <div className="page-hero">
          <span className="eyebrow">THE CAT JOURNAL</span>
          <h1>
            Essays, behaviour & <em>feline life</em>
          </h1>
          <p className="lead">
            Slow-read articles on understanding your cat, enriching indoor spaces, and responsible
            companionship.
          </p>
        </div>

        <div className="journal-layout">
          <aside className="journal-sidebar">
            <span className="eyebrow">ARTICLES ({journalArticles.length})</span>
            {journalArticles.map((art) => {
              const saved = savedArticles.includes(art.id)
              return (
                <button
                  key={art.id}
                  type="button"
                  className={art.id === current.id ? 'journal-nav-item active' : 'journal-nav-item'}
                  onClick={() => {
                    setActiveId(art.id)
                    window.scrollTo({ top: 0, behavior: 'smooth' })
                  }}
                >
                  <small>
                    {art.collection} {saved ? '· ♥' : ''}
                  </small>
                  <strong>{art.title}</strong>
                  <span>{art.readTime}</span>
                </button>
              )
            })}
          </aside>

          <article id={current.id} className="journal-reader">
            <CatImage
              src={current.image}
              fallbackSrc={current.fallbackImage}
              alt={current.title}
              className="reader-hero-img"
              loading="eager"
            />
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
                {current.toc.map((heading, i) => (
                  <li key={heading}>
                    <a href={`#sec-${current.id}-${i}`}>{heading}</a>
                  </li>
                ))}
              </ul>
            </div>

            {current.sections.map((sec, i) => (
              <section key={sec.heading} id={`sec-${current.id}-${i}`} className="reader-section">
                <h3>{sec.heading}</h3>
                <p>{sec.body}</p>
              </section>
            ))}

            <div className="next-story-bar">
              <div>
                <span className="eyebrow">UP NEXT</span>
                <strong>{nextArticle.title}</strong>
              </div>
              <button
                type="button"
                className="button button-dark"
                onClick={() => {
                  setActiveId(nextArticle.id)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                Read next →
              </button>
            </div>
          </article>
        </div>
      </div>
    </>
  )
}
