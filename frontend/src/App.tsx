import { useEffect, useState } from 'react'
import { getHealth, type HealthResponse } from './api/health'
import './App.css'

function App() {
  const [health, setHealth] = useState<HealthResponse | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const controller = new AbortController()

    getHealth(controller.signal)
      .then(setHealth)
      .catch((requestError: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            requestError instanceof Error
              ? requestError.message
              : 'Unable to reach the backend.',
          )
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      })

    return () => controller.abort()
  }, [])

  return (
    <main className="app">
      <header className="app-header">
        <p className="eyebrow">Full-stack starter</p>
        <h1>NetPulse</h1>
        <p className="intro">
          React and Vite frontend connected to a FastAPI backend.
        </p>
      </header>

      <section className="status-card" aria-live="polite">
        <div>
          <h2>Backend status</h2>
          <p>
            {loading && 'Checking the API…'}
            {!loading && !error && health && `API status: ${health.status}`}
            {!loading && error && error}
          </p>
        </div>
        <span
          className={`status-indicator ${loading ? 'is-loading' : error ? 'is-error' : 'is-online'}`}
          role="status"
          aria-label={loading ? 'Checking backend' : error ? 'Backend unavailable' : 'Backend online'}
        />
      </section>
    </main>
  )
}

export default App
