import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { flashcards, Flashcard as FlashcardType } from '../data/flashcards'
import Flashcard from '../components/Flashcard'
import './StudyPage.css'

function StudyPage() {
  const { category } = useParams<{ category: string }>()
  
  const [currentIndex, setCurrentIndex] = useState(0)
  const [incorrectCards, setIncorrectCards] = useState<FlashcardType[]>([])

  const categoryCards = useMemo(() => {
    if (!category) return []
    return flashcards.filter(
      (card) => card.category === category
    )
  }, [category])

  const currentCard = categoryCards[currentIndex]

  const handleAnswer = (isCorrect: boolean) => {
    if (!isCorrect && currentCard) {
      setIncorrectCards((prev) => [...prev, currentCard])
    }

    // Advance to next card (or past last card to show completion screen)
    setCurrentIndex((prev) => prev + 1)
  }

  const categoryLabels: Record<string, string> = {
    animals: 'Animals',
    food: 'Food',
    verbs: 'Verbs'
  }

  if (!category || categoryCards.length === 0) {
    return (
      <div className="study-page">
        <h1>Category not found</h1>
        <Link to="/study" className="back-button">
          ← Back to Categories
        </Link>
      </div>
    )
  }

  if (!currentCard) {
    return (
      <div className="study-page">
        <div className="study-complete">
          <h1>Study Complete! 🎉</h1>
          <p>You've reviewed all {categoryCards.length} cards in {categoryLabels[category]}.</p>
          {incorrectCards.length > 0 && (
            <div className="incorrect-summary">
              <p>You got {incorrectCards.length} card(s) wrong.</p>
            </div>
          )}
          <div className="study-actions">
            <Link to="/study" className="action-button">
              Choose Another Category
            </Link>
            <Link to="/" className="action-button">
              Back to Home
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="study-page">
      <div className="study-header">
        <h1>{categoryLabels[category]}</h1>
        <p className="progress">
          Card {currentIndex + 1} of {categoryCards.length}
        </p>
      </div>
      <Flashcard key={currentIndex} card={currentCard} onAnswer={handleAnswer} />
      <Link to="/study" className="back-button">
        ← Back to Categories
      </Link>
    </div>
  )
}

export default StudyPage

