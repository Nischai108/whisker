import { useState } from 'react'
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

  const visible = selected === 'All' ? careGuides : careGuides.filter((g) => g.category === selected)

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <span className="eyebrow">CAT CARE CENTRE · 9 CATEGORIES</span>
        <h1>Practical, trustworthy <em>cat care</em></h1>
        <p className="lead">
          Step-by-step routines, quick tips, and safety warnings written to support confident,
          compassionate care at every life stage.
        </p>
      </div>

      <div className="disclaimer-strip">
        <strong>Veterinary Notice:</strong> Whisker articles provide general educational guidance
        and never replace a veterinary examination or diagnosis. If your cat seems unwell, contact
        a licensed veterinarian promptly.
      </div>

      <div className="compare-picker" style={{ marginTop: 24 }}>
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

      <div className="care-stack">
        {visible.map((guide) => (
          <article key={guide.id} id={guide.id} className="care-article">
            <img src={guide.image} alt={guide.title} loading="lazy" />
            <div className="care-article-body">
              <div className="card-meta-row">
                <span className="eyebrow">{guide.category}</span>
                <span className="muted-small">Last reviewed: {guide.reviewedDate}</span>
              </div>
              <h2>{guide.title}</h2>
              <p className="lead">{guide.summary}</p>

              <h4>Step-by-step guide</h4>
              <ol className="care-steps">
                {guide.steps.map((s) => <li key={s}>{s}</li>)}
              </ol>

              <div className="care-callouts">
                <div className="tip-box">
                  <strong>Quick tips</strong>
                  <ul>
                    {guide.quickTips.map((t) => <li key={t}>{t}</li>)}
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
        ))}
      </div>
    </div>
  )
}
