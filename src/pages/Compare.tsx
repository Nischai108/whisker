import { Link } from 'react-router-dom'
import { breeds } from '../data/breeds'
import { useWhisker } from '../context/WhiskerContext'

export default function Compare() {
  const { compareIds, toggleCompare, clearCompare } = useWhisker()
  const selected = compareIds
    .map((id) => breeds.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b))

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <span className="eyebrow">SIDE-BY-SIDE TOOL</span>
        <h1>Compare <em>cat breeds</em></h1>
        <p className="lead">
          Select two or three breeds below to weigh coat care, activity levels, size, and home
          suitability at a glance.
        </p>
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

      {selected.length < 2 ? (
        <div className="empty-state">
          <h3>Pick at least two breeds to compare.</h3>
          <p>Tap any two or three breeds above to build your comparison table.</p>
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
                      <img src={b.image} alt={b.name} />
                      <span>{b.name}</span>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr><th>Origin</th>{selected.map((b) => <td key={b.id}>{b.origin}</td>)}</tr>
              <tr><th>Size & Weight</th>{selected.map((b) => <td key={b.id}>{b.size} ({b.weightRange})</td>)}</tr>
              <tr><th>Coat Type</th>{selected.map((b) => <td key={b.id}>{b.coat}</td>)}</tr>
              <tr><th>Grooming</th>{selected.map((b) => <td key={b.id}>{b.grooming}</td>)}</tr>
              <tr><th>Activity Level</th>{selected.map((b) => <td key={b.id}>{b.activity}</td>)}</tr>
              <tr><th>Lifespan</th>{selected.map((b) => <td key={b.id}>{b.lifespan}</td>)}</tr>
              <tr><th>Apartment Suitability</th>{selected.map((b) => <td key={b.id}>{b.apartmentFriendly ? 'Well-suited' : 'Prefers extra space'}</td>)}</tr>
              <tr><th>Family Friendly</th>{selected.map((b) => <td key={b.id}>{b.familyFriendly ? 'Yes' : 'Best in quiet homes'}</td>)}</tr>
              <tr><th>Temperament</th>{selected.map((b) => <td key={b.id}>{b.temperament.join(', ')}</td>)}</tr>
              <tr><th>Key Fact</th>{selected.map((b) => <td key={b.id}>{b.fact}</td>)}</tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
