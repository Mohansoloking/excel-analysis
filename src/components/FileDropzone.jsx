import React, { useRef } from 'react'

export default function FileDropzone({ onFile }) {
  const inputRef = useRef(null)

  const handleDrop = (e) => {
    e.preventDefault()
    e.stopPropagation()
    const file = e.dataTransfer.files?.[0]
    if (file) onFile(file)
  }

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={(e) => e.preventDefault()}
      onDrop={handleDrop}
      className="cursor-pointer glass rounded-3xl p-10 border-2 border-dashed border-white/25 text-center flex flex-col items-center gap-3 hover:border-white/50 transition"
    >
      <div className="w-20 h-20 rounded-3xl gradient-brand shadow-glow grid place-items-center text-2xl font-bold">+</div>
      <p className="text-lg font-medium">Drag & drop your Excel file here</p>
      <p className="text-sm text-white/70">or click to browse (.xls, .xlsx)</p>
      <input ref={inputRef} type="file" accept=".xls,.xlsx" className="hidden" onChange={(e) => {
        const file = e.target.files?.[0]
        if (file) onFile(file)
      }}/>
    </div>
  )
}
