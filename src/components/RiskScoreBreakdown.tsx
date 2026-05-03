'use client'

import { useState } from 'react'
import { TrendingUp, TrendingDown, Minus, Newspaper, DollarSign, AlertTriangle, ChevronDown } from 'lucide-react'
import { type Supplier, getRiskColor } from '@/lib/supplierData'

function getRiskLevel(score: number) {
  if (score >= 70) return getRiskColor('critical')
  if (score >= 45) return getRiskColor('high')
  return getRiskColor('low')
}

export default function RiskScoreBreakdown({ supplier }: { supplier: Supplier }) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <div className="rounded-xl p-5 flex flex-col gap-4 transition-all duration-300"
      style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Risk Score Breakdown</h3>
          <p className="text-[11px] text-gray-500 mt-0.5">Score per category with supporting signals</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold" style={{ color: getRiskColor(supplier.riskLevel).color }}>
            {supplier.overallScore}
          </div>
          <div className="text-[10px] text-gray-500">Overall</div>
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-2">
        {supplier.riskCategories.map(cat => {
          const risk = getRiskLevel(cat.score)
          const isOpen = expandedId === cat.id
          return (
            <div key={cat.id}
              onClick={() => setExpandedId(isOpen ? null : cat.id)}
              className="rounded-lg p-3.5 cursor-pointer transition-all duration-200"
              style={{
                background: isOpen ? `${cat.color}10` : 'rgba(255,255,255,0.025)',
                border: `1px solid ${isOpen ? cat.color + '35' : 'rgba(255,255,255,0.06)'}`,
              }}>

              {/* Row */}
              <div className="flex items-center gap-3">
                {/* Score ring */}
                <div className="relative shrink-0 w-10 h-10">
                  <svg width="40" height="40" viewBox="0 0 40 40">
                    <circle cx="20" cy="20" r="16" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4" />
                    <circle cx="20" cy="20" r="16" fill="none" stroke={cat.color}
                      strokeWidth="4" strokeLinecap="round"
                      strokeDasharray={2 * Math.PI * 16}
                      strokeDashoffset={2 * Math.PI * 16 * (1 - cat.score / 100)}
                      transform="rotate(-90 20 20)"
                      style={{ filter: `drop-shadow(0 0 4px ${cat.color}80)` }} />
                  </svg>
                  <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold" style={{ color: cat.color }}>
                    {cat.score}
                  </span>
                </div>

                {/* Label + bar */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{cat.label}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                        style={{ background: risk.bg, color: risk.color }}>
                        {risk.label}
                      </span>
                      <div className="flex items-center gap-0.5">
                        {cat.trend === 'up' && <TrendingUp size={10} className="text-red-400" />}
                        {cat.trend === 'down' && <TrendingDown size={10} className="text-green-400" />}
                        {cat.trend === 'neutral' && <Minus size={10} className="text-gray-500" />}
                        <span className={`text-[10px] font-medium ${cat.trend === 'up' ? 'text-red-400' : cat.trend === 'down' ? 'text-green-400' : 'text-gray-500'}`}>
                          {cat.change}
                        </span>
                      </div>
                      <ChevronDown size={12} className="text-gray-600 transition-transform"
                        style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }} />
                    </div>
                  </div>
                  <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <div className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${cat.score}%`,
                        background: `linear-gradient(90deg, ${cat.color}80, ${cat.color})`,
                        boxShadow: `0 0 6px ${cat.color}60`,
                      }} />
                  </div>
                </div>
              </div>

              {/* Expanded signals */}
              {isOpen && (
                <div className="mt-3 pl-13 space-y-2 animate-fade-in" style={{ paddingLeft: '52px' }}>
                  <p className="text-[10px] text-gray-500 uppercase tracking-wide font-medium mb-1.5">Supporting Signals</p>
                  {cat.signals.map((sig, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <div className="w-1 h-1 rounded-full mt-1.5 shrink-0" style={{ background: cat.color }} />
                      <p className="text-[11px] text-gray-300 leading-relaxed">{sig}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 pt-2" style={{ borderTop: '1px solid var(--border-2)' }}>
        <div className="flex items-center gap-1.5">
          <Newspaper size={10} className="text-gray-600" />
          <span className="text-[10px] text-gray-600">News headlines</span>
        </div>
        <div className="flex items-center gap-1.5">
          <DollarSign size={10} className="text-gray-600" />
          <span className="text-[10px] text-gray-600">Financial data</span>
        </div>
        <div className="flex items-center gap-1.5">
          <AlertTriangle size={10} className="text-gray-600" />
          <span className="text-[10px] text-gray-600">Click category for signals</span>
        </div>
      </div>
    </div>
  )
}
