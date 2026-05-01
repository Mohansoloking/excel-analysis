import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { loginSuccess } from '../store/slices/authSlice'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()

  const onSubmit = (e) => {
    e.preventDefault()
    // Fake login
    dispatch(loginSuccess('demo-jwt-token'))
  }

  return (
    <div className="max-w-md mx-auto mt-16 glass p-8 rounded-3xl">
      <h1 className="text-2xl font-semibold mb-6">Welcome back 👋</h1>
      <form className="space-y-4" onSubmit={onSubmit}>
        <div>
          <label className="text-sm text-white/80">Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} required
            className="w-full mt-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 outline-none"
            placeholder="you@example.com" />
        </div>
        <div>
          <label className="text-sm text-white/80">Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} required
            className="w-full mt-1 px-4 py-3 rounded-xl bg-white/10 border border-white/20 outline-none"
            placeholder="••••••••" />
        </div>
        <button
          type="submit"
          className="w-full py-3 rounded-xl gradient-brand shadow-glow font-medium"
        >
          Sign in
        </button>
      </form>
    </div>
  )
}
