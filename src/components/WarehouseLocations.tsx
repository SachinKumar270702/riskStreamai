'use client'

import { useState } from 'react'
import { Globe, ChevronDown } from 'lucide-react'

// Simplified world map SVG paths for key regions
// Using a simplified world map with highlighted countries
export default function WarehouseLocations() {
  const [region, setRegion] = useState('USA')

  const locations = [
    { name: 'New York', x: 22, y: 33 },
    { name: 'Los Angeles', x: 11, y: 36 },
    { name: 'Chicago', x: 20, y: 30 },
    { name: 'Houston', x: 17, y: 40 },
    { name: 'Seattle', x: 9, y: 25 },
    { name: 'Miami', x: 23, y: 43 },
  ]

  return (
    <div className="rounded-xl p-5 h-full flex flex-col transition-all duration-300 hover:shadow-lg"
      style={{ background: '#151515', border: '1px solid rgba(255,255,255,0.07)' }}>

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-white text-sm">Warehouse Locations</h3>
        <button className="flex items-center gap-1 text-xs px-2.5 py-1.5 rounded-lg text-gray-300 transition-all hover:text-white hover:bg-orange-500 hover:bg-opacity-10"
          style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
          <Globe size={11} className="text-gray-500" /> {region} <ChevronDown size={11} className="text-gray-500" />
        </button>
      </div>

      {/* Map */}
      <div className="flex-1 relative rounded-lg overflow-hidden transition-all hover:border-orange-500 hover:border-opacity-30"
        style={{ background: '#1a1a1a', minHeight: 160, border: '1px solid transparent' }}>
        <svg viewBox="0 0 960 500" className="w-full h-full" style={{ opacity: 0.9 }}>
          {/* Simple world map using basic country shapes */}
          {/* North America */}
          <path d="M 60 80 L 200 70 L 260 100 L 280 160 L 250 200 L 200 220 L 160 240 L 130 260 L 100 250 L 70 220 L 50 180 L 40 140 Z"
            fill="#FF4500" opacity="0.7" />
          {/* USA highlight */}
          <path d="M 80 140 L 240 130 L 260 160 L 240 200 L 190 210 L 140 200 L 100 190 L 75 170 Z"
            fill="#FF6B35" opacity="0.9" />

          {/* South America */}
          <path d="M 180 260 L 250 250 L 280 300 L 270 380 L 230 420 L 190 410 L 170 370 L 160 320 Z"
            fill="#2a2a2a" />

          {/* Europe */}
          <path d="M 390 60 L 490 50 L 520 90 L 500 130 L 460 140 L 410 130 L 390 100 Z"
            fill="#2a2a2a" />

          {/* Africa */}
          <path d="M 420 150 L 500 140 L 540 180 L 540 300 L 510 360 L 470 370 L 430 340 L 400 280 L 400 200 Z"
            fill="#2a2a2a" />

          {/* Asia */}
          <path d="M 520 50 L 750 40 L 820 80 L 800 160 L 750 180 L 680 160 L 620 170 L 570 150 L 530 120 Z"
            fill="#333333" />
          {/* China highlight */}
          <path d="M 620 80 L 720 70 L 760 110 L 740 150 L 680 160 L 630 140 L 610 110 Z"
            fill="#FF4500" opacity="0.5" />

          {/* Australia */}
          <path d="M 720 280 L 820 270 L 850 320 L 830 370 L 770 380 L 720 350 L 700 310 Z"
            fill="#FF4500" opacity="0.4" />

          {/* Warehouse dots on USA */}
          {locations.map((loc, i) => {
            const cx = loc.x * 8 + 65
            const cy = loc.y * 5 + 20
            return (
              <g key={i} className="hover:opacity-100" style={{ opacity: 0.8, transition: 'opacity 0.3s' }}>
                <circle cx={cx} cy={cy} r={6} fill="#FF4500" opacity="0.3">
                  <animate attributeName="r" values="5;9;5" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx={cx} cy={cy} r={3} fill="#FF6B35" />
              </g>
            )
          })}
        </svg>

        {/* Legend */}
        <div className="absolute bottom-2 left-2 flex items-center gap-2">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse-subtle" />
            <span className="text-xs text-gray-500">Active</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full" style={{ background: '#333' }} />
            <span className="text-xs text-gray-500">Region</span>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-2 mt-3">
        {[
          { label: 'Active Warehouses', value: '6' },
          { label: 'Countries', value: '12' },
          { label: 'Capacity', value: '87%' },
        ].map((stat) => (
          <div key={stat.label} className="text-center p-2 rounded-lg transition-all hover:bg-orange-500 hover:bg-opacity-10" style={{ background: 'rgba(255,255,255,0.03)' }}>
            <p className="text-sm font-bold text-white">{stat.value}</p>
            <p className="text-[10px] text-gray-600">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
