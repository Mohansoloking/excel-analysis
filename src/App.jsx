import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import LoginPage from './pages/LoginPage'
import Dashboard from './pages/Dashboard'
import ChartBuilder from './pages/ChartBuilder'
import History from './pages/History'
import NotFound from './pages/NotFound'
import { useSelector } from 'react-redux'

export default function App() {
  const { token } = useSelector(s => s.auth)

  return (
    <div className="min-h-screen bg-slate-900 bg-mesh text-white">
      <Navbar />
      <div className="flex">
        {token && <Sidebar />}
        <main className="flex-1 p-4 md:p-8">
          <Routes>
            <Route path="/" element={ token ? <Navigate to="/dashboard" /> : <LoginPage /> } />
            <Route path="/dashboard" element={ token ? <Dashboard /> : <Navigate to="/" /> } />
            <Route path="/chart-builder" element={ token ? <ChartBuilder /> : <Navigate to="/" /> } />
            <Route path="/history" element={ token ? <History /> : <Navigate to="/" /> } />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
