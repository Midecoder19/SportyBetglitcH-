import { Suspense, lazy } from 'react'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import './App.css'

// Lazy load the form component
const BalanceAdderForm = lazy(() => import('./components/BalanceAdderForm'))

function App() {
  return (
    <div className="app-container">
      <Header />
      <main className="main-content">
        <Suspense fallback={<div className="loading-skeleton">Loading form...</div>}>
          <BalanceAdderForm />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}

export default App
