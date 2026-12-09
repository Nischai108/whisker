import { useState } from 'react'
import { Link } from 'react-router-dom'
import { breeds } from '../data/breeds'
import type { Breed } from '../data/breeds'

type Answers = {
  energy: 'Low' | 'Moderate' | 'High'
  coat: 'Short' | 'Long' | 'Any'
  grooming: 'Low' | 'Moderate' | 'High'
  home: 'Apartment' | 'House'
  company: 'Busy' | 'HomeOften'
  family: 'Family' | 'Quiet'
}

const defaultAnswers: Answers = {
  energy: 'Moderate',
  coat: 'Any',
  grooming: 'Low',
  home: 'Apartment',
  company: 'HomeOften',
  family: 'Family',
}

function scoreBreed(b: Breed, a: Answers): { breed: Breed; score: number; reasons: string[] } {
  let score = 0
  const reasons: string[] = []

  if (b.activity === a.energy) {
    score += 3
    reasons.push(`matches your preferred ${a.energy.toLowerCase()} activity rhythm`)
  } else if (b.activity === 'Moderate') {
    score += 1
  }

  if (a.coat === 'Any') {
    score += 1
  } else if (a.coat === 'Short' && (b.coat === 'Short' || b.coat === 'Hairless')) {
    score += 2
    reasons.push(`has a ${b.coat.toLowerCase()} coat`)
  } else if (a.coat === 'Long' && (b.coat === 'Long' || b.coat === 'Medium')) {
    score += 2
    reasons.push(`has a lush ${b.coat.toLowerCase()} coat`)
  }

  if (a.grooming === 'High' || b.grooming === a.grooming || (a.grooming === 'Moderate' && b.grooming === 'Low')) {
    score += 2
    reasons.push(`fits your ${a.grooming.toLowerCase()} grooming comfort`)
  }

  if (a.home === 'Apartment' && b.apartmentFriendly) {
    score += 2
    reasons.push('adapts comfortably to apartment living')
  } else if (a.home === 'House') {
    score += 1
  }

  if (a.company === 'Busy' && (b.temperament.includes('Independent') || b.activity === 'Low')) {
    score += 2
    reasons.push('handles quiet solo hours more comfortably')
  } else if (a.company === 'HomeOften' && (b.temperament.includes('Social') || b.temperament.includes('Affectionate'))) {
    score += 2
    reasons.push('loves regular human company')
  }

  if (a.family === 'Family' && b.familyFriendly) {
    score += 1
    reasons.push('is widely regarded as family-friendly')
  }

  return { breed: b, score, reasons }
}

export default function BreedFinder() {
  const [answers, setAnswers] = useState<Answers>(defaultAnswers)
  const [showResults, setShowResults] = useState(false)

  const ranked = breeds
    .map((b) => scoreBreed(b, answers))
    .sort((x, y) => y.score - x.score)

  const topMatches = ranked.slice(0, 3)

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <span className="eyebrow">BREED MATCHER</span>
        <h1>Find your <em>feline match</em></h1>
        <p className="lead">
          Tell us about your home and daily rhythm. Every individual cat has its own personality,
          so treat these suggestions as a helpful starting point rather than a guarantee.
        </p>
      </div>

      <div className="finder-grid">
        <div className="editorial-card">
          <span className="eyebrow">1. ENERGY LEVEL</span>
          <h3>Do you prefer an active or relaxed cat?</h3>
          <div className="option-row">
            {(['Low', 'Moderate', 'High'] as const).map((v) => (
              <button
                key={v}
                type="button"
                className={answers.energy === v ? 'picker-chip active' : 'picker-chip'}
                onClick={() => setAnswers({ ...answers, energy: v })}
              >
                {v === 'Low' ? 'Relaxed & calm' : v === 'Moderate' ? 'Balanced play & naps' : 'Active & playful'}
              </button>
            ))}
          </div>
        </div>

        <div className="editorial-card">
          <span className="eyebrow">2. DAILY TIME</span>
          <h3>How much time are you usually at home?</h3>
          <div className="option-row">
            <button
              type="button"
              className={answers.company === 'HomeOften' ? 'picker-chip active' : 'picker-chip'}
              onClick={() => setAnswers({ ...answers, company: 'HomeOften' })}
            >
              Home often / work from home
            </button>
            <button
              type="button"
              className={answers.company === 'Busy' ? 'picker-chip active' : 'picker-chip'}
              onClick={() => setAnswers({ ...answers, company: 'Busy' })}
            >
              Out for regular work hours
            </button>
          </div>
        </div>

        <div className="editorial-card">
          <span className="eyebrow">3. COAT PREFERENCE</span>
          <h3>Do you prefer short or long fur?</h3>
          <div className="option-row">
            {(['Short', 'Long', 'Any'] as const).map((v) => (
              <button
                key={v}
                type="button"
                className={answers.coat === v ? 'picker-chip active' : 'picker-chip'}
                onClick={() => setAnswers({ ...answers, coat: v })}
              >
                {v === 'Any' ? 'No preference' : `${v} coat`}
              </button>
            ))}
          </div>
        </div>

        <div className="editorial-card">
          <span className="eyebrow">4. LIVING SPACE</span>
          <h3>Do you live in an apartment or a house?</h3>
          <div className="option-row">
            {(['Apartment', 'House'] as const).map((v) => (
              <button
                key={v}
                type="button"
                className={answers.home === v ? 'picker-chip active' : 'picker-chip'}
                onClick={() => setAnswers({ ...answers, home: v })}
              >
                {v}
              </button>
            ))}
          </div>
        </div>

        <div className="editorial-card">
          <span className="eyebrow">5. GROOMING ROUTINE</span>
          <h3>How comfortable are you with regular brushing?</h3>
          <div className="option-row">
            {(['Low', 'Moderate', 'High'] as const).map((v) => (
              <button
                key={v}
                type="button"
                className={answers.grooming === v ? 'picker-chip active' : 'picker-chip'}
                onClick={() => setAnswers({ ...answers, grooming: v })}
              >
                {v === 'Low' ? 'Minimal weekly care' : v === 'Moderate' ? 'A few times a week' : 'Happy with daily grooming'}
              </button>
            ))}
          </div>
        </div>

        <div className="editorial-card">
          <span className="eyebrow">6. HOUSEHOLD</span>
          <h3>Who else shares your home?</h3>
          <div className="option-row">
            <button
              type="button"
              className={answers.family === 'Family' ? 'picker-chip active' : 'picker-chip'}
              onClick={() => setAnswers({ ...answers, family: 'Family' })}
            >
              Children or other pets
            </button>
            <button
              type="button"
              className={answers.family === 'Quiet' ? 'picker-chip active' : 'picker-chip'}
              onClick={() => setAnswers({ ...answers, family: 'Quiet' })}
            >
              Quiet adult household
            </button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: 28 }}>
        <button type="button" className="button button-dark" onClick={() => setShowResults(true)}>
          Reveal my breed matches →
        </button>
      </div>

      {showResults && (
        <section className="section-block">
          <span className="eyebrow">YOUR TOP MATCHES</span>
          <h2>Recommended breeds for your lifestyle</h2>
          <div className="breed-grid">
            {topMatches.map(({ breed, reasons }, idx) => (
              <article key={breed.id} className="breed-card">
                <Link to={`/breeds/${breed.id}`} className="breed-card-media">
                  <img src={breed.image} alt={breed.name} />
                </Link>
                <div className="breed-card-body">
                  <span className="eyebrow">MATCH #{idx + 1}</span>
                  <h3><Link to={`/breeds/${breed.id}`}>{breed.name}</Link></h3>
                  <p>
                    <strong>Why it fits:</strong>{' '}
                    {reasons.length > 0 ? reasons.slice(0, 3).join('; ') : breed.tagline}.
                  </p>
                  <Link to={`/breeds/${breed.id}`} className="text-link">
                    Explore {breed.name} profile →
                  </Link>
                </div>
              </article>
            ))}
          </div>
          <p className="muted-small" style={{ marginTop: 18 }}>
            Note: Breed tendencies describe averages—individual cats (and wonderful mixed-breed shelter cats) vary widely in personality.
          </p>
        </section>
      )}
    </div>
  )
}
