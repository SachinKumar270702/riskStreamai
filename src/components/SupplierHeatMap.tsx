'use client'

import { useState } from 'react'
import { MapPin, X, ExternalLink } from 'lucide-react'
import { useRouter } from 'next/navigation'

type RiskLevel = 'critical' | 'warning' | 'safe'

interface Supplier {
  id: string
  name: string
  country: string
  cx: number
  cy: number
  risk: RiskLevel
  score: number
  category: string
  flag: string
}

const suppliers: Supplier[] = [
  { id: 's1', name: 'TechCore Manufacturing', country: 'USA', cx: 152, cy: 148, risk: 'warning', score: 58, category: 'Electronics', flag: '🇺🇸' },
  { id: 's2', name: 'ShenZhen Components', country: 'China', cx: 700, cy: 152, risk: 'critical', score: 81, category: 'Semiconductors', flag: '🇨🇳' },
  { id: 's3', name: 'EuroSup GmbH', country: 'Germany', cx: 455, cy: 120, risk: 'safe', score: 27, category: 'Auto Parts', flag: '🇩🇪' },
  { id: 's4', name: 'Apex Textiles', country: 'India', cx: 618, cy: 190, risk: 'warning', score: 61, category: 'Textiles', flag: '🇮🇳' },
  { id: 's5', name: 'NipponTech Co.', country: 'Japan', cx: 762, cy: 148, risk: 'safe', score: 32, category: 'Robotics', flag: '🇯🇵' },
  { id: 's6', name: 'BrazilMet S.A.', country: 'Brazil', cx: 248, cy: 300, risk: 'critical', score: 76, category: 'Raw Materials', flag: '🇧🇷' },
  { id: 's7', name: 'SA Mining Corp', country: 'South Africa', cx: 495, cy: 310, risk: 'warning', score: 55, category: 'Mining', flag: '🇿🇦' },
  { id: 's8', name: 'AusParts Ltd', country: 'Australia', cx: 762, cy: 330, risk: 'safe', score: 29, category: 'Components', flag: '🇦🇺' },
  { id: 's9', name: 'MexiCo Logistics', country: 'Mexico', cx: 128, cy: 178, risk: 'warning', score: 50, category: 'Logistics', flag: '🇲🇽' },
  { id: 's10', name: 'KoreSemi Inc.', country: 'South Korea', cx: 745, cy: 152, risk: 'critical', score: 74, category: 'Semiconductors', flag: '🇰🇷' },
]

const riskColors: Record<RiskLevel, { dot: string; ring: string; label: string; text: string }> = {
  critical: { dot: '#ef4444', ring: 'rgba(239,68,68,0.3)', label: 'Critical', text: 'text-red-400' },
  warning: { dot: '#f59e0b', ring: 'rgba(245,158,11,0.3)', label: 'Medium', text: 'text-amber-400' },
  safe: { dot: '#22c55e', ring: 'rgba(34,197,94,0.3)', label: 'Low', text: 'text-green-400' },
}

const riskFilter: RiskLevel[] = ['critical', 'warning', 'safe']

export default function SupplierHeatMap() {
  const [selected, setSelected] = useState<Supplier | null>(null)
  const [filter, setFilter] = useState<RiskLevel | 'all'>('all')
  const router = useRouter()

  const filtered = filter === 'all' ? suppliers : suppliers.filter(s => s.risk === filter)

  const counts = {
    critical: suppliers.filter(s => s.risk === 'critical').length,
    warning: suppliers.filter(s => s.risk === 'warning').length,
    safe: suppliers.filter(s => s.risk === 'safe').length,
  }

  return (
    <div className="rounded-xl p-5 h-full flex flex-col transition-all duration-300"
      style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Supplier Heat Map</h3>
          <p className="text-[11px] text-gray-500 mt-0.5">{suppliers.length} suppliers globally tracked</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button onClick={() => setFilter('all')}
            className="text-[10px] px-2 py-1 rounded-md font-medium transition-all"
            style={{
              background: filter === 'all' ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)',
              color: filter === 'all' ? '#fff' : '#6b7280',
              border: '1px solid var(--border-input)',
            }}>All</button>
          {riskFilter.map(r => (
            <button key={r} onClick={() => setFilter(r)}
              className="text-[10px] px-2 py-1 rounded-md font-medium transition-all capitalize"
              style={{
                background: filter === r ? riskColors[r].ring : 'rgba(255,255,255,0.04)',
                color: filter === r ? riskColors[r].dot : '#6b7280',
                border: `1px solid ${filter === r ? riskColors[r].dot + '40' : 'rgba(255,255,255,0.08)'}`,
              }}>
              {riskColors[r].label}
            </button>
          ))}
        </div>
      </div>

      {/* Legend counts */}
      <div className="grid grid-cols-3 gap-2 mb-4">
        {(Object.entries(counts) as [RiskLevel, number][]).map(([level, count]) => (
          <div key={level} className="flex items-center gap-2 p-2 rounded-lg"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="w-2 h-2 rounded-full" style={{ background: riskColors[level].dot }} />
            <div>
              <div className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{count}</div>
              <div className="text-[10px]" style={{ color: riskColors[level].dot }}>{riskColors[level].label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Map */}
      <div className="flex-1 relative rounded-lg overflow-hidden"
        style={{ background: 'var(--bg-card)', border: '1px solid rgba(255,255,255,0.05)', minHeight: 200 }}>
        <svg viewBox="0 0 960 500" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          {/* Ocean background */}
          <rect width="960" height="500" fill="#0d1117" />

          {/* --- Continents (simplified) --- */}
          {/* North America */}
          <path d="M 55 60 L 100 55 L 145 60 L 175 75 L 200 90 L 220 110 L 225 135 L 215 160 L 195 185 L 175 210 L 150 230 L 120 240 L 95 235 L 70 220 L 50 200 L 38 175 L 35 145 L 40 115 L 48 85 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="1" />
          {/* Greenland */}
          <path d="M 185 25 L 220 20 L 245 35 L 240 60 L 215 70 L 188 60 L 178 42 Z"
            fill="#1a2530" stroke="#2a3a4a" strokeWidth="0.5" />
          {/* Central America */}
          <path d="M 145 230 L 165 238 L 168 255 L 158 265 L 148 258 L 140 245 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="1" />

          {/* South America */}
          <path d="M 190 268 L 225 258 L 260 268 L 280 295 L 290 330 L 285 365 L 270 395 L 245 415 L 215 420 L 190 408 L 170 385 L 158 350 L 155 315 L 160 285 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="1" />

          {/* Europe */}
          <path d="M 400 60 L 440 52 L 480 55 L 510 65 L 520 85 L 510 105 L 490 115 L 465 118 L 440 112 L 420 100 L 405 80 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="1" />
          {/* Scandanavia */}
          <path d="M 435 40 L 455 28 L 475 32 L 482 50 L 468 56 L 448 55 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="0.5" />
          {/* UK */}
          <path d="M 390 62 L 402 58 L 408 68 L 398 78 L 387 72 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="0.5" />

          {/* Africa */}
          <path d="M 420 135 L 470 128 L 515 140 L 535 170 L 542 210 L 538 255 L 525 300 L 505 335 L 475 355 L 448 358 L 418 345 L 398 312 L 385 268 L 382 225 L 388 185 L 400 158 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="1" />
          {/* Madagascar */}
          <path d="M 548 278 L 558 268 L 566 278 L 562 298 L 550 298 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="0.5" />

          {/* Middle East */}
          <path d="M 525 120 L 570 115 L 590 128 L 588 148 L 568 158 L 545 155 L 525 140 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="1" />

          {/* Asia */}
          <path d="M 570 45 L 640 38 L 720 40 L 790 48 L 840 62 L 870 80 L 875 108 L 850 130 L 815 145 L 780 158 L 740 165 L 700 168 L 665 162 L 628 155 L 595 148 L 570 135 L 552 118 L 548 95 L 555 70 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="1" />
          {/* Indian subcontinent */}
          <path d="M 600 158 L 640 155 L 658 172 L 655 200 L 638 215 L 618 210 L 600 195 L 592 175 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="1" />
          {/* Southeast Asia */}
          <path d="M 700 168 L 738 162 L 755 175 L 748 192 L 725 195 L 702 188 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="1" />
          {/* Japan */}
          <path d="M 768 132 L 780 126 L 790 132 L 786 148 L 774 152 L 762 144 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="0.5" />
          {/* Korea */}
          <path d="M 752 140 L 762 135 L 768 142 L 762 152 L 750 150 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="0.5" />

          {/* Australia */}
          <path d="M 720 298 L 778 285 L 830 295 L 858 320 L 855 358 L 830 378 L 790 385 L 750 378 L 718 355 L 705 325 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="1" />
          {/* New Zealand */}
          <path d="M 870 355 L 880 345 L 888 352 L 882 368 L 872 368 Z"
            fill="#1e2a3a" stroke="#2a3a4a" strokeWidth="0.5" />

          {/* Grid lines */}
          {[100, 200, 300, 400].map(y => (
            <line key={y} x1="0" y1={y} x2="960" y2={y} stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          ))}
          {[160, 320, 480, 640, 800].map(x => (
            <line key={x} x1={x} y1="0" x2={x} y2="500" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
          ))}

          {/* Supplier dots */}
          {filtered.map((supplier) => {
            const { dot, ring } = riskColors[supplier.risk]
            const isSelected = selected?.id === supplier.id
            return (
              <g key={supplier.id}
                onClick={() => setSelected(isSelected ? null : supplier)}
                style={{ cursor: 'pointer' }}>
                {/* Pulse ring */}
                <circle cx={supplier.cx} cy={supplier.cy} r={isSelected ? 16 : 12} fill={ring} opacity={isSelected ? 0.6 : 0.4}>
                  {!isSelected && (
                    <animate attributeName="r" values="8;14;8" dur="2.5s" repeatCount="indefinite" />
                  )}
                  {!isSelected && (
                    <animate attributeName="opacity" values="0.4;0.1;0.4" dur="2.5s" repeatCount="indefinite" />
                  )}
                </circle>
                {/* Dot */}
                <circle cx={supplier.cx} cy={supplier.cy} r={isSelected ? 7 : 5} fill={dot}
                  style={{ filter: `drop-shadow(0 0 6px ${dot})` }} />
                {isSelected && (
                  <circle cx={supplier.cx} cy={supplier.cy} r={9} fill="none" stroke={dot} strokeWidth="1.5" opacity="0.6" />
                )}
              </g>
            )
          })}
        </svg>

        {/* Tooltip */}
        {selected && (
          <div className="absolute top-2 right-2 rounded-lg p-3 text-xs animate-fade-in"
            style={{
              background: 'var(--bg-hover)',
              border: `1px solid ${riskColors[selected.risk].dot}40`,
              minWidth: 180,
              boxShadow: `0 4px 20px rgba(0,0,0,0.5)`,
            }}>
            <button onClick={() => setSelected(null)}
              className="absolute top-2 right-2 text-gray-600 hover:text-gray-300 transition-colors">
              <X size={12} />
            </button>
            <div className="flex items-center gap-2 mb-2 pr-4">
              <span className="text-base">{selected.flag}</span>
              <div>
                <div className="font-semibold text-[11px]" style={{ color: 'var(--text-primary)' }}>{selected.name}</div>
                <div className="text-gray-500 text-[10px]">{selected.country}</div>
              </div>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Category</span>
                <span className="text-gray-300">{selected.category}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Risk Score</span>
                <span className="font-bold" style={{ color: riskColors[selected.risk].dot }}>{selected.score}/100</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-500">Status</span>
                <span className={`font-bold ${riskColors[selected.risk].text}`}>{riskColors[selected.risk].label}</span>
              </div>
            </div>
            <button
              onClick={() => router.push(`/suppliers/${selected.id}`)}
              className="flex items-center gap-1 text-[10px] mt-2.5 w-full justify-center py-1.5 rounded-md font-medium transition-all hover:opacity-90"
              style={{ background: riskColors[selected.risk].dot + '20', color: riskColors[selected.risk].dot, border: `1px solid ${riskColors[selected.risk].dot}40` }}>
              <ExternalLink size={9} /> View Profile
            </button>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mt-3 pt-3" style={{ borderTop: '1px solid var(--border-2)' }}>
        <MapPin size={11} className="text-gray-600" />
        {(['critical', 'warning', 'safe'] as RiskLevel[]).map(r => (
          <div key={r} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ background: riskColors[r].dot }} />
            <span className="text-[10px] text-gray-500">{riskColors[r].label}</span>
          </div>
        ))}
        <span className="text-[10px] text-gray-600 ml-auto">Click dot for details</span>
      </div>
    </div>
  )
}
