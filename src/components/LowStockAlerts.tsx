'use client'

import { useState } from 'react'
import { AlertTriangle, ChevronDown } from 'lucide-react'

const alerts = [
  {
    id: 'sku-12345',
    name: 'Raw Materials',
    sku: 'SKU-12345',
    description: 'The stock level is low',
    supplier: 'Supplier: ABC Supplies Ltd.',
    currentStock: 45,
    expectedStock: 150,
    leadTime: '5 days',
  },
  {
    id: 'sku-67890',
    name: 'Spare Parts',
    sku: 'SKU-67890',
    description: 'Running below safety stock',
    supplier: 'Supplier: XYZ Components',
    currentStock: 120,
    expectedStock: 500,
    leadTime: '3 days',
  },
]

export default function LowStockAlerts() {
  const [current, setCurrent] = useState(0)
  const alert = alerts[current]

  return (
    <div className="rounded-xl p-5 h-full flex flex-col"
      style={{ background: 'linear-gradient(145deg, #1a1a1a, #151515)', border: '1px solid rgba(255,69,0,0.2)', boxShadow: '0 4px 20px rgba(255,69,0,0.08)' }}>

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <AlertTriangle size={15} style={{ color: '#FF4500' }} />
          <h3 className="font-semibold text-white text-sm">Low Stock Alerts</h3>
        </div>
        <button className="flex items-center gap-1 text-xs px-2 py-1 rounded-lg transition-colors"
          style={{ color: '#FF6B35', background: 'rgba(255,69,0,0.1)', border: '1px solid rgba(255,69,0,0.2)' }}>
          View All <ChevronDown size={11} />
        </button>
      </div>

      {/* Alert card */}
      <div className="flex-1 transition-all duration-300">
        <div className="flex items-start justify-between mb-2">
          <div>
            <h4 className="font-semibold text-sm mb-0.5 transition-colors" style={{ color: '#FF6B35' }}>{alert.name}</h4>
            <p className="text-xs text-gray-500">{alert.description}</p>
            <p className="text-xs text-gray-600 mt-0.5">{alert.supplier}</p>
          </div>
          <span className="text-xs font-mono text-gray-600 shrink-0">{alert.sku}</span>
        </div>

        {/* Stock progress */}
        <div className="mt-4 mb-4">
          <div className="flex justify-between text-xs text-gray-500 mb-1.5">
            <span>Current Stock: <strong className="text-white">{alert.currentStock} units</strong></span>
            <span>Expected Stock: <strong className="text-white">{alert.expectedStock} units</strong></span>
          </div>
          <div className="w-full h-2 rounded-full" style={{ background: 'rgba(255,255,255,0.08)' }}>
            <div className="h-2 rounded-full transition-all duration-500"
              style={{
                width: `${(alert.currentStock / alert.expectedStock) * 100}%`,
                background: 'linear-gradient(90deg, #FF4500, #FF8C00)'
              }} />
          </div>
        </div>

        {/* Lead time + reorder */}
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-500">
            Lead Time: <strong className="text-white">{alert.leadTime}</strong>
          </span>
          <button className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white transition-all hover:opacity-90 hover:shadow-md hover:scale-105 transform active:scale-95"
            style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)', boxShadow: '0 2px 10px rgba(255,69,0,0.3)' }}>
            Reorder Now
          </button>
        </div>
      </div>

      {/* Pagination dots */}
      <div className="flex items-center gap-1.5 justify-center mt-4">
        {alerts.map((_, i) => (
          <button key={i} onClick={() => setCurrent(i)}
            className="w-1.5 h-1.5 rounded-full transition-all"
            style={{ background: i === current ? '#FF4500' : 'rgba(255,255,255,0.15)' }} />
        ))}
      </div>
    </div>
  )
}
