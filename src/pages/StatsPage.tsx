import { Link } from 'react-router-dom'
import './StatsPage.css'

function StatsPage() {
  return (
    <div className="stats-page">
      <h1>Statistics</h1>
      <p>Statistics tracking will be implemented in Phase 5.</p>
      <Link to="/" className="back-button">
        ← Back to Home
      </Link>
    </div>
  )
}

export default StatsPage

