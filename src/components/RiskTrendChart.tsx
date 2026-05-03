'use client'

import { useState } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, ReferenceLine, Area, AreaChart
} from 'recharts'

const generateRiskData = (baseline: number, volatility: number, days: number) => {
  const data = []
  let score = baseline
  for (let i = days; i >= 0; i--) {
    score = Math.max(10, Math.min(95, score + (Math.random() - 0.48) * volatility))
    const date = new Date()
    date.setDate(date.getDate() - i)
    data.push({
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      score: Math.round(score),
    })
  }
  return data
}

const supplierProfiles = [
  { id: 'shenzen', label: 'ShenZhen Components', color: '#ef4444', baseline: 75, volatility: 8 },
  { id: 'brazilmet', label: 'BrazilMet S.A.', color: '#f97316', baseline: 65, volatility: 10 },
  { id: 'euroSup', label: 'EuroSup GmbH', color: '#22c55e', baseline: 30, volatility: 5 },
  { id: 'apex', label: 'Apex Textiles', color: '#eab308', baseline: 55, volatility: 7 },
]

const WINDOWS = [30, 60, 90] as const
type Window = typeof WINDOWS[number]

// Pre-generate data for all windows and suppliers
const allData: Record<Window, { date: string; [key: string]: string | number }[]> = {
  30: [], 60: [], 90: []
}

WINDOWS.forEach(window => {
  const datasets = supplierProfiles.map(s => generateRiskData(s.baseline, s.volatility, window))
  const length = datasets[0].length
  for (let i = 0; i < length; i++) {
    const entry: { date: string; [key: string]: string | number } = { date: datasets[0][i].date }
    supplierProfiles.forEach((s, idx) => {
      entry[s.id] = datasets[idx][i].score
    })
    allData[window].push(entry)
  }
})

// Reduce density for 60/90 day charts
function sampleData(data: typeof allData[30], every: number) {
  return data.filter((_, i) => i === 0 || i === data.length - 1 || i % every === 0)
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null
  return (
    <div className="custom-tooltip text-xs" style={{ minWidth: 160 }}>
      <div className="text-gray-400 mb-2 font-medium">{label}</div>
      {payload.map((entry: any) => {
        const profile = supplierProfiles.find(s => s.id === entry.dataKey)
        const score = entry.value as number
        const level = score >= 70 ? 'HIGH' : score >= 45 ? 'MED' : 'LOW'
        return (
          <div key={entry.dataKey} className="flex items-center justify-between gap-3 mb-1">
            <div className="flex items-center gap-1.5">
              <div className="w-2 h-2 rounded-full" style={{ background: entry.color }} />
              <span className="text-gray-400 truncate max-w-[110px]">{profile?.label.split(' ')[0]}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold" style={{ color: entry.color }}>{score}</span>
              <span className="text-[9px] px-1 rounded" style={{
                background: score >= 70 ? 'rgba(239,68,68,0.15)' : score >= 45 ? 'rgba(249,115,22,0.15)' : 'rgba(34,197,94,0.15)',
                color: score >= 70 ? '#ef4444' : score >= 45 ? '#f97316' : '#22c55e',
              }}>{level}</span>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default function RiskTrendChart() {
  const [window, setWindow] = useState<Window>(30)
  const [activeSuppliers, setActiveSuppliers] = useState<Set<string>>(
    new Set(supplierProfiles.map(s => s.id))
  )

  const toggleSupplier = (id: string) => {
    setActiveSuppliers(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        if (next.size > 1) next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
  }

  const displayData = window === 30
    ? allData[30]
    : window === 60
      ? sampleData(allData[60], 3)
      : sampleData(allData[90], 5)

  return (
    <div className="rounded-xl p-5 h-full flex flex-col transition-all duration-300"
      style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Risk Trend Chart</h3>
          <p className="text-[11px] text-gray-500 mt-0.5">Risk score history per supplier</p>
        </div>
        {/* Window selector */}
        <div className="flex items-center gap-1 p-0.5 rounded-lg"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border)' }}>
          {WINDOWS.map(w => (
            <button key={w} onClick={() => setWindow(w)}
              className="text-xs px-3 py-1.5 rounded-md font-medium transition-all"
              style={{
                background: window === w ? 'linear-gradient(135deg, #FF4500, #FF8C00)' : 'transparent',
                color: window === w ? '#fff' : '#6b7280',
              }}>
              {w}D
            </button>
          ))}
        </div>
      </div>

      {/* Supplier toggles */}
      <div className="flex flex-wrap gap-2 mb-4">
        {supplierProfiles.map(s => {
          const isActive = activeSuppliers.has(s.id)
          return (
            <button key={s.id} onClick={() => toggleSupplier(s.id)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-medium transition-all"
              style={{
                background: isActive ? s.color + '20' : 'rgba(255,255,255,0.03)',
                border: `1px solid ${isActive ? s.color + '50' : 'rgba(255,255,255,0.07)'}`,
                color: isActive ? s.color : '#4b5563',
                opacity: isActive ? 1 : 0.5,
              }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: isActive ? s.color : '#4b5563' }} />
              {s.label.split(' ')[0]}
            </button>
          )
        })}
      </div>

      {/* Chart */}
      <div className="flex-1" style={{ minHeight: 200 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={displayData} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
            <defs>
              {supplierProfiles.map(s => (
                <linearGradient key={s.id} id={`gradient-${s.id}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={s.color} stopOpacity={0.2} />
                  <stop offset="95%" stopColor={s.color} stopOpacity={0} />
                </linearGradient>
              ))}
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis
              dataKey="date"
              tick={{ fill: '#4b5563', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              interval="preserveStartEnd"
            />
            <YAxis
              domain={[0, 100]}
              tick={{ fill: '#4b5563', fontSize: 10 }}
              tickLine={false}
              axisLine={false}
              ticks={[0, 25, 50, 75, 100]}
            />
            <Tooltip content={<CustomTooltip />} />
            {/* Risk bands */}
            <ReferenceLine y={70} stroke="rgba(239,68,68,0.2)" strokeDasharray="4 4"
              label={{ value: 'HIGH', position: 'right', fill: '#ef4444', fontSize: 9 }} />
            <ReferenceLine y={45} stroke="rgba(249,115,22,0.2)" strokeDasharray="4 4"
              label={{ value: 'MED', position: 'right', fill: '#f97316', fontSize: 9 }} />
            {supplierProfiles.map(s => (
              activeSuppliers.has(s.id) && (
                <Area
                  key={s.id}
                  type="monotone"
                  dataKey={s.id}
                  stroke={s.color}
                  strokeWidth={2}
                  dot={false}
                  activeDot={{ r: 4, fill: s.color, stroke: '#0a0a0a', strokeWidth: 2 }}
                  fill={`url(#gradient-${s.id})`}
                  name={s.label}
                  connectNulls
                />
              )
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Summary stats */}
      <div className="grid grid-cols-3 gap-2 mt-4 pt-3" style={{ borderTop: '1px solid var(--border-2)' }}>
        {[
          { label: 'Avg Score (30D)', value: '59', color: '#f97316' },
          { label: 'Peak Risk', value: '81', color: '#ef4444' },
          { label: 'Lowest Risk', value: '22', color: '#22c55e' },
        ].map(stat => (
          <div key={stat.label} className="text-center p-2 rounded-lg"
            style={{ background: 'rgba(255,255,255,0.025)' }}>
            <div className="text-sm font-bold" style={{ color: stat.color }}>{stat.value}</div>
            <div className="text-[10px] text-gray-600">{stat.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
