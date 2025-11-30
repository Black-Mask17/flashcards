import { Link } from 'react-router-dom'
import { categories } from '../data/flashcards'
import './CategorySelectionPage.css'

interface CategorySelectionPageProps {
  mode: 'study' | 'quiz'
}

function CategorySelectionPage({ mode }: CategorySelectionPageProps) {
  const categoryLabels: Record<string, string> = {
    animals: 'Animals',
    food: 'Food',
    verbs: 'Verbs'
  }

  return (
    <div className="category-selection-page">
      <h1>{mode === 'study' ? 'Study Mode' : 'Quiz Mode'}</h1>
      <p>Select a category to {mode === 'study' ? 'study' : 'quiz'}:</p>
      <div className="category-buttons">
        {categories.map((category) => (
          <Link
            key={category}
            to={`/${mode}/${category}`}
            className="category-button"
          >
            {categoryLabels[category]}
          </Link>
        ))}
      </div>
      <Link to="/" className="back-button">
        ← Back to Home
      </Link>
    </div>
  )
}

export default CategorySelectionPage

