import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Analysis from './pages/Analysis'

function App() {
  return (
    <div className="min-h-screen bg-ink text-slate-100">
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.12),transparent_20%),radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.08),transparent_18%)]" />
      <div className="fixed inset-0 -z-10 bg-grid bg-[size:32px_32px] opacity-10" />
      <Navbar />
      <Sidebar />
      <main className="mx-auto max-w-[1600px] px-4 pb-16 pt-24 sm:px-6 lg:ml-64 lg:px-8">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
