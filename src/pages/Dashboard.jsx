import React from 'react'
import FileDropzone from '../components/FileDropzone'
import * as XLSX from 'xlsx'
import { useDispatch, useSelector } from 'react-redux'
import { setWorkbook } from '../store/slices/excelSlice'
import { Link } from 'react-router-dom'

export default function Dashboard() {
  const dispatch = useDispatch()
  const { fileName } = useSelector(s => s.excel)

  const handleFile = async(file) => {
    const data = await file.arrayBuffer()
    const wb = XLSX.read(data, { type: 'array' })
    const sheets = {}
    wb.SheetNames.forEach(name => {
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[name], { defval: null })
      sheets[name] = rows
    })
    const firstSheet = wb.SheetNames[0]
    const firstRows = sheets[firstSheet] || []
    const columns = firstRows.length ? Object.keys(firstRows[0]) : []
    dispatch(setWorkbook({
      sheets,
      firstSheetRows: firstRows,
      columns,
      fileName: file.name
    }))
  }

  return (
    <div className="space-y-6">
      <section className="rounded-3xl p-8 gradient-hero glass">
        <h2 className="text-3xl font-semibold mb-2">Dashboard</h2>
        <p className="text-white/80">Upload your Excel file and start visualizing instantly.</p>
      </section>

      <FileDropzone onFile={handleFile} />

      {fileName && (
        <div className="glass rounded-2xl p-6 flex items-center justify-between">
          <p>Loaded: <span className="font-semibold">{fileName}</span></p>
          <Link to="/chart-builder" className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 transition">
            Build Charts →
          </Link>
        </div>
      )}
    </div>
  )
}
