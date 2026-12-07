import { useEffect, useState } from 'react'
import './App.css'

type BackendStatus = 'checking' | 'online' | 'offline'

function App() {
  const [status, setStatus] = useState<BackendStatus>('checking')

  useEffect(() => {
    const controller = new AbortController()

    // Petición de ejemplo a través del proxy de Vite (/api -> http://localhost:3000).
    fetch('/api/health', { signal: controller.signal })
      .then((response) => {
        setStatus(response.ok ? 'online' : 'offline')
      })
      .catch(() => {
        setStatus('offline')
      })

    return () => controller.abort()
  }, [])

  const statusLabel: Record<BackendStatus, string> = {
    checking: 'Comprobando conexión con el backend…',
    online: 'Backend conectado',
    offline: 'Backend no disponible (modo placeholder)',
  }

  return (
    <main className="app">
      <header className="app__header">
        <h1 className="app__title">WebAristaSystems Frontend</h1>
        <p className="app__subtitle">
          Vite + React + TypeScript listo para desarrollo.
        </p>
      </header>

      <section className="app__card" aria-live="polite">
        <span className={`app__status app__status--${status}`} />
        <p className="app__message">{statusLabel[status]}</p>
        <p className="app__hint">
          Estado del entorno: compilación correcta y servidor de desarrollo
          operativo. Las rutas <code>/api</code> se redirigen a{' '}
          <code>http://localhost:3000</code>.
        </p>
      </section>
    </main>
  )
}

export default App
