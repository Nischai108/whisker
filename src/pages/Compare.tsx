import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import CatImage from '../components/CatImage'
import { breeds } from '../data/breeds'
import type { Breed } from '../data/breeds'
import { useWhisker } from '../context/WhiskerContext'

const PRESETS = [
  { label: 'Gentle Giants', ids: ['maine-coon', 'ragdoll', 'norwegian-forest'] },
  { label: 'Low-Shedding Trio', ids: ['sphynx', 'devon-rex', 'russian-blue'] },
  { label: 'Playful Athletes', ids: ['bengal', 'abyssinian', 'siamese'] },
  { label: 'Calm Apartment Cats', ids: ['british-shorthair', 'persian', 'scottish-fold'] },
]

function MiniDots({ value }: { value: number }) {
  return (
    <span className="mini-dots" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= value ? 'trait-dot filled' : 'trait-dot'} />
      ))}
      <small>{value}/5</small>
    </span>
  )
}

export default function Compare() {
  const { compareIds, toggleCompare, setComparePreset, clearCompare } = useWhisker()
  const [highlightDiffs, setHighlightDiffs] = useState(false)

  const selected = compareIds
    .map((id) => breeds.find((b) => b.id === id))
    .filter((b): b is Breed => Boolean(b))

  const rows: { label: string; key: string; render: (b: Breed) => ReactNode; raw: (b: Breed) => string }[] = [
    { label: 'Origin', key: 'origin', render: (b) => b.origin, raw: (b) => b.origin },
    { label: 'Size & Weight', key: 'size', render: (b) => `${b.size} (${b.weightRange})`, raw: (b) => b.size },
    { label: 'Coat Type', key: 'coat', render: (b) => b.coat, raw: (b) => b.coat },
    { label: 'Grooming', key: 'grooming', render: (b) => b.grooming, raw: (b) => b.grooming },
    { label: 'Activity Level', key: 'activity', render: (b) => b.activity, raw: (b) => b.activity },
    { label: 'Affection', key: 'affection', render: (b) => <MiniDots value={b.traits.affection} />, raw: (b) => String(b.traits.affection) },
    { label: 'Playfulness', key: 'playfulness', render: (b) => <MiniDots value={b.traits.playfulness} />, raw: (b) => String(b.traits.playfulness) },
    { label: 'Vocality', key: 'vocality', render: (b) => <MiniDots value={b.traits.vocality} />, raw: (b) => String(b.traits.vocality) },
    { label: 'Shedding', key: 'shedding', render: (b) => <MiniDots value={b.traits.shedding} />, raw: (b) => String(b.traits.shedding) },
    { label: 'Kid-Friendly', key: 'kid', render: (b) => <MiniDots value={b.traits.kidFriendly} />, raw: (b) => String(b.traits.kidFriendly) },
    { label: 'Lifespan', key: 'lifespan', render: (b) => b.lifespan, raw: (b) => b.lifespan },
    {
      label: 'Apartment Suitability',
      key: 'apt',
      render: (b) => (b.apartmentFriendly ? 'Well-suited' : 'Prefers extra space'),
      raw: (b) => String(b.apartmentFriendly),
    },
    {
      label: 'Family Friendly',
      key: 'family',
      render: (b) => (b.familyFriendly ? 'Yes' : 'Best in quiet homes'),
      raw: (b) => String(b.familyFriendly),
    },
    { label: 'Temperament', key: 'temp', render: (b) => b.temperament.join(', '), raw: (b) => b.temperament.join(',') },
    { label: 'Key Fact', key: 'fact', render: (b) => b.fact, raw: (b) => b.fact },
  ]

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <span className="eyebrow">SIDE-BY-SIDE TOOL</span>
        <h1>
          Compare <em>cat breeds</em>
        </h1>
        <p className="lead">
          Select two or three breeds below—or try one of our curated editorial pairings—to weigh
          coat care, activity, shedding, and home suitability at a glance.
        </p>
      </div>

      <div className="preset-bar">
        <span className="eyebrow">CURATED PAIRINGS</span>
        <div className="preset-chips">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              className="mini-btn"
              onClick={() => setComparePreset(p.ids)}
            >
              ✦ {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="compare-picker">
        {breeds.map((b) => {
          const active = compareIds.includes(b.id)
          return (
            <button
              key={b.id}
              type="button"
              className={active ? 'picker-chip active' : 'picker-chip'}
              onClick={() => toggleCompare(b.id)}
            >
              {active ? '✓ ' : '+ '}
              {b.name}
            </button>
          )
        })}
        {compareIds.length > 0 && (
          <button type="button" className="link-btn" onClick={clearCompare}>
            Clear selection
          </button>
        )}
      </div>

      {selected.length >= 2 && (
        <div className="results-bar" style={{ marginTop: 18 }}>
          <span>
            Comparing <strong>{selected.length}</strong> breeds
          </span>
          <label className="check-pill">
            <input
              type="checkbox"
              checked={highlightDiffs}
              onChange={(e) => setHighlightDiffs(e.target.checked)}
            />
            Highlight differences
          </label>
        </div>
      )}

      {selected.length < 2 ? (
        <div className="empty-state">
          <h3>Pick at least two breeds to compare.</h3>
          <p>Tap any two or three breeds above—or choose a curated pairing—to build your table.</p>
        </div>
      ) : (
        <div className="table-scroll">
          <table className="compare-table">
            <thead>
              <tr>
                <th>Attribute</th>
                {selected.map((b) => (
                  <th key={b.id}>
                    <Link to={`/breeds/${b.id}`} className="compare-head-cell">
                      <CatImage src={b.image} fallbackSrc={b.fallbackImage} alt={b.name} />
                      <span>{b.name}</span>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => {
                const values = selected.map((b) => row.raw(b))
                const allSame = values.every((v) => v === values[0])
                return (
                  <tr
                    key={row.key}
                    className={highlightDiffs && !allSame ? 'diff-row' : undefined}
                  >
                    <th>{row.label}</th>
                    {selected.map((b) => (
                      <td key={b.id}>{row.render(b)}</td>
                    ))}
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
