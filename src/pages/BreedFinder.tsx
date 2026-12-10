import { useState } from 'react'
import { Link } from 'react-router-dom'
import CatImage from '../components/CatImage'
import { breeds } from '../data/breeds'
import type { Breed } from '../data/breeds'
import { useWhisker } from '../context/WhiskerContext'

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

type StepDef<K extends keyof Answers = keyof Answers> = {
  key: K
  eyebrow: string
  question: string
  options: { value: Answers[K]; title: string; desc: string }[]
}

const STEPS: StepDef[] = [
  {
    key: 'energy',
    eyebrow: 'STEP 1 OF 6 · DAILY RHYTHM',
    question: 'What energy level sounds most enjoyable at home?',
    options: [
      { value: 'Low', title: 'Calm & unhurried', desc: 'Sunbeam naps, gentle company, relaxed evenings.' },
      { value: 'Moderate', title: 'Balanced & sociable', desc: 'Daily play bursts paired with cosy lap time.' },
      { value: 'High', title: 'Playful & athletic', desc: 'Climbing, interactive wand games, curious explorer.' },
    ],
  },
  {
    key: 'coat',
    eyebrow: 'STEP 2 OF 6 · COAT STYLE',
    question: 'Do you have a coat length preference?',
    options: [
      { value: 'Short', title: 'Short or hairless', desc: 'Sleek coats or velvety minimal-shedding skin.' },
      { value: 'Long', title: 'Plush, medium or long', desc: 'Flowing ruffs, bushy tails, and silky fur.' },
      { value: 'Any', title: 'Open to any coat', desc: 'Temperament matters more than fur length.' },
    ],
  },
  {
    key: 'grooming',
    eyebrow: 'STEP 3 OF 6 · GROOMING ROUTINE',
    question: 'How much weekly coat care fits your routine?',
    options: [
      { value: 'Low', title: 'Quick weekly brush', desc: 'Minimal upkeep and easy maintenance.' },
      { value: 'Moderate', title: 'A few calm sessions', desc: '2–3 brushing rituals each week.' },
      { value: 'High', title: 'Dedicated daily care', desc: 'Happy to comb daily or do routine skin care.' },
    ],
  },
  {
    key: 'home',
    eyebrow: 'STEP 4 OF 6 · LIVING SPACE',
    question: 'What best describes your home?',
    options: [
      { value: 'Apartment', title: 'Apartment or compact home', desc: 'Indoor shelves, sunny windows, cosy footprint.' },
      { value: 'House', title: 'Larger house', desc: 'Multiple rooms, stairs, and room for tall cat trees.' },
    ],
  },
  {
    key: 'company',
    eyebrow: 'STEP 5 OF 6 · SCHEDULE',
    question: 'How often is someone around during the day?',
    options: [
      { value: 'HomeOften', title: 'Home often / hybrid', desc: 'Plenty of companionship and mid-day check-ins.' },
      { value: 'Busy', title: 'Busy weekdays', desc: 'Needs a cat comfortable with quiet solo hours.' },
    ],
  },
  {
    key: 'family',
    eyebrow: 'STEP 6 OF 6 · HOUSEHOLD VIBE',
    question: 'Who shares your space?',
    options: [
      { value: 'Family', title: 'Lively family or guests', desc: 'Children, visitors, or cat-friendly pets.' },
      { value: 'Quiet', title: 'Peaceful & low-key', desc: 'Calm adults who enjoy serene routines.' },
    ],
  },
]

function scoreBreed(b: Breed, a: Answers): { breed: Breed; percent: number; reasons: string[] } {
  let score = 0
  const maxScore = 13
  const reasons: string[] = []

  if (b.activity === a.energy) {
    score += 3
    reasons.push(`matches your ${a.energy.toLowerCase()} activity rhythm`)
  } else if (b.activity === 'Moderate') {
    score += 1.5
  }

  if (a.coat === 'Any') {
    score += 2
  } else if (a.coat === 'Short' && (b.coat === 'Short' || b.coat === 'Hairless')) {
    score += 2
    reasons.push(`features a ${b.coat.toLowerCase()} coat`)
  } else if (a.coat === 'Long' && (b.coat === 'Long' || b.coat === 'Medium')) {
    score += 2
    reasons.push(`has a plush ${b.coat.toLowerCase()} coat`)
  }

  if (
    a.grooming === 'High' ||
    b.grooming === a.grooming ||
    (a.grooming === 'Moderate' && b.grooming === 'Low')
  ) {
    score += 2
    reasons.push(`fits your ${a.grooming.toLowerCase()} grooming comfort`)
  }

  if (a.home === 'Apartment' && b.apartmentFriendly) {
    score += 2
    reasons.push('adapts comfortably to apartment living')
  } else if (a.home === 'House') {
    score += 2
    reasons.push('thrives with space to roam and climb')
  }

  if (a.company === 'Busy' && (b.temperament.includes('Independent') || b.activity === 'Low')) {
    score += 2
    reasons.push('handles quiet solo hours comfortably')
  } else if (a.company === 'HomeOften' && b.traits.affection >= 4) {
    score += 2
    reasons.push('loves frequent human companionship')
  } else {
    score += 1
  }

  if (a.family === 'Family' && b.familyFriendly) {
    score += 2
    reasons.push('known for warm family compatibility')
  } else if (a.family === 'Quiet' && b.traits.vocality <= 3) {
    score += 2
    reasons.push('suits a serene, peaceful household')
  } else {
    score += 1
  }

  const percent = Math.min(99, Math.max(58, Math.round((score / maxScore) * 100)))
  return { breed: b, percent, reasons }
}

export default function BreedFinder() {
  const { savedBreeds, toggleSavedBreed, compareIds, toggleCompare } = useWhisker()
  const [answers, setAnswers] = useState<Answers>(defaultAnswers)
  const [step, setStep] = useState(0)
  const [showResults, setShowResults] = useState(false)

  const currentStep = STEPS[step]
  const results = breeds
    .map((b) => scoreBreed(b, answers))
    .sort((a, b) => b.percent - a.percent)
    .slice(0, 3)

  const selectOption = (value: string) => {
    setAnswers((curr) => ({ ...curr, [currentStep.key]: value }))
  }

  const next = () => {
    if (step < STEPS.length - 1) setStep((s) => s + 1)
    else setShowResults(true)
  }

  const restart = () => {
    setAnswers(defaultAnswers)
    setStep(0)
    setShowResults(false)
  }

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <span className="eyebrow">INTERACTIVE QUIZ · 6 QUESTIONS</span>
        <h1>
          Find your <em>feline match</em>
        </h1>
        <p className="lead">
          Tell us a little about your home and daily rhythm. We’ll recommend three breeds from our
          encyclopedia and explain why each one aligns.
        </p>
      </div>

      {!showResults ? (
        <section className="editorial-card wizard-card">
          <div className="wizard-progress-track" aria-hidden="true">
            <div
              className="wizard-progress-fill"
              style={{ width: `${((step + 1) / STEPS.length) * 100}%` }}
            />
          </div>

          <span className="eyebrow">{currentStep.eyebrow}</span>
          <h2>{currentStep.question}</h2>

          <div className="wizard-options">
            {currentStep.options.map((opt) => {
              const active = answers[currentStep.key] === opt.value
              return (
                <button
                  key={opt.value}
                  type="button"
                  className={active ? 'wizard-opt active' : 'wizard-opt'}
                  onClick={() => selectOption(opt.value)}
                >
                  <strong>{opt.title}</strong>
                  <span>{opt.desc}</span>
                </button>
              )
            })}
          </div>

          <div className="wizard-footer">
            <button
              type="button"
              className="button button-light"
              onClick={() => setStep((s) => Math.max(0, s - 1))}
              disabled={step === 0}
            >
              ← Back
            </button>
            <div className="results-actions">
              <button type="button" className="link-btn" onClick={() => setShowResults(true)}>
                Skip to matches
              </button>
              <button type="button" className="button button-dark" onClick={next}>
                {step === STEPS.length - 1 ? 'Reveal my matches →' : 'Continue →'}
              </button>
            </div>
          </div>
        </section>
      ) : (
        <section>
          <div className="section-head">
            <div>
              <span className="eyebrow">YOUR PERSONALISED SHORTLIST</span>
              <h2>Top 3 breed matches</h2>
            </div>
            <button type="button" className="button button-light" onClick={restart}>
              ↻ Retake quiz
            </button>
          </div>

          <div className="breed-grid">
            {results.map(({ breed, percent, reasons }, idx) => {
              const isSaved = savedBreeds.includes(breed.id)
              const inCompare = compareIds.includes(breed.id)
              return (
                <article key={breed.id} className="breed-card match-card">
                  <Link to={`/breeds/${breed.id}`} className="breed-card-media">
                    <CatImage
                      src={breed.image}
                      fallbackSrc={breed.fallbackImage}
                      alt={breed.name}
                    />
                    <span className="match-badge">
                      #{idx + 1} · {percent}% Match
                    </span>
                  </Link>
                  <div className="breed-card-body">
                    <div className="card-meta-row">
                      <span className="eyebrow">{breed.origin}</span>
                      <button
                        type="button"
                        className={isSaved ? 'heart-btn saved' : 'heart-btn'}
                        onClick={() => toggleSavedBreed(breed.id)}
                        aria-label={isSaved ? `Unsave ${breed.name}` : `Save ${breed.name}`}
                      >
                        {isSaved ? '♥' : '♡'}
                      </button>
                    </div>
                    <h3>
                      <Link to={`/breeds/${breed.id}`}>{breed.name}</Link>
                    </h3>
                    <p>{breed.summary}</p>
                    <ul className="match-reasons">
                      {reasons.slice(0, 3).map((r) => (
                        <li key={r}>✓ {r}</li>
                      ))}
                    </ul>
                    <div className="card-footer-actions">
                      <Link to={`/breeds/${breed.id}`} className="text-link">
                        Full profile →
                      </Link>
                      <button
                        type="button"
                        className={inCompare ? 'mini-btn active' : 'mini-btn'}
                        onClick={() => toggleCompare(breed.id)}
                      >
                        {inCompare ? '✓ Compare' : '+ Compare'}
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
      )}
    </div>
  )
}
