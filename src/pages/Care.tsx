import { useEffect, useState } from 'react'
import CatImage from '../components/CatImage'
import { careGuides } from '../data/editorial'

const categories = [
  'All',
  'Nutrition',
  'Grooming',
  'Health',
  'Behaviour',
  'Training',
  'Kitten care',
  'Senior cats',
  'Home safety',
  'Exercise',
] as const

export default function Care() {
  const [selected, setSelected] = useState<(typeof categories)[number]>('All')
  const [search, setSearch] = useState('')
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem('whisker-care-checks') || '{}') as Record<
        string,
        boolean
      >
    } catch {
      return {}
    }
  })

  useEffect(() => {
    localStorage.setItem('whisker-care-checks', JSON.stringify(checkedSteps))
  }, [checkedSteps])

  const toggleStep = (key: string) =>
    setCheckedSteps((curr) => ({ ...curr, [key]: !curr[key] }))

  const visible = careGuides.filter((g) => {
    const matchCat = selected === 'All' || g.category === selected
    const matchSearch =
      !search.trim() ||
      `${g.title} ${g.category} ${g.summary} ${g.steps.join(' ')}`
        .toLowerCase()
        .includes(search.trim().toLowerCase())
    return matchCat && matchSearch
  })

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <span className="eyebrow">CAT CARE CENTRE · 9 CATEGORIES</span>
        <h1>
          Practical, trustworthy <em>cat care</em>
        </h1>
        <p className="lead">
          Interactive step-by-step checklists, quick tips, and safety warnings written to support
          confident, compassionate care at every life stage.
        </p>
      </div>

      <div className="disclaimer-strip">
        <strong>Veterinary Notice:</strong> Whisker articles provide general educational guidance
        and never replace a veterinary examination or diagnosis. If your cat seems unwell, contact
        a licensed veterinarian promptly.
      </div>

      <div className="care-controls">
        <input
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search care topics (e.g. hydration, lilies, senior joints)..."
          aria-label="Search care guides"
        />
      </div>

      <div className="compare-picker" style={{ marginTop: 14 }}>
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={selected === cat ? 'picker-chip active' : 'picker-chip'}
            onClick={() => setSelected(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <div className="empty-state">
          <h3>No care guides match “{search}”.</h3>
          <button
            type="button"
            className="button button-dark"
            onClick={() => {
              setSelected('All')
              setSearch('')
            }}
          >
            Show all guides
          </button>
        </div>
      ) : (
        <div className="care-stack">
          {visible.map((guide) => {
            const doneCount = guide.steps.filter((_, i) => checkedSteps[`${guide.id}-${i}`]).length
            return (
              <article key={guide.id} id={guide.id} className="care-article">
                <CatImage
                  src={guide.image}
                  fallbackSrc={guide.fallbackImage}
                  alt={guide.title}
                />
                <div className="care-article-body">
                  <div className="card-meta-row">
                    <span className="eyebrow">{guide.category}</span>
                    <span className="muted-small">
                      Last reviewed: {guide.reviewedDate} · Checklist {doneCount}/{guide.steps.length}
                    </span>
                  </div>
                  <h2>{guide.title}</h2>
                  <p className="lead">{guide.summary}</p>

                  <h4>Interactive step-by-step checklist</h4>
                  <ul className="care-checklist">
                    {guide.steps.map((s, idx) => {
                      const key = `${guide.id}-${idx}`
                      const done = Boolean(checkedSteps[key])
                      return (
                        <li key={key} className={done ? 'done' : undefined}>
                          <label>
                            <input
                              type="checkbox"
                              checked={done}
                              onChange={() => toggleStep(key)}
                            />
                            <span>{s}</span>
                          </label>
                        </li>
                      )
                    })}
                  </ul>

                  <div className="care-callouts">
                    <div className="tip-box">
                      <strong>Quick tips</strong>
                      <ul>
                        {guide.quickTips.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="warning-card">
                      <strong>Important warning</strong>
                      <p>{guide.warning}</p>
                    </div>
                  </div>

                  <p className="muted-small">
                    <strong>References:</strong> {guide.references.join(' · ')}
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </div>
  )
}
