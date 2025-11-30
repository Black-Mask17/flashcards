import { Link } from 'react-router-dom'
import { categories } from '../data/flashcards'
import { CATEGORY_LABELS } from '../constants/categories'
import { ROUTES } from '../constants/routes'
import './CategorySelectionPage.css'

interface CategorySelectionPageProps {
  mode: 'study' | 'quiz'
}

function CategorySelectionPage({ mode }: CategorySelectionPageProps) {
  const modeLabel = mode === 'study' ? 'Study Mode' : 'Quiz Mode'
  const actionVerb = mode === 'study' ? 'study' : 'quiz'

  const getCategoryRoute = (category: string) => {
    return mode === 'study'
      ? ROUTES.STUDY_CATEGORY(category)
      : ROUTES.QUIZ_CATEGORY(category)
  }

  return (
    <div className="category-selection-page">
      <h1>{modeLabel}</h1>
      <p>Select a category to {actionVerb}:</p>
      <div className="category-buttons">
        {categories.map((category) => (
          <Link
            key={category}
            to={getCategoryRoute(category)}
            className="category-button"
          >
            {CATEGORY_LABELS[category]}
          </Link>
        ))}
      </div>
      <Link to={ROUTES.HOME} className="back-button">
        ← Back to Home
      </Link>
    </div>
  )
}

export default CategorySelectionPage

