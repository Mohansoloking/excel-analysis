import React, { useMemo, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { setX, setY, setType2D } from '../store/slices/chartSlice'

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js'

import { Bar, Line, Pie, Scatter } from 'react-chartjs-2'

// ✅ Register chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Tooltip,
  Legend
)

// ✅ Global dark theme
ChartJS.defaults.color = "#e5e7eb"
ChartJS.defaults.borderColor = "#374151"

// 🎨 Color palette
const COLORS = [
  '#60a5fa', '#34d399', '#fbbf24', '#f87171',
  '#a78bfa', '#f472b6', '#22d3ee'
]

export default function ChartBuilder() {
  const { columns, rows } = useSelector(s => s.excel)
  const { xKey, yKey, type2D } = useSelector(s => s.charts)
  const dispatch = useDispatch()
  const [use3D, setUse3D] = useState(false)

  // ✅ Prepare data
  const { xLabels, yValues } = useMemo(() => {
    if (!xKey || !yKey) return { xLabels: [], yValues: [] }

    const labels = rows.map(r => r[xKey])

    const vals = rows.map(r => {
      const num = Number(r[yKey])
      return isNaN(num) ? 0 : num
    })

    return { xLabels: labels, yValues: vals }
  }, [rows, xKey, yKey])

  // ✅ Chart config
  const backgroundColors = xLabels.map((_, i) => COLORS[i % COLORS.length])

  const chartData = {
    labels: xLabels,
    datasets: [
      {
        label: yKey || 'Series',
        data: yValues,
        backgroundColor:
          type2D === 'line'
            ? 'rgba(96,165,250,0.2)'
            : backgroundColors,
        borderColor: '#60a5fa',
        borderWidth: 2,
        fill: type2D === 'line',
        tension: 0.4
      }
    ]
  }

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { labels: { color: 'white' } }
    },
    scales:
      type2D !== 'pie'
        ? {
            x: { ticks: { color: 'white' } },
            y: { ticks: { color: 'white' } }
          }
        : {}
  }

  const renderChart = () => {
    switch (type2D) {
      case 'bar':
        return <Bar data={chartData} options={options} />
      case 'line':
        return <Line data={chartData} options={options} />
      case 'pie':
        return <Pie data={chartData} />
      case 'scatter':
        return (
          <Scatter
            data={{
              datasets: [
                {
                  label: yKey,
                  data: yValues.map((y, i) => ({ x: i, y })),
                  backgroundColor: '#34d399'
                }
              ]
            }}
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <section className="glass rounded-3xl p-6">
        <h2 className="text-2xl font-semibold mb-4">Chart Builder</h2>

        {!columns.length ? (
          <p className="text-white/70">Upload a file first.</p>
        ) : (
          <div className="grid md:grid-cols-4 gap-4">
            
            {/* X Axis */}
            <div>
              <label className="text-sm text-white/80">X Axis</label>
              <select
                className="w-full mt-1 px-3 py-2 rounded-xl border border-white/20"
                style={{ backgroundColor: "#1e293b", color: "white" }}
                value={xKey || ''}
                onChange={e => dispatch(setX(e.target.value))}
              >
                <option value="" disabled>Select column</option>
                {columns.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Y Axis */}
            <div>
              <label className="text-sm text-white/80">Y Axis</label>
              <select
                className="w-full mt-1 px-3 py-2 rounded-xl border border-white/20"
                style={{ backgroundColor: "#1e293b", color: "white" }}
                value={yKey || ''}
                onChange={e => dispatch(setY(e.target.value))}
              >
                                <option value="" disabled>Select column</option>
                {columns.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>

            {/* Chart Type */}
            <div>
              <label className="text-sm text-white/80">Chart Type</label>
              <select
                className="w-full mt-1 px-3 py-2 rounded-xl border border-white/20"
                style={{ backgroundColor: "#1e293b", color: "white" }}
                value={type2D}
                onChange={e => dispatch(setType2D(e.target.value))}
              >
                <option value="bar">Bar</option>
                <option value="line">Line</option>
                <option value="pie">Pie</option>
                <option value="scatter">Scatter</option>
              </select>
            </div>

            {/* 3D Toggle */}
            <div className="flex items-end">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={use3D}
                  onChange={() => setUse3D(v => !v)}
                />
                <span>Show 3D</span>
              </label>
            </div>
          </div>
        )}
      </section>

      {/* Charts */}
      {xLabels.length ? (
        <div className="grid lg:grid-cols-2 gap-6">
          
          {/* 2D Chart */}
          <div className="glass rounded-3xl p-6 h-[400px]">
            <h3 className="mb-4 font-medium">2D Preview</h3>
            {renderChart()}
          </div>

          {/* 3D Placeholder */}
          {use3D && (
            <div className="glass rounded-3xl p-6 flex items-center justify-center h-[400px]">
              <p className="text-white/60">
                3D chart coming soon 🚀
              </p>
            </div>
          )}
        </div>
      ) : (
        <div className="text-white/70">
          Select X and Y to render charts.
        </div>
      )}
    </div>
  )
}