import React, { useRef } from 'react'
import {
  Chart as ChartJS, CategoryScale, LinearScale, BarElement, PointElement, LineElement,
  ArcElement, Tooltip, Legend
} from 'chart.js'
import { Bar, Line, Pie, Scatter } from 'react-chartjs-2'
import ChartDataLabels from 'chartjs-plugin-datalabels'

ChartJS.register(
  CategoryScale, LinearScale, BarElement, PointElement, LineElement,
  ArcElement, Tooltip, Legend, ChartDataLabels
)

export default function Chart2D({ type='bar', xLabels=[], yValues=[], label='Series' }) {
  const ref = useRef(null)

  const downloadChart = () => {
    const chart = ref.current
    if (!chart) return

    const url = chart.toBase64Image()
    const link = document.createElement('a')
    link.href = url
    link.download = 'chart.png'
    link.click()
  }

  const data = {
    labels: xLabels,
    datasets: [
      {
        label,
        data: yValues,
        borderWidth: 2,
        fill: false,
        backgroundColor: 'rgba(99,102,241,0.6)',
      }
    ]
  }

  const options = {
    responsive: true,
    plugins: {
      legend: { labels: { color: '#fff' } },
      datalabels: {
        color: '#ffffff',
        anchor: 'end',
        align: 'top',
        font: { weight: 'bold', size: 12 },
        formatter: (value) => value
      }
    },
    scales: type !== 'pie' ? {
      x: { ticks: { color: '#cbd5e1' } },
      y: { ticks: { color: '#cbd5e1' } }
    } : undefined
  }

  let chartElement

  if (type === 'line') chartElement = <Line ref={ref} data={data} options={options} />
  else if (type === 'pie') chartElement = <Pie ref={ref} data={data} options={options} />
  else if (type === 'scatter') {
    const scatterData = {
      datasets: [
        {
          label,
          data: xLabels.map((x, i) => ({ x, y: yValues[i] })),
        }
      ]
    }
    chartElement = <Scatter ref={ref} data={scatterData} options={options} />
  } else {
    chartElement = <Bar ref={ref} data={data} options={options} />
  }

  return (
    <div className="flex flex-col items-center gap-3">
      {chartElement}
      <button
        onClick={downloadChart}
        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-white shadow"
      >
        Download Chart
      </button>
    </div>
  )
}
