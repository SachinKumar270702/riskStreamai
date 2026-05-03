'use client'

import { useState } from 'react'
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, ReferenceLine, ReferenceDot
} from 'recharts'
import { type Supplier, getRiskColor } from '@/lib/supplierData'

const WINDOWS = [30, 60, 90] as const
type Window = typeof WINDOWS[number]

const CustomTooltip = ({ active, payload, label, events }: any) => {
  if (!active || !payload?.length) return null
  const score = payload[0]?.value as number
  const risk = score >= 70 ? getRiskColor('critical') : score >= 45 ? getRiskColor('high') : getRiskColor('low')
  const evt = events?.find((e: any) => e.date === label)
  return (
    <div className="rounded-lg p-3 text-xs"
      style={{ background: 'var(--bg-card-2)', border: `1px solid ${risk.border}`, minWidth: 180 }}>
      <div className="text-gray-400 mb-1 font-medium">{label}</div>
      <div className="flex items-center justify-between gap-4">
        <span className="text-gray-500">Risk Score</span>
        <span className="font-bold text-lg" style={{ color: risk.color }}>{score}</span>
      </div>
      {evt && (
        <div className="mt-2 pt-2 border-t border-white border-opacity-10">
          <div className="flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: getRiskColor(evt.severity).color }} />
            <span className="text-[11px] text-gray-300 font-medium">{evt.event}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default function RiskTimeline({ supplier }: { supplier: Supplier }) {
  const [window, setWindow] = useState<Window>(30)
  const risk = getRiskColor(supplier.riskLevel)

  // Trim data to window
  const data = supplier.timeline.slice(-window)
  const events = data.filter(d => d.event)

  const minScore = Math.min(...data.map(d => d.score))
  const maxScore = Math.max(...data.map(d => d.score))
  const avgScore = Math.round(data.reduce((s, d) => s + d.score, 0) / data.length)
  const trend = data[data.length - 1].score - data[0].score

  return (
    <div className="rounded-xl p-5 flex flex-col gap-4 transition-all duration-300"
      style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Risk Timeline</h3>
          <p className="text-[11px] text-gray-500 mt-0.5">Historical score — see when risk spiked and why</p>
        </div>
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

      {/* Stat row */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { label: 'Current', value: supplier.overallScore, color: risk.color },
          { label: `${window}D Avg`, value: avgScore, color: '#9ca3af' },
          { label: 'Peak', value: maxScore, color: '#ef4444' },
          { label: 'Low', value: minScore, color: '#22c55e' },
        ].map(s => (
          <div key={s.label} className="text-center p-2 rounded-lg"
            style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="text-base font-bold" style={{ color: s.color }}>{s.value}</div>
            <div className="text-[10px] text-gray-600">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Chart */}
      <div style={{ height: 220 }}>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 12, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id={`timeline-gradient-${supplier.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={risk.color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={risk.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
            <XAxis dataKey="date" tick={{ fill: '#4b5563', fontSize: 10 }} tickLine={false} axisLine={false}
              interval="preserveStartEnd" />
            <YAxis domain={[Math.max(0, minScore - 15), Math.min(100, maxScore + 10)]}
              tick={{ fill: '#4b5563', fontSize: 10 }} tickLine={false} axisLine={false} />
            <Tooltip content={<CustomTooltip events={events} />} />

            {/* Risk bands */}
            <ReferenceLine y={70} stroke="rgba(239,68,68,0.2)" strokeDasharray="4 4"
              label={{ value: 'HIGH', position: 'right', fill: '#ef444480', fontSize: 9 }} />
            <ReferenceLine y={45} stroke="rgba(249,115,22,0.15)" strokeDasharray="4 4"
              label={{ value: 'MED', position: 'right', fill: '#f9731680', fontSize: 9 }} />

            {/* Main area */}
            <Area type="monotone" dataKey="score" stroke={risk.color} strokeWidth={2.5} dot={false}
              activeDot={{ r: 5, fill: risk.color, stroke: '#0a0a0a', strokeWidth: 2 }}
              fill={`url(#timeline-gradient-${supplier.id})`} />

            {/* Event markers */}
            {events.map((evt, i) => (
              <ReferenceDot key={i} x={evt.date} y={evt.score}
                r={5} fill={getRiskColor(evt.severity ?? 'medium').color}
                stroke="#0a0a0a" strokeWidth={2} />
            ))}
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Spike events legend */}
      {events.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-[10px] text-gray-600 uppercase tracking-wide font-medium">Risk Spike Events</p>
          {events.map((evt, i) => {
            const evtRisk = getRiskColor(evt.severity ?? 'medium')
            return (
              <div key={i} className="flex items-center gap-2.5 p-2 rounded-lg"
                style={{ background: `${evtRisk.color}08`, border: `1px solid ${evtRisk.border}` }}>
                <div className="w-2 h-2 rounded-full shrink-0" style={{ background: evtRisk.color }} />
                <span className="text-[10px] font-medium text-gray-400">{evt.date}</span>
                <span className="text-[10px] text-gray-300 flex-1">{evt.event}</span>
                <span className="text-[9px] font-bold" style={{ color: evtRisk.color }}>
                  Score: {evt.score}
                </span>
              </div>
            )
          })}
        </div>
      )}

      {/* Trend summary */}
      <div className="flex items-center justify-between pt-2"
        style={{ borderTop: '1px solid var(--border-2)' }}>
        <span className="text-[11px] text-gray-500">
          {window}D trend:
          <span className={`ml-1.5 font-semibold ${trend > 0 ? 'text-red-400' : trend < 0 ? 'text-green-400' : 'text-gray-400'}`}>
            {trend > 0 ? `▲ +${trend}` : trend < 0 ? `▼ ${trend}` : '→ Stable'}
          </span>
        </span>
        <span className="text-[10px] text-gray-600">Dots = spike events</span>
      </div>
    </div>
  )
}
