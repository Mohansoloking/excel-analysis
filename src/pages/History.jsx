import React from 'react'
import { useSelector } from 'react-redux'

export default function History() {
  const { history } = useSelector(s => s.excel)

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">Upload History</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {history.map((h, i) => (
          <div key={i} className="glass rounded-2xl p-4">
            <div className="text-sm text-white/70">{new Date(h.date).toLocaleString()}</div>
            <div className="font-medium mt-1">{h.fileName}</div>
          </div>
        ))}
        {!history.length && <div className="text-white/70">No items yet.</div>}
      </div>
    </div>
  )
}
