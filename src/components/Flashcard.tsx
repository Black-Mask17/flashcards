import { useState, useEffect, useCallback } from 'react'
import { Flashcard as FlashcardType } from '../data/flashcards'
import './Flashcard.css'

interface FlashcardProps {
  card: FlashcardType
  onAnswer: (isCorrect: boolean) => void
}

function Flashcard({ card, onAnswer }: FlashcardProps) {
  const [isFlipped, setIsFlipped] = useState(false)

  // Reset flip state when card changes (using card.spanish as stable identifier)
  useEffect(() => {
    setIsFlipped(false)
  }, [card.spanish])

  const handleFlip = useCallback(() => {
    if (!isFlipped) {
      setIsFlipped(true)
    }
  }, [isFlipped])

  const handleCorrectAnswer = useCallback(() => {
    onAnswer(true)
  }, [onAnswer])

  const handleIncorrectAnswer = useCallback(() => {
    onAnswer(false)
  }, [onAnswer])

  return (
    <div className="flashcard-container">
      <button
        className={`flashcard ${isFlipped ? 'flipped' : ''}`}
        onClick={handleFlip}
        aria-label={isFlipped ? 'Flashcard showing English translation' : 'Flashcard showing Spanish word'}
        type="button"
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
      </button>
      {isFlipped && (
        <div className="answer-buttons" role="group" aria-label="Answer options">
          <button
            className="answer-button correct-button"
            onClick={handleCorrectAnswer}
            aria-label="Mark as correct"
            type="button"
          >
            ✅ Right
          </button>
          <button
            className="answer-button incorrect-button"
            onClick={handleIncorrectAnswer}
            aria-label="Mark as incorrect"
            type="button"
          >
            ❌ Wrong
          </button>
        </div>
      )}
    </div>
  )
}

export default Flashcard

