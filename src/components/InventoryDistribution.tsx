'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'

const data = [
  { name: 'Raw Materials', value: 17500, color: '#FF4500', pct: '35%' },
  { name: 'WIP', value: 10000, color: '#6b7280', pct: '20%' },
  { name: 'Finished Goods', value: 15000, color: '#d1d5db', pct: '30%' },
  { name: 'Spare Parts', value: 5000, color: '#FF8C00', pct: '10%' },
  { name: 'Returns / Defective', value: 2500, color: '#374151', pct: '5%' },
]

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload
    return (
      <div className="px-3 py-2 rounded-lg text-xs"
        style={{ background: '#1c1c1c', border: '1px solid #2a2a2a', color: '#fff' }}>
        <p className="font-medium">{d.name}</p>
        <p style={{ color: d.color }}>{d.value.toLocaleString()} units ({d.pct})</p>
      </div>
    )
  }
  return null
}

const RADIAN = Math.PI / 180
const renderCustomLabel = ({ cx, cy, midAngle, outerRadius, pct }: any) => {
  const radius = outerRadius + 18
  const x = cx + radius * Math.cos(-midAngle * RADIAN)
  const y = cy + radius * Math.sin(-midAngle * RADIAN)
  return (
    <text x={x} y={y} fill="#6b7280" fontSize={10} textAnchor="middle" dominantBaseline="central">
      {pct}
    </text>
  )
}

export default function InventoryDistribution() {
  const total = data.reduce((s, d) => s + d.value, 0)

  return (
    <div className="rounded-xl p-5 h-full transition-all duration-300 hover:shadow-lg" style={{ background: '#151515', border: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-white text-sm">Inventory Distribution by Product Category</h3>
      </div>

      <div className="flex items-center gap-6">
        {/* Donut chart */}
        <div className="relative shrink-0 hover:scale-105 transition-transform" style={{ width: 180, height: 180 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={52}
                outerRadius={78}
                paddingAngle={2}
                dataKey="value"
                labelLine={false}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} stroke="transparent" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          {/* Center label */}
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <span className="text-base font-bold text-white">{(total / 1000).toFixed(0)}k</span>
            <span className="text-[10px] text-gray-500">Total Inventory</span>
            <span className="text-[10px] text-gray-500">Units</span>
          </div>
        </div>

        {/* Table */}
        <div className="flex-1">
          <div className="flex justify-between text-xs text-gray-600 mb-2 pb-1"
            style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            <span>Product Category</span>
            <span>Units</span>
          </div>
          <div className="space-y-2.5">
            {data.map((item) => (
              <div key={item.name} className="flex items-center justify-between group cursor-pointer hover:opacity-80 transition-opacity">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full shrink-0 group-hover:scale-125 transition-transform" style={{ background: item.color }} />
                  <span className="text-xs text-gray-400">{item.name}</span>
                </div>
                <span className="text-xs font-medium text-white group-hover:text-orange-400 transition-colors">{item.value.toLocaleString()}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
