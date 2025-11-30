import './StudyProgress.css'

interface StudyProgressProps {
  currentIndex: number
  totalCards: number
  categoryLabel: string
}

function StudyProgress({ currentIndex, totalCards, categoryLabel }: StudyProgressProps) {
  return (
    <div className="study-header">
      <h1>{categoryLabel}</h1>
      <p className="progress">
        Card {currentIndex + 1} of {totalCards}
      </p>
    </div>
  )
}

export default StudyProgress

