import { useEffect, useState } from 'react'
import { useWhisker } from '../context/WhiskerContext'

const breedClues = [
  { clue: 'I am a large, shaggy cat with tufted ears and a famously bushy tail.', answer: 'Maine Coon', choices: ['Maine Coon', 'Siamese', 'Sphynx'] },
  { clue: 'My coat has dramatic rosettes or marbling, and I love climbing.', answer: 'Bengal', choices: ['Persian', 'Bengal', 'Birman'] },
  { clue: 'I have a sleek body, blue eyes, colour points and love to chat.', answer: 'Siamese', choices: ['Ragdoll', 'Russian Blue', 'Siamese'] },
  { clue: 'I am known for a dense plush coat, round cheeks and an easygoing manner.', answer: 'British Shorthair', choices: ['British Shorthair', 'Abyssinian', 'Devon Rex'] },
  { clue: 'I have fine peach-fuzz skin, prominent ears and love warm blankets.', answer: 'Sphynx', choices: ['Norwegian Forest Cat', 'Sphynx', 'Turkish Angora'] },
]

const triviaQuestions = [
  { q: 'How many hours a day do most adult cats sleep?', options: ['4–6 hours', '12–16 hours', '20–22 hours'], answer: '12–16 hours' },
  { q: 'Which flower is dangerously toxic to cats—even its pollen?', options: ['True Lilies', 'Sunflowers', 'Roses'], answer: 'True Lilies' },
  { q: 'What is a "slow blink" from a cat usually expressing?', options: ['Hunger', 'Trust and relaxation', 'Boredom'], answer: 'Trust and relaxation' },
  { q: 'Which breed is famous for having four symmetrical white "gloves"?', options: ['Birman', 'Russian Blue', 'Bengal'], answer: 'Birman' },
]

const memoryIcons = ['🐾', '🧶', '🐟', '🌿', '🌙', '👑']

function PawPopGame({ onBadge }: { onBadge: (b: string) => void }) {
  const [difficulty, setDifficulty] = useState<'easy' | 'normal' | 'fast'>('normal')
  const [running, setRunning] = useState(false)
  const [time, setTime] = useState(20)
  const [score, setScore] = useState(0)
  const [active, setActive] = useState(-1)
  const [best, setBest] = useState(() => Number(localStorage.getItem('whisker-paw-best') || 0))

  const speedMs = difficulty === 'easy' ? 1150 : difficulty === 'normal' ? 850 : 600

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => setTime((t) => Math.max(0, t - 1)), 1000)
    return () => window.clearInterval(timer)
  }, [running])

  useEffect(() => {
    if (!running) return
    const mover = window.setInterval(() => setActive(Math.floor(Math.random() * 9)), speedMs)
    return () => window.clearInterval(mover)
  }, [running, speedMs])

  useEffect(() => {
    if (running && time === 0) {
      setRunning(false)
      setActive(-1)
      if (score >= 10) onBadge('Quick Paws')
    }
  }, [running, time, score, onBadge])

  const start = () => {
    setScore(0)
    setTime(20)
    setActive(Math.floor(Math.random() * 9))
    setRunning(true)
  }

  const tap = (idx: number) => {
    if (!running || idx !== active) return
    setScore((curr) => {
      const next = curr + 1
      if (next > best) {
        setBest(next)
        localStorage.setItem('whisker-paw-best', String(next))
      }
      return next
    })
    setActive(Math.floor(Math.random() * 9))
  }

  return (
    <section className="game-panel">
      <div className="game-panel-head">
        <div>
          <span className="eyebrow">GAME 01 · REFLEX</span>
          <h2>Paw Pop</h2>
          <p>Tap the moving paw before it hops away. Choose your pace and beat your record.</p>
        </div>
        <div className="game-score"><small>BEST</small><strong>{best}</strong></div>
      </div>

      <div className="option-row" style={{ marginBottom: 16 }}>
        {(['easy', 'normal', 'fast'] as const).map((d) => (
          <button
            key={d}
            type="button"
            disabled={running}
            className={difficulty === d ? 'picker-chip active' : 'picker-chip'}
            onClick={() => setDifficulty(d)}
          >
            {d.toUpperCase()}
          </button>
        ))}
        <span className="pill">Score: {score}</span>
        <span className="pill">Time: {time}s</span>
      </div>

      <div className="paw-grid">
        {Array.from({ length: 9 }).map((_, idx) => (
          <button
            key={idx}
            type="button"
            className={active === idx ? 'paw-tile active' : 'paw-tile'}
            onClick={() => tap(idx)}
            aria-label={active === idx ? 'Catch paw' : 'Empty tile'}
          >
            {active === idx ? '🐾' : ''}
          </button>
        ))}
      </div>

      <div style={{ marginTop: 16 }}>
        <button type="button" className="button button-dark" onClick={start}>
          {running ? 'Restart round' : time === 0 ? `Play again (Scored ${score})` : 'Start 20s round'}
        </button>
      </div>
    </section>
  )
}

function MemoryMatchGame({ onBadge }: { onBadge: (b: string) => void }) {
  const createDeck = () =>
    [...memoryIcons, ...memoryIcons]
      .sort(() => Math.random() - 0.5)
      .map((icon, i) => ({ id: i, icon, flipped: false, matched: false }))

  const [cards, setCards] = useState(createDeck)
  const [picked, setPicked] = useState<number[]>([])
  const [moves, setMoves] = useState(0)

  const flip = (id: number) => {
    if (picked.length === 2) return
    const target = cards.find((c) => c.id === id)
    if (!target || target.flipped || target.matched) return

    const nextCards = cards.map((c) => (c.id === id ? { ...c, flipped: true } : c))
    const nextPicked = [...picked, id]
    setCards(nextCards)
    setPicked(nextPicked)

    if (nextPicked.length === 2) {
      setMoves((m) => m + 1)
      const [first, second] = nextPicked.map((pid) => nextCards.find((c) => c.id === pid)!)
      if (first.icon === second.icon) {
        const matchedDeck = nextCards.map((c) =>
          c.id === first.id || c.id === second.id ? { ...c, matched: true } : c,
        )
        setCards(matchedDeck)
        setPicked([])
        if (matchedDeck.every((c) => c.matched)) onBadge('Sharp Whiskers')
      } else {
        setTimeout(() => {
          setCards((curr) =>
            curr.map((c) =>
              c.id === first.id || c.id === second.id ? { ...c, flipped: false } : c,
            ),
          )
          setPicked([])
        }, 650)
      }
    }
  }

  const reset = () => {
    setCards(createDeck())
    setPicked([])
    setMoves(0)
  }

  const won = cards.every((c) => c.matched)

  return (
    <section className="game-panel">
      <div className="game-panel-head">
        <div>
          <span className="eyebrow">GAME 02 · MEMORY</span>
          <h2>Memory Match</h2>
          <p>Flip two cards at a time to pair all six feline symbols.</p>
        </div>
        <div className="game-score"><small>MOVES</small><strong>{moves}</strong></div>
      </div>

      <div className="memory-grid">
        {cards.map((c) => (
          <button
            key={c.id}
            type="button"
            className={c.flipped || c.matched ? 'memory-card open' : 'memory-card'}
            onClick={() => flip(c.id)}
          >
            {c.flipped || c.matched ? c.icon : 'whisker'}
          </button>
        ))}
      </div>

      <div style={{ marginTop: 16, display: 'flex', gap: 14, alignItems: 'center' }}>
        <button type="button" className="button button-dark" onClick={reset}>Shuffle new deck</button>
        {won && <strong>All pairs matched in {moves} moves!</strong>}
      </div>
    </section>
  )
}

export default function Games() {
  const { badges, unlockBadge } = useWhisker()
  const [clueIdx, setClueIdx] = useState(0)
  const [clueFeedback, setClueFeedback] = useState('')
  const [triviaIdx, setTriviaIdx] = useState(0)
  const [triviaScore, setTriviaScore] = useState(0)
  const [triviaDone, setTriviaDone] = useState(false)

  const currentClue = breedClues[clueIdx]
  const currentTrivia = triviaQuestions[triviaIdx]

  const pickClue = (choice: string) => {
    if (choice === currentClue.answer) {
      setClueFeedback(`Correct — it’s the ${currentClue.answer}!`)
      unlockBadge('Breed Detective')
    } else {
      setClueFeedback(`Not quite — the answer is ${currentClue.answer}.`)
    }
  }

  const nextClue = () => {
    setClueIdx((i) => (i + 1) % breedClues.length)
    setClueFeedback('')
  }

  const pickTrivia = (option: string) => {
    const nextScore = option === currentTrivia.answer ? triviaScore + 1 : triviaScore
    setTriviaScore(nextScore)
    if (triviaIdx + 1 >= triviaQuestions.length) {
      setTriviaDone(true)
      if (nextScore >= 3) unlockBadge('Feline Scholar')
    } else {
      setTriviaIdx((i) => i + 1)
    }
  }

  return (
    <div className="container page-wrap">
      <div className="page-hero">
        <span className="eyebrow">GAMES ARCADE</span>
        <h1>Play with your <em>cat knowledge</em></h1>
        <p className="lead">
          Four cohesive mini-games with persistent high scores and unlockable reader badges.
        </p>
      </div>

      {badges.length > 0 && (
        <div className="pill-row" style={{ marginBottom: 28 }}>
          <span className="eyebrow" style={{ margin: 0, alignSelf: 'center' }}>UNLOCKED BADGES:</span>
          {badges.map((b) => <span key={b} className="pill badge-pill">★ {b}</span>)}
        </div>
      )}

      <div className="games-stack">
        <PawPopGame onBadge={unlockBadge} />
        <MemoryMatchGame onBadge={unlockBadge} />

        <section className="game-panel">
          <span className="eyebrow">GAME 03 · GUESS THE BREED</span>
          <h2>Who am I?</h2>
          <p className="lead">“{currentClue.clue}”</p>
          <div className="option-row">
            {currentClue.choices.map((c) => (
              <button key={c} type="button" className="picker-chip" onClick={() => pickClue(c)}>
                {c}
              </button>
            ))}
          </div>
          {clueFeedback && (
            <div style={{ marginTop: 16, display: 'flex', gap: 16, alignItems: 'center' }}>
              <strong>{clueFeedback}</strong>
              <button type="button" className="button button-dark" onClick={nextClue}>Next clue →</button>
            </div>
          )}
        </section>

        <section className="game-panel">
          <span className="eyebrow">GAME 04 · CAT TRIVIA</span>
          <h2>Quick Feline Trivia</h2>
          {triviaDone ? (
            <div>
              <p className="lead">You scored {triviaScore} out of {triviaQuestions.length}!</p>
              <button
                type="button"
                className="button button-dark"
                onClick={() => {
                  setTriviaIdx(0)
                  setTriviaScore(0)
                  setTriviaDone(false)
                }}
              >
                Play trivia again
              </button>
            </div>
          ) : (
            <div>
              <p className="lead">{currentTrivia.q}</p>
              <div className="option-row">
                {currentTrivia.options.map((opt) => (
                  <button key={opt} type="button" className="picker-chip" onClick={() => pickTrivia(opt)}>
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
