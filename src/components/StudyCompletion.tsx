import { Link } from 'react-router-dom'
import { CATEGORY_LABELS } from '../constants/categories'
import { ROUTES } from '../constants/routes'
import '../pages/StudyPage.css'
import './StudyCompletion.css'

interface StudyCompletionProps {
  category: string
  totalCards: number
  incorrectCount: number
}

function StudyCompletion({
  category,
  totalCards,
  incorrectCount,
}: StudyCompletionProps) {
  const categoryLabel = CATEGORY_LABELS[category as keyof typeof CATEGORY_LABELS] || category

  return (
    <div className="study-page">
      <div className="study-complete">
        <h1>Study Complete! 🎉</h1>
        <p>
          You've reviewed all {totalCards} card{totalCards !== 1 ? 's' : ''} in {categoryLabel}.
        </p>
        {incorrectCount > 0 && (
          <div className="incorrect-summary">
            <p>You got {incorrectCount} card{incorrectCount !== 1 ? 's' : ''} wrong.</p>
          </div>
        )}
        <div className="study-actions">
          <Link to={ROUTES.STUDY} className="action-button">
            Choose Another Category
          </Link>
          <Link to={ROUTES.HOME} className="action-button">
            Back to Home
          </Link>
        </div>
      </div>
    </div>
  )
}

export default StudyCompletion

