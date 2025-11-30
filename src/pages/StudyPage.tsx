import { useState, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import { flashcards, Flashcard as FlashcardType } from '../data/flashcards'
import { isValidCategory } from '../constants/categories'
import { getFlashcardsByCategory } from '../utils/flashcards'
import { CATEGORY_LABELS } from '../constants/categories'
import { ROUTES } from '../constants/routes'
import Flashcard from '../components/Flashcard'
import StudyProgress from '../components/StudyProgress'
import StudyCompletion from '../components/StudyCompletion'
import ErrorPage from '../components/ErrorPage'
import './StudyPage.css'

function StudyPage() {
  const { category } = useParams<{ category: string }>()
  
  const [currentIndex, setCurrentIndex] = useState(0)
  const [incorrectCards, setIncorrectCards] = useState<FlashcardType[]>([])

  const categoryCards = useMemo(() => {
    if (!isValidCategory(category)) return []
    return getFlashcardsByCategory(flashcards, category)
  }, [category])

  const currentCard = categoryCards[currentIndex]
  const isComplete = !currentCard && categoryCards.length > 0

  const handleAnswer = (isCorrect: boolean) => {
    if (!isCorrect && currentCard) {
      setIncorrectCards((prev) => [...prev, currentCard])
    }
    setCurrentIndex((prev) => prev + 1)
  }

  // Error state: invalid or empty category
  if (!isValidCategory(category) || categoryCards.length === 0) {
    return (
      <ErrorPage
        title="Category not found"
        message="The selected category does not exist or has no cards."
        backRoute={ROUTES.STUDY}
        backLabel="← Back to Categories"
      />
    )
  }

  // Completion state
  if (isComplete) {
    return (
      <StudyCompletion
        category={category}
        totalCards={categoryCards.length}
        incorrectCount={incorrectCards.length}
      />
    )
  }

  // Active study state
  const categoryLabel = CATEGORY_LABELS[category]

  return (
    <div className="study-page">
      <StudyProgress
        currentIndex={currentIndex}
        totalCards={categoryCards.length}
        categoryLabel={categoryLabel}
      />
      <Flashcard key={currentIndex} card={currentCard} onAnswer={handleAnswer} />
      <Link to={ROUTES.STUDY} className="back-button">
        ← Back to Categories
      </Link>
    </div>
  )
}

export default StudyPage

