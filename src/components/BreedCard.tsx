import { Link } from 'react-router-dom'
import type { Breed } from '../data/breeds'

export default function BreedCard({ breed, saved, onToggle }: { breed: Breed; saved: boolean; onToggle: (id: string) => void }) {
  return (
    <article className="breed-card">
      <Link to={`/breeds/${breed.id}`} className="breed-photo-link">
        <img className="breed-photo" src={breed.image} alt={`${breed.name} cat`} loading="lazy" />
        <span className="photo-label">{breed.size}</span>
      </Link>
      <button className={saved ? 'save-button saved' : 'save-button'} onClick={() => onToggle(breed.id)} aria-label={saved ? `Remove ${breed.name} from favourites` : `Save ${breed.name}`} aria-pressed={saved}>{saved ? '♥' : '♡'}</button>
      <div className="breed-card-body">
        <div className="card-kicker">{breed.origin}</div>
        <h3><Link to={`/breeds/${breed.id}`}>{breed.name}</Link></h3>
        <p>{breed.description}</p>
        <div className="tag-row">{breed.temperament.slice(0, 2).map(tag => <span className="tag" key={tag}>{tag}</span>)}</div>
        <Link className="learn-link" to={`/breeds/${breed.id}`}>Meet this breed <span>↗</span></Link>
      </div>
    </article>
  )
}
