import { useState, useEffect } from 'react'
import { Flashcard as FlashcardType } from '../data/flashcards'
import './Flashcard.css'

interface FlashcardProps {
  card: FlashcardType
  onAnswer: (isCorrect: boolean) => void
}

function Flashcard({ card, onAnswer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  // Reset flip state when card changes
  useEffect(() => {
    setIsFlipped(false)
  }, [card])

  const handleFlip = () => {
    if (!isFlipped) {
      setIsFlipped(true)
    }
  }

  const handleAnswer = (isCorrect: boolean) => {
    onAnswer(isCorrect)
  }

  return (
    <div className="flashcard-container">
      <div
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={handleFlip}
      >
        <div className="flashcard-front">
          <div className="flashcard-content">
            <h2>{card.spanish}</h2>
            <p className="hint">Click to reveal translation</p>
          </div>
        </div>
        <div className="flashcard-back">
          <div className="flashcard-content">
            <h2>{card.english}</h2>
          </div>
        </div>
      </div>
      {isFlipped && (
        <div className="answer-buttons">
          <button
            className="answer-button correct-button"
            onClick={() => handleAnswer(true)}
          >
            ✅ Right
          </button>
          <button
            className="answer-button incorrect-button"
            onClick={() => handleAnswer(false)}
          >
            ❌ Wrong
          </button>
        </div>
      )}
    </div>
  )
}

export default Flashcard

