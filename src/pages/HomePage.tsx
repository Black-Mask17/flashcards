import { Link } from 'react-router-dom'
import { ROUTES } from '../constants/routes'
import './HomePage.css'

function HomePage() {
  return (
    <div className="home-page">
      <h1>Spanish Flashcards</h1>
      <p className="welcome-message">
        Welcome! Choose a mode to start learning Spanish vocabulary.
      </p>
      <nav className="navigation-buttons" aria-label="Main navigation">
        <Link to={ROUTES.STUDY} className="nav-button">
          📚 Study Mode
        </Link>
        <Link to={ROUTES.QUIZ} className="nav-button">
          ✏️ Quiz Mode
        </Link>
        <Link to={ROUTES.STATS} className="nav-button">
          📊 Stats Page
        </Link>
      </nav>
    </div>
  )
}

export default HomePage

