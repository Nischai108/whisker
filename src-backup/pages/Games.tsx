
import { useEffect, useRef, useState } from 'react'

const questions = [
  {
    clue: 'I am famous for my large size, tufted ears and fluffy tail. Which breed am I?',
    options: ['Siamese', 'Maine Coon', 'Bengal', 'Persian'],
    answer: 'Maine Coon',
    emoji: '🦁',
  },
  {
    clue: 'I have a beautiful long coat, a flat face and a relaxed personality.',
    options: ['Persian', 'Bengal', 'Ragdoll', 'Siamese'],
    answer: 'Persian',
    emoji: '🐱',
  },
  {
    clue: 'I am vocal, intelligent and love spending time with people.',
    options: ['British Shorthair', 'Maine Coon', 'Siamese', 'Persian'],
    answer: 'Siamese',
    emoji: '😺',
  },
  {
    clue: 'I have striking spots or marbled patterns and love to play.',
    options: ['Ragdoll', 'Bengal', 'Persian', 'British Shorthair'],
    answer: 'Bengal',
    emoji: '🐆',
  },
  {
    clue: 'I am known for my blue eyes, pointed coat and gentle nature.',
    options: ['Siamese', 'Ragdoll', 'Bengal', 'Maine Coon'],
    answer: 'Ragdoll',
    emoji: '💙',
  },
]

const personalityQuestions = [
  {
    question: 'How would you spend a perfect afternoon?',
    options: [
      { text: 'Exploring somewhere new', type: 'adventurous' },
      { text: 'Relaxing with a good book', type: 'calm' },
      { text: 'Hanging out with friends', type: 'social' },
    ],
  },
  {
    question: 'Choose your ideal weekend.',
    options: [
      { text: 'A spontaneous adventure', type: 'adventurous' },
      { text: 'A cozy day at home', type: 'calm' },
      { text: 'A fun party or gathering', type: 'social' },
    ],
  },
  {
    question: 'What describes you best?',
    options: [
      { text: 'Curious and energetic', type: 'adventurous' },
      { text: 'Quiet and thoughtful', type: 'calm' },
      { text: 'Friendly and outgoing', type: 'social' },
    ],
  },
  {
    question: 'Pick your favourite environment.',
    options: [
      { text: 'The great outdoors', type: 'adventurous' },
      { text: 'A peaceful, sunny corner', type: 'calm' },
      { text: 'A lively place full of people', type: 'social' },
    ],
  },
]

const personalityResults: Record<
  string,
  { name: string; emoji: string; description: string }
> = {
  adventurous: {
    name: 'Bengal Cat',
    emoji: '🐆',
    description:
      'You are bold, curious and full of energy. You love exploring, trying new things and keeping life exciting!',
  },
  calm: {
    name: 'British Shorthair',
    emoji: '🐈',
    description:
      'You appreciate peaceful moments, cozy spaces and a little quiet time. You bring a calming presence wherever you go.',
  },
  social: {
    name: 'Siamese Cat',
    emoji: '😻',
    description:
      'You are friendly, expressive and love being around people. Your energy makes every room brighter!',
  },
}

type FishTarget = {
  id: number
  lane: number
}

function Games() {
  // FISH GAME
  const [fishStarted, setFishStarted] = useState(false)
  const [fishCount, setFishCount] = useState(0)
  const [fishTime, setFishTime] = useState(30)
  const [missedFish, setMissedFish] = useState(0)
  const [fishTargets, setFishTargets] = useState<FishTarget[]>([])
  const [highScore, setHighScore] = useState(() => {
    try {
      return Number(localStorage.getItem('whisker-fish-highscore') || 0)
    } catch {
      return 0
    }
  })
  const nextFishId = useRef(0)

  // BREED QUIZ
  const [questionIndex, setQuestionIndex] = useState(0)
  const [guessScore, setGuessScore] = useState(0)
  const [guessAnswer, setGuessAnswer] = useState('')
  const [guessFinished, setGuessFinished] = useState(false)

  // PERSONALITY QUIZ
  const [personalityIndex, setPersonalityIndex] = useState(0)
  const [personalityAnswers, setPersonalityAnswers] = useState<string[]>([])
  const [personalityResult, setPersonalityResult] = useState('')

  // Fish countdown
  useEffect(() => {
    if (!fishStarted) return

    if (fishTime <= 0) {
      setFishStarted(false)
      setFishTargets([])
      return
    }

    const timer = window.setTimeout(() => {
      setFishTime((time) => time - 1)
    }, 1000)

    return () => window.clearTimeout(timer)
  }, [fishStarted, fishTime])

  // Spawn new fish while the game is running
  
// Spawn fish at a slower, more readable pace
useEffect(() => {
  if (!fishStarted) return

  const spawner = window.setInterval(() => {
    setFishTargets((current) => {
      if (current.length >= 3) return current

      return [
        ...current,
        {
          id: nextFishId.current++,
          lane: Math.floor(Math.random() * 4),
        },
      ]
    })
  }, 1600)

  return () => window.clearInterval(spawner)
}, [fishStarted])


  const startFishGame = () => {
    nextFishId.current = 0
    setFishCount(0)
    setMissedFish(0)
    setFishTime(30)
    setFishTargets([])
    setFishStarted(true)
  }

  const catchFish = (id: number) => {
    setFishTargets((current) => current.filter((fish) => fish.id !== id))

    setFishCount((current) => {
      const updated = current + 1

      if (updated > highScore) {
        setHighScore(updated)

        try {
          localStorage.setItem('whisker-fish-highscore', String(updated))
        } catch {
          // Game still works if browser storage is unavailable.
        }
      }

      return updated
    })
  }

  const missFish = (id: number) => {
    setFishTargets((current) => {
      if (!current.some((fish) => fish.id === id)) return current

      setMissedFish((missed) => missed + 1)
      return current.filter((fish) => fish.id !== id)
    })
  }

  // Breed quiz
  const currentQuestion = questions[questionIndex]

  const handleGuess = (option: string) => {
    if (guessAnswer) return

    setGuessAnswer(option)

    if (option === currentQuestion.answer) {
      setGuessScore((score) => score + 1)
    }
  }

  const nextGuessQuestion = () => {
    if (questionIndex === questions.length - 1) {
      setGuessFinished(true)
    } else {
      setQuestionIndex((index) => index + 1)
      setGuessAnswer('')
    }
  }

  const resetGuessQuiz = () => {
    setQuestionIndex(0)
    setGuessScore(0)
    setGuessAnswer('')
    setGuessFinished(false)
  }

  // Personality quiz
  const choosePersonality = (type: string) => {
    const updated = [...personalityAnswers, type]
    setPersonalityAnswers(updated)

    if (personalityIndex === personalityQuestions.length - 1) {
      const counts = {
        adventurous: 0,
        calm: 0,
        social: 0,
      }

      updated.forEach((answer) => {
        counts[answer as keyof typeof counts]++
      })

      const winner = Object.entries(counts).sort(
        (a, b) => b[1] - a[1],
      )[0][0]

      setPersonalityResult(winner)
    } else {
      setPersonalityIndex((index) => index + 1)
    }
  }

  const resetPersonality = () => {
    setPersonalityIndex(0)
    setPersonalityAnswers([])
    setPersonalityResult('')
  }

  return (
    <section className="section games-section">
      <div className="section-heading">
        <div>
          <span className="eyebrow">A LITTLE PLAYTIME</span>
          <h2>
            Let the fun <em>begin.</em>
          </h2>
        </div>

        <p>
          A little competition, a little curiosity and a whole
          lot of cats. Choose your game and let the fun begin!
        </p>
      </div>

      <div className="games-intro">
        <span>🐾</span>
        <div>
          <strong>Welcome to the Whisker arcade!</strong>
          <p>Three games. Endless fun. How many can you master?</p>
        </div>
      </div>

      <div className="games-grid">

        {/* GAME 1: FISH CATCHER */}
        <article className="game-card">
          <span className="game-number">01 / REFLEXES</span>
          <div className="game-emoji">🐟</div>
          <span className="game-difficulty">Quick challenge</span>
          <h3>Catch the Falling Fish</h3>
          <p>
            The fish are falling! Catch as many as possible
            before the clock runs out.
          </p>

          <div className="fish-stats">
            <div>
              <small>YOUR SCORE</small>
              <strong>{fishCount}</strong>
            </div>
            <div>
              <small>TIME LEFT</small>
              <strong>{fishTime}s</strong>
            </div>
            <div>
              <small>BEST SCORE</small>
              <strong>🏆 {highScore}</strong>
            </div>
          </div>

          <div className="game-play-area fish-game-area">
            {!fishStarted && fishTime === 0 ? (
              <div className="game-finish">
                <div className="game-result-emoji">🏆</div>
                <h3>Time's up!</h3>
                <p>You caught {fishCount} fish and missed {missedFish}.</p>
                <p>
                  {fishCount >= highScore && fishCount > 0
                    ? 'A new personal best! Amazing!'
                    : 'Ready to beat your best score?'}
                </p>
                <button className="game-action" onClick={startFishGame}>
                  Play again ↗
                </button>
              </div>
            ) : !fishStarted ? (
              <div className="game-start">
                <div className="game-result-emoji">🐱</div>
                <h3>Ready, cat-champion?</h3>
                <p>Catch the fish before they escape!</p>
                <button className="game-action" onClick={startFishGame}>
                  Start 30-second game →
                </button>
              </div>
            ) : (
              <>
                <div className="fish-arena">
                  <span className="water-bubble bubble-one">○</span>
                  <span className="water-bubble bubble-two">○</span>
                  <span className="water-bubble bubble-three">○</span>

                  {fishTargets.map((fish) => (
                    <button
                      key={fish.id}
                      className={`fish-target fish-lane-${fish.lane}`}
                      onClick={() => catchFish(fish.id)}
                      onAnimationEnd={() => missFish(fish.id)}
                      aria-label="Catch fish"
                    >
                      🐟
                    </button>
                  ))}

                  {fishTargets.length === 0 && (
                    <span className="fish-hint">Get ready... 🐾</span>
                  )}
                </div>

                <div className="fish-footer">
                  <span>Missed: {missedFish}</span>
                  <span>Tap the fish to catch them!</span>
                </div>
              </>
            )}
          </div>
        </article>

        {/* GAME 2: BREED QUIZ */}
        <article className="game-card">
          <span className="game-number">02 / KNOWLEDGE</span>
          <div className="game-emoji">🐈</div>
          <span className="game-difficulty">Brain teaser</span>
          <h3>Guess the Cat Breed</h3>
          <p>
            Think you know your cats? Test your breed knowledge
            with these five clues.
          </p>

          <div className="game-play-area">
            {guessFinished ? (
              <div className="game-finish">
                <div className="game-result-emoji">
                  {guessScore === questions.length ? '🏆' : '😺'}
                </div>
                <h3>
                  {guessScore === questions.length
                    ? 'Purrfect score!'
                    : 'Well played!'}
                </h3>
                <p>
                  You scored {guessScore} out of {questions.length}.
                </p>
                <div className="quiz-progress">
                  <span
                    style={{
                      width: `${(guessScore / questions.length) * 100}%`,
                    }}
                  />
                </div>
                <button className="game-action" onClick={resetGuessQuiz}>
                  Play again ↗
                </button>
              </div>
            ) : (
              <>
                <div className="quiz-topline">
                  <span>
                    Question {questionIndex + 1}/{questions.length}
                  </span>
                  <strong>⭐ {guessScore} points</strong>
                </div>

                <div className="quiz-progress">
                  <span
                    style={{
                      width: `${((questionIndex + 1) / questions.length) * 100}%`,
                    }}
                  />
                </div>

                <div className="quiz-clue">
                  <span>{currentQuestion.emoji}</span>
                  <p>{currentQuestion.clue}</p>
                </div>

                <div className="game-options">
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option}
                      className={
                        guessAnswer
                          ? option === currentQuestion.answer
                            ? 'game-option correct'
                            : option === guessAnswer
                              ? 'game-option incorrect'
                              : 'game-option'
                          : 'game-option'
                      }
                      disabled={!!guessAnswer}
                      onClick={() => handleGuess(option)}
                    >
                      {option}
                      {guessAnswer === option &&
                        (option === currentQuestion.answer ? ' ✓' : ' ✕')}
                    </button>
                  ))}
                </div>

                {guessAnswer && (
                  <div className="quiz-feedback">
                    <p>
                      {guessAnswer === currentQuestion.answer
                        ? 'Correct! You really know your cats! 🎉'
                        : `The correct answer is ${currentQuestion.answer}.`}
                    </p>
                    <button className="game-action" onClick={nextGuessQuestion}>
                      {questionIndex === questions.length - 1
                        ? 'See my score →'
                        : 'Next question →'}
                    </button>
                  </div>
                )}
              </>
            )}
          </div>
        </article>

        {/* GAME 3: PERSONALITY QUIZ */}
        <article className="game-card">
          <span className="game-number">03 / PERSONALITY</span>
          <div className="game-emoji">🐾</div>
          <span className="game-difficulty">Just for fun</span>
          <h3>Cat Personality Quiz</h3>
          <p>
            Four little questions will reveal which feline
            personality is most like yours.
          </p>

          <div className="game-play-area">
            {personalityResult ? (
              <div className="game-finish">
                <div className="game-result-emoji">
                  {personalityResults[personalityResult].emoji}
                </div>
                <span className="result-label">YOUR FELINE MATCH</span>
                <h3>{personalityResults[personalityResult].name}</h3>
                <p>
                  {personalityResults[personalityResult].description}
                </p>
                <button
                  className="game-action"
                  onClick={resetPersonality}
                >
                  Discover again ↗
                </button>
              </div>
            ) : (
              <>
                <div className="quiz-topline">
                  <span>
                    Question {personalityIndex + 1}/
                    {personalityQuestions.length}
                  </span>
                  <span>✨ Discover yourself</span>
                </div>

                <div className="quiz-progress">
                  <span
                    style={{
                      width: `${((personalityIndex + 1) / personalityQuestions.length) * 100}%`,
                    }}
                  />
                </div>

                <div className="quiz-clue">
                  <span>💭</span>
                  <p>{personalityQuestions[personalityIndex].question}</p>
                </div>

                <div className="game-options">
                  {personalityQuestions[personalityIndex].options.map(
                    (option) => (
                      <button
                        className="game-option"
                        key={option.type}
                        onClick={() => choosePersonality(option.type)}
                      >
                        {option.text}
                      </button>
                    ),
                  )}
                </div>
              </>
            )}
          </div>
        </article>

      </div>

      <div className="games-bottom-note">
        <span>💚</span>
        <p>
          Keep playing, keep learning and keep loving cats.
          That's what Whisker is all about.
        </p>
      </div>
    </section>
  )
}

export default Games
