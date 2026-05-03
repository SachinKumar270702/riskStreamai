'use client'

import { useState } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart
} from 'recharts'
import { SlidersHorizontal, ChevronDown } from 'lucide-react'

const data = [
  { week: 'W1', value: 400 },
  { week: 'W2', value: 650 },
  { week: 'W3', value: 300 },
  { week: 'W4', value: 900 },
  { week: 'W5', value: 550 },
  { week: 'W6', value: 380 },
  { week: 'W7', value: 200 },
]

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="px-3 py-2 rounded-lg text-xs"
        style={{ background: '#1c1c1c', border: '1px solid #2a2a2a', color: '#fff' }}>
        <p className="text-gray-400 mb-0.5">{label}</p>
        <p className="font-semibold text-orange-400">{payload[0].value} units</p>
      </div>
    )
  }
  return null
}

export default function InventoryTrends() {
  const [period, setPeriod] = useState('Week')

  return (
    <div className="rounded-xl p-5 h-full transition-all duration-300 hover:shadow-lg" style={{ background: '#151515', border: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-white text-sm">Inventory Trends Over Week</h3>
        <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs text-gray-400 transition-all hover:text-white hover:bg-orange-500 hover:bg-opacity-10"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <SlidersHorizontal size={12} /> {period} <ChevronDown size={12} />
        </button>
      </div>

      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={data} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="inventoryGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FF4500" stopOpacity={0.3} />
              <stop offset="100%" stopColor="#FF4500" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis
            dataKey="week"
            tick={{ fill: '#4b5563', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fill: '#4b5563', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            ticks={[0, 250, 500, 750, 1000]}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#FF4500"
            strokeWidth={2.5}
            fill="url(#inventoryGradient)"
            dot={{ fill: '#FF4500', strokeWidth: 0, r: 4 }}
            activeDot={{ fill: '#FF8C00', strokeWidth: 2, stroke: '#fff', r: 6 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      <div className="mt-2 flex items-center gap-1">
        <div className="w-2 h-2 rounded-full animate-pulse-subtle" style={{ background: '#FF4500' }} />
        <span className="text-xs text-gray-600">Inventory Trends</span>
      </div>
    </div>
  )
}
