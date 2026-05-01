import React from 'react'
import { NavLink } from 'react-router-dom'
import { BarChart2, Upload, Clock } from 'lucide-react'

const linkClass = ({ isActive }) =>
  `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
    isActive ? 'bg-white/15 text-white shadow-glow' : 'hover:bg-white/10 text-white/80'
  }`

export default function Sidebar() {
  return (
    <aside className="hidden md:block w-64 shrink-0 p-4">
      <div className="glass rounded-2xl p-3">
        <NavLink to="/dashboard" className={linkClass}>
          <Upload className="w-5 h-5" /> Dashboard
        </NavLink>
        <NavLink to="/chart-builder" className={linkClass}>
          <BarChart2 className="w-5 h-5" /> Chart Builder
        </NavLink>
        <NavLink to="/history" className={linkClass}>
          <Clock className="w-5 h-5" /> History
        </NavLink>
      </div>
    </aside>
  )
}
