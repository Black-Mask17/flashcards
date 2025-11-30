import { Link } from 'react-router-dom'
import './ErrorPage.css'

interface ErrorPageProps {
  title: string
  message: string
  backRoute: string
  backLabel: string
}

function ErrorPage({ title, message, backRoute, backLabel }: ErrorPageProps) {
  return (
    <div className="error-page">
      <h1>{title}</h1>
      <p>{message}</p>
      <Link to={backRoute} className="back-button">
        {backLabel}
      </Link>
    </div>
  )
}

export default ErrorPage

