import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ROUTES } from './constants/routes'
import HomePage from './pages/HomePage'
import CategorySelectionPage from './pages/CategorySelectionPage'
import StudyPage from './pages/StudyPage'
import StatsPage from './pages/StatsPage'

function App() {
  return (
    <Router>
      <Routes>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.STUDY} element={<CategorySelectionPage mode="study" />} />
        <Route path={`${ROUTES.STUDY}/:category`} element={<StudyPage />} />
        <Route path={ROUTES.QUIZ} element={<CategorySelectionPage mode="quiz" />} />
        <Route path={ROUTES.STATS} element={<StatsPage />} />
      </Routes>
    </Router>
  )
}

export default App

