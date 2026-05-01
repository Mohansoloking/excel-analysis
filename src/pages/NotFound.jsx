import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="max-w-lg mx-auto text-center mt-24">
      <h1 className="text-4xl font-bold mb-2">404</h1>
      <p className="text-white/70 mb-6">We couldn't find that page.</p>
      <Link to="/" className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25">Go Home</Link>
    </div>
  )
}
