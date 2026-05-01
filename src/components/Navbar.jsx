import React from 'react'
import { Link } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { logout } from '../store/slices/authSlice'
import { Sparkles, LogOut } from 'lucide-react'

export default function Navbar() {
  const { token } = useSelector(s => s.auth)
  const dispatch = useDispatch()

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-slate-900/60 backdrop-blur">
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl gradient-brand shadow-glow grid place-items-center">
            <Sparkles className="w-5 h-5" />
          </div>
          <span className="font-semibold tracking-wide">Excel Analytics</span>
        </Link>
        <nav className="flex items-center gap-3">
          {token ? (
            <button
              onClick={() => dispatch(logout())}
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 transition shadow-glow flex items-center gap-2"
            >
              <LogOut className="w-4 h-4" /> Logout
            </button>
          ) : null}
        </nav>
      </div>
    </header>
  )
}
