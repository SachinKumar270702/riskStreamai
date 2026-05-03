'use client'

import { useState } from 'react'
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { SlidersHorizontal, ChevronDown } from 'lucide-react'

const data = [
  { year: '2025', s1: 95, s2: 88, s3: 82, s4: 91, s5: 78 },
  { year: '2024', s1: 90, s2: 85, s3: 88, s4: 76, s5: 80 },
  { year: '2023', s1: 85, s2: 92, s3: 75, s4: 83, s5: 70 },
  { year: '2022', s1: 88, s2: 79, s3: 90, s4: 72, s5: 65 },
  { year: '2021', s1: 82, s2: 88, s3: 78, s4: 85, s5: 72 },
  { year: '2020', s1: 75, s2: 82, s3: 80, s4: 78, s5: 68 },
]

const COLORS = ['#FF4500', '#FF8C00', '#FF6B35', '#444', '#333']
const LABELS = ['Suppliers 1', 'Suppliers 2', 'Suppliers 3', 'Suppliers 4', 'Suppliers 5']
const KEYS = ['s1', 's2', 's3', 's4', 's5']

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="px-3 py-2 rounded-lg text-xs"
        style={{ background: '#1c1c1c', border: '1px solid #2a2a2a', color: '#fff' }}>
        <p className="text-gray-400 mb-1 font-medium">{label}</p>
        {payload.map((p: any) => (
          <div key={p.name} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full" style={{ background: p.fill }} />
            <span style={{ color: '#ccc' }}>{p.name}: <strong>{p.value}%</strong></span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export default function SupplierDelivery() {
  const [period, setPeriod] = useState('Year')

  return (
    <div className="rounded-xl p-5 h-full transition-all duration-300 hover:shadow-lg" style={{ background: '#151515', border: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-white text-sm">Top 5 Suppliers by On-Time Delivery</h3>
        <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-gray-400 transition-all hover:text-white hover:bg-orange-500 hover:bg-opacity-10"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <SlidersHorizontal size={12} /> {period} <ChevronDown size={12} />
        </button>
      </div>

      <ResponsiveContainer width="100%" height={210}>
        <BarChart data={data} margin={{ top: 5, right: 5, left: -25, bottom: 5 }} barSize={5} barCategoryGap="30%">
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis dataKey="year" tick={{ fill: '#4b5563', fontSize: 11 }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: '#4b5563', fontSize: 11 }} axisLine={false} tickLine={false} domain={[0, 100]}
            ticks={[0, 25, 50, 75, 100]} tickFormatter={(v) => `${v}%`} />
          <Tooltip content={<CustomTooltip />} />
          {KEYS.map((key, i) => (
            <Bar key={key} dataKey={key} name={LABELS[i]} fill={COLORS[i]}
              radius={[2, 2, 0, 0]} isAnimationActive={true} animationDuration={500} />
          ))}
        </BarChart>
      </ResponsiveContainer>

      {/* Legend */}
      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
        {LABELS.map((label, i) => (
          <div key={label} className="flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity">
            <div className="w-2.5 h-2.5 rounded-sm hover:scale-110 transition-transform" style={{ background: COLORS[i] }} />
            <span className="text-xs text-gray-500">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
