import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { Navbar } from './components/layout/Navbar'
import { PageWrapper } from './components/layout/PageWrapper'
import { Dashboard } from './pages/Dashboard'
import { Insights } from './pages/Insights'
import { Transactions } from './pages/Transactions'
import { useFinanceStore } from './store/useFinanceStore'

function App() {
  const hydrate = useFinanceStore((state) => state.hydrate)
  const initializeTheme = useFinanceStore((state) => state.initializeTheme)

  useEffect(() => {
    initializeTheme()
    hydrate()
  }, [hydrate, initializeTheme])

  return (
    <BrowserRouter>
      <div className="app-shell theme-shell">
        <Navbar />
        <PageWrapper>
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/insights" element={<Insights />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </PageWrapper>
      </div>
    </BrowserRouter>
  )
}

export default App
