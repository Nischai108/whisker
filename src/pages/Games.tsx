import { useEffect, useMemo, useState } from 'react'
import CatImage from '../components/CatImage'
import { breeds } from '../data/breeds'
import { useWhisker } from '../context/WhiskerContext'

const triviaQuestions = [
  {
    q: 'How many hours a day do most adult cats sleep?',
    options: ['4–6 hours', '12–16 hours', '20–22 hours'],
    answer: '12–16 hours',
    explain: 'Cats conserve energy through frequent naps and twilight bursts of activity.',
  },
  {
    q: 'Which flower is dangerously toxic to cats—even its pollen?',
    options: ['True Lilies', 'Sunflowers', 'Roses'],
    answer: 'True Lilies',
    explain: 'True lilies (Lilium and Hemerocallis) can cause acute kidney injury even in tiny amounts.',
  },
  {
    q: 'What is a "slow blink" from a cat usually expressing?',
    options: ['Hunger', 'Trust and relaxation', 'Boredom'],
    answer: 'Trust and relaxation',
    explain: 'Behaviour studies show cats often mirror slow blinks back to people they feel safe with.',
  },
  {
    q: 'Which breed is famous for having four symmetrical white "gloves"?',
    options: ['Birman', 'Russian Blue', 'Bengal'],
    answer: 'Birman',
    explain: 'Birmans combine pointed coats, sapphire-blue eyes, and neat white paws.',
  },
  {
    q: 'How many scent glands are packed around a cat’s cheeks and chin?',
    options: ['None', 'Clusters used for bunting', 'Only on the tail tip'],
    answer: 'Clusters used for bunting',
    explain: 'When cats rub their cheeks against furniture or you, they leave calming familiarity pheromones.',
  },
  {
    q: 'What is the ideal minimum number of litter boxes for a two-cat household?',
    options: ['One shared box', 'Two boxes', 'Three boxes (cats + 1)'],
    answer: 'Three boxes (cats + 1)',
    explain: 'Feline behaviourists recommend one box per cat plus one extra in calm, separate spots.',
  },
  {
    q: 'Which breed is renowned for taking 3 to 4 years to reach full adult size?',
    options: ['Maine Coon', 'Abyssinian', 'Devon Rex'],
    answer: 'Maine Coon',
    explain: 'Maine Coons mature slowly, filling out their broad chests and plumed coats over several years.',
  },
  {
    q: 'Why do many cats prefer drinking from a wide bowl or fountain away from food?',
    options: ['They dislike tap water', 'Instinct to avoid contaminated water & whisker fatigue', 'They only drink warm water'],
    answer: 'Instinct to avoid contaminated water & whisker fatigue',
    explain: 'Separating water stations from food and litter trays often boosts daily hydration noticeably.',
  },
]

const memoryIcons = ['🐾', '🧶', '🐟', '🌿', '🌙', '👑']

function PawPopGame() {
  const { unlockBadge, recordArcadeScore, arcadeScores } = useWhisker()
  const [difficulty, setDifficulty] = useState<'easy' | 'normal' | 'fast'>('normal')
  const [running, setRunning] = useState(false)
  const [time, setTime] = useState(20)
  const [score, setScore] = useState(0)
  const [activeHole, setActiveHole] = useState(0)

  const speedMs = difficulty === 'easy' ? 1100 : difficulty === 'normal' ? 780 : 540

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          setRunning(false)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running])

  useEffect(() => {
    if (!running) return
    const hop = window.setInterval(() => {
      setActiveHole((curr) => {
        let next = Math.floor(Math.random() * 9)
        if (next === curr) next = (next + 1) % 9
        return next
      })
    }, speedMs)
    return () => window.clearInterval(hop)
  }, [running, speedMs])

  useEffect(() => {
    if (!running && time === 0 && score > 0) {
      recordArcadeScore({ pawPopBest: score })
      if (score >= 12) unlockBadge('Fast Paws')
    }
  }, [running, time, score])

  const start = () => {
    setScore(0)
    setTime(20)
    setRunning(true)
    setActiveHole(Math.floor(Math.random() * 9))
  }

  const hit = (index: number) => {
    if (!running || index !== activeHole) return
    setScore((s) => s + 1)
    setActiveHole((curr) => (curr + 1 + Math.floor(Math.random() * 7)) % 9)
  }

  return (
    <section className="editorial-card game-card">
      <div className="card-meta-row">
        <span className="eyebrow">REFLEX GAME · BEST {arcadeScores.pawPopBest}</span>
        <div className="preset-chips">
          {(['easy', 'normal', 'fast'] as const).map((lvl) => (
            <button
              key={lvl}
              type="button"
              className={difficulty === lvl ? 'mini-btn active' : 'mini-btn'}
              onClick={() => !running && setDifficulty(lvl)}
              disabled={running}
            >
              {lvl}
            </button>
          ))}
        </div>
      </div>
      <h2>Paw Pop</h2>
      <p>Tap the popping paw print as quickly as you can before the 20-second timer runs out.</p>

      <div className="game-hud">
        <span>
          Score: <strong>{score}</strong>
        </span>
        <span>
          Time: <strong>{time}s</strong>
        </span>
        <button type="button" className="button button-dark" onClick={start}>
          {running ? 'Restart' : 'Start 20s Round'}
        </button>
      </div>

      <div className="paw-grid">
        {Array.from({ length: 9 }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            className={running && activeHole === idx ? 'paw-cell active' : 'paw-cell'}
            onClick={() => hit(idx)}
            aria-label={running && activeHole === idx ? 'Tap paw now' : 'Empty tile'}
          >
            {running && activeHole === idx ? '🐾' : '·'}
          </button>
        ))}
      </div>
    </section>
  )
}

function GuessBreedGame() {
  const { unlockBadge, recordArcadeScore, arcadeScores } = useWhisker()
  const [seed, setSeed] = useState(0)
  const [index, setIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)

  const rounds = useMemo(() => {
    const shuffled = [...breeds].sort(() => Math.random() - 0.5).slice(0, 6)
    return shuffled.map((target) => {
      const distractors = breeds
        .filter((b) => b.id !== target.id)
        .sort(() => Math.random() - 0.5)
        .slice(0, 2)
      const choices = [target, ...distractors].sort(() => Math.random() - 0.5)
      return { target, choices }
    })
  }, [seed])

  const finished = index >= rounds.length
  const current = rounds[index]

  const choose = (breedId: string) => {
    if (picked || !current) return
    setPicked(breedId)
    const nextScore = breedId === current.target.id ? score + 1 : score
    if (breedId === current.target.id) setScore(nextScore)
    if (index === rounds.length - 1) {
      recordArcadeScore({ breedQuizBest: nextScore })
      if (nextScore >= 4) unlockBadge('Breed Spotter')
    }
  }

  const next = () => {
    setPicked(null)
    setIndex((i) => i + 1)
  }

  const restart = () => {
    setSeed((s) => s + 1)
    setIndex(0)
    setScore(0)
    setPicked(null)
  }

  return (
    <section className="editorial-card game-card">
      <div className="card-meta-row">
        <span className="eyebrow">PHOTO QUIZ · BEST {arcadeScores.breedQuizBest}/6</span>
        <span className="muted-small">
          {finished ? 'Completed' : `Round ${index + 1} of ${rounds.length}`}
        </span>
      </div>
      <h2>Guess the Breed</h2>
      {finished ? (
        <div className="success-box">
          <strong>
            Final score: {score} / {rounds.length}
          </strong>
          <p>{score >= 4 ? 'Sharp eyes! Breed Spotter badge earned.' : 'Give it another spin to sharpen your breed eye!'}</p>
          <button type="button" className="button button-dark" onClick={restart}>
            Play new 6-cat round
          </button>
        </div>
      ) : (
        <>
          <div className="quiz-photo-frame">
            <CatImage
              src={current.target.image}
              fallbackSrc={current.target.fallbackImage}
              alt="Mystery cat breed"
            />
          </div>
          <p className="clue-text">
            <strong>Clue:</strong> “{current.target.tagline}.” ({current.target.origin})
          </p>
          <div className="quiz-choices">
            {current.choices.map((c) => {
              const isCorrect = picked && c.id === current.target.id
              const isWrong = picked === c.id && c.id !== current.target.id
              return (
                <button
                  key={c.id}
                  type="button"
                  className={`quiz-choice ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                  onClick={() => choose(c.id)}
                >
                  {c.name}
                </button>
              )
            })}
          </div>
          {picked && (
            <div className="quiz-feedback">
              <p>
                <strong>{current.target.name}:</strong> {current.target.fact}
              </p>
              <button type="button" className="button button-dark" onClick={next}>
                {index === rounds.length - 1 ? 'See score →' : 'Next cat →'}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}

function MemoryMatchGame() {
  const { unlockBadge, recordArcadeScore, arcadeScores } = useWhisker()
  const makeDeck = () =>
    [...memoryIcons, ...memoryIcons]
      .sort(() => Math.random() - 0.5)
      .map((icon, i) => ({ id: i, icon, matched: false }))

  const [deck, setDeck] = useState(makeDeck)
  const [flipped, setFlipped] = useState<number[]>([])
  const [moves, setMoves] = useState(0)

  const flip = (idx: number) => {
    if (flipped.length === 2 || flipped.includes(idx) || deck[idx].matched) return
    const nextFlipped = [...flipped, idx]
    setFlipped(nextFlipped)
    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1
      setMoves(nextMoves)
      const [a, b] = nextFlipped
      if (deck[a].icon === deck[b].icon) {
        const nextDeck = deck.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c))
        setDeck(nextDeck)
        setFlipped([])
        if (nextDeck.every((c) => c.matched)) {
          recordArcadeScore({ memoryBestMoves: nextMoves })
          unlockBadge('Sharp Memory')
        }
      } else {
        window.setTimeout(() => setFlipped([]), 650)
      }
    }
  }

  const reset = () => {
    setDeck(makeDeck())
    setFlipped([])
    setMoves(0)
  }

  const allMatched = deck.every((c) => c.matched)

  return (
    <section className="editorial-card game-card">
      <div className="card-meta-row">
        <span className="eyebrow">
          MEMORY MATCH · BEST{' '}
          {arcadeScores.memoryBestMoves ? `${arcadeScores.memoryBestMoves} MOVES` : '—'}
        </span>
        <span className="muted-small">Moves: {moves}</span>
      </div>
      <h2>Feline Pairs</h2>
      <p>Flip two cards at a time to uncover all six cat-themed pairs in as few moves as possible.</p>

      <div className="memory-grid">
        {deck.map((card, i) => {
          const shown = card.matched || flipped.includes(i)
          return (
            <button
              key={card.id}
              type="button"
              className={shown ? 'memory-card open' : 'memory-card'}
              onClick={() => flip(i)}
              aria-label={shown ? card.icon : 'Hidden card'}
            >
              {shown ? card.icon : '✦'}
            </button>
          )
        })}
      </div>

      <div className="game-hud" style={{ marginTop: 14 }}>
        {allMatched ? (
          <strong>Cleared in {moves} moves! 🐾</strong>
        ) : (
          <span className="muted-small">Match all 6 pairs to unlock Sharp Memory</span>
        )}
        <button type="button" className="button button-light" onClick={reset}>
          Shuffle deck
        </button>
      </div>
    </section>
  )
}

function TriviaGame() {
  const { unlockBadge, recordArcadeScore, arcadeScores } = useWhisker()
  const [idx, setIdx] = useState(0)
  const [score, setScore] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)

  const done = idx >= triviaQuestions.length
  const q = triviaQuestions[idx]

  const choose = (opt: string) => {
    if (picked) return
    setPicked(opt)
    const nextScore = opt === q.answer ? score + 1 : score
    if (opt === q.answer) setScore(nextScore)
    if (idx === triviaQuestions.length - 1) {
      recordArcadeScore({ triviaBest: nextScore })
      if (nextScore >= 6) unlockBadge('Feline Scholar')
    }
  }

  const restart = () => {
    setIdx(0)
    setScore(0)
    setPicked(null)
  }

  return (
    <section className="editorial-card game-card">
      <div className="card-meta-row">
        <span className="eyebrow">
          CAT TRIVIA · BEST {arcadeScores.triviaBest}/{triviaQuestions.length}
        </span>
        <span className="muted-small">
          {done ? 'Complete' : `Question ${idx + 1}/${triviaQuestions.length}`}
        </span>
      </div>
      <h2>Feline Trivia</h2>
      {done ? (
        <div className="success-box">
          <strong>
            You scored {score} / {triviaQuestions.length}
          </strong>
          <p>{score >= 6 ? 'Impressive knowledge! Feline Scholar badge unlocked.' : 'Try again to score 6+ and earn Feline Scholar.'}</p>
          <button type="button" className="button button-dark" onClick={restart}>
            Play trivia again
          </button>
        </div>
      ) : (
        <>
          <p className="clue-text">{q.q}</p>
          <div className="quiz-choices">
            {q.options.map((opt) => {
              const isCorrect = picked && opt === q.answer
              const isWrong = picked === opt && opt !== q.answer
              return (
                <button
                  key={opt}
                  type="button"
                  className={`quiz-choice ${isCorrect ? 'correct' : ''} ${isWrong ? 'wrong' : ''}`}
                  onClick={() => choose(opt)}
                >
                  {opt}
                </button>
              )
            })}
          </div>
          {picked && (
            <div className="quiz-feedback">
              <p>{q.explain}</p>
              <button
                type="button"
                className="button button-dark"
                onClick={() => {
                  setPicked(null)
                  setIdx((i) => i + 1)
                }}
              >
                {idx === triviaQuestions.length - 1 ? 'Finish →' : 'Next question →'}
              </button>
            </div>
          )}
        </>
      )}
    </section>
  )
}

export default function Games() {
  const { badges, arcadeScores } = useWhisker()

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <span className="eyebrow">WHISKER ARCADE · 4 PLAYABLE GAMES</span>
        <h1>
          Playful <em>cat challenges</em>
        </h1>
        <p className="lead">
          Unwind with four feline mini-games. High scores and unlocked badges save automatically to
          your Whisker profile.
        </p>
      </div>

      <section className="editorial-card arcade-summary">
        <div>
          <span className="eyebrow">EARNED BADGES ({badges.length}/4)</span>
          <div className="pill-row" style={{ marginTop: 10 }}>
            {['Fast Paws', 'Breed Spotter', 'Sharp Memory', 'Feline Scholar'].map((b) => (
              <span key={b} className={badges.includes(b) ? 'pill pill-earned' : 'pill'}>
                {badges.includes(b) ? '★ ' : '○ '}
                {b}
              </span>
            ))}
          </div>
        </div>
        <div className="arcade-kpis">
          <div>
            <small>PAW POP</small>
            <strong>{arcadeScores.pawPopBest}</strong>
          </div>
          <div>
            <small>BREED QUIZ</small>
            <strong>{arcadeScores.breedQuizBest}/6</strong>
          </div>
          <div>
            <small>TRIVIA</small>
            <strong>{arcadeScores.triviaBest}/8</strong>
          </div>
        </div>
      </section>

      <div className="detail-grid" style={{ marginTop: 28 }}>
        <GuessBreedGame />
        <PawPopGame />
        <MemoryMatchGame />
        <TriviaGame />
      </div>
    </div>
  )
}
