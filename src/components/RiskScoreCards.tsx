'use client'

import { useState } from 'react'
import { TrendingUp, TrendingDown, Minus, Globe, DollarSign, Users, Shield } from 'lucide-react'

const riskCategories = [
  {
    id: 'financial',
    label: 'Financial',
    score: 68,
    trend: 'up',
    change: '+4 pts',
    icon: DollarSign,
    color: '#ef4444',
    desc: 'Credit exposure & liquidity risk',
  },
  {
    id: 'geopolitical',
    label: 'Geopolitical',
    score: 72,
    trend: 'up',
    change: '+8 pts',
    icon: Globe,
    color: '#f97316',
    desc: 'Trade sanctions & regional instability',
  },
  {
    id: 'labor',
    label: 'Labor',
    score: 41,
    trend: 'down',
    change: '-3 pts',
    icon: Users,
    color: '#22c55e',
    desc: 'Workforce disruptions & disputes',
  },
  {
    id: 'compliance',
    label: 'Compliance',
    score: 55,
    trend: 'neutral',
    change: '0 pts',
    icon: Shield,
    color: '#eab308',
    desc: 'Regulatory & audit findings',
  },
]

function getRiskLevel(score: number): { label: string; color: string; bg: string } {
  if (score >= 70) return { label: 'HIGH', color: '#ef4444', bg: 'rgba(239,68,68,0.12)' }
  if (score >= 45) return { label: 'MEDIUM', color: '#f97316', bg: 'rgba(249,115,22,0.12)' }
  return { label: 'LOW', color: '#22c55e', bg: 'rgba(34,197,94,0.12)' }
}

function RiskGauge({ score }: { score: number }) {
  const radius = 54
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (score / 100) * circumference
  const { color } = getRiskLevel(score)

  return (
    <div className="relative flex items-center justify-center" style={{ width: 140, height: 140 }}>
      <svg width="140" height="140" viewBox="0 0 140 140">
        {/* Track */}
        <circle cx="70" cy="70" r={radius} fill="none" stroke="var(--border)" strokeWidth="10" />
        {/* Progress */}
        <circle
          cx="70" cy="70" r={radius}
          fill="none"
          stroke={color}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 70 70)"
          style={{ filter: `drop-shadow(0 0 8px ${color}80)`, transition: 'stroke-dashoffset 1s ease' }}
        />
        {/* Glow ring */}
        <circle cx="70" cy="70" r={radius} fill="none" stroke={color} strokeWidth="1" strokeOpacity="0.15" />
      </svg>
      <div className="absolute text-center">
        <div className="text-3xl font-bold leading-none" style={{ color: 'var(--text-primary)' }}>{score}</div>
        <div className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>/ 100</div>
      </div>
    </div>
  )
}

export default function RiskScoreCards() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const overallScore = Math.round(
    riskCategories.reduce((sum, c) => sum + c.score, 0) / riskCategories.length
  )
  const overallRisk = getRiskLevel(overallScore)

  return (
    <div className="rounded-xl p-5 h-full flex flex-col"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>

      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Risk Score Cards</h3>
          <p className="text-[11px] mt-0.5" style={{ color: 'var(--text-muted)' }}>Org-wide risk assessment</p>
        </div>
        <span className="text-[10px] font-bold px-2.5 py-1 rounded-full"
          style={{ background: overallRisk.bg, color: overallRisk.color }}>
          {overallRisk.label} RISK
        </span>
      </div>

      {/* Overall gauge */}
      <div className="flex items-center gap-5 mb-5 pb-5" style={{ borderBottom: '1px solid var(--border-2)' }}>
        <RiskGauge score={overallScore} />
        <div className="flex-1">
          <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Overall Org Risk Score</p>
          <p className="text-2xl font-bold mb-1" style={{ color: 'var(--text-primary)' }}>{overallScore}<span className="text-sm font-normal" style={{ color: 'var(--text-muted)' }}>/100</span></p>
          <div className="flex items-center gap-1.5 mb-3">
            <TrendingUp size={12} className="text-red-400" />
            <span className="text-xs text-red-400">+4.2 pts this week</span>
          </div>
          <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-faint)' }}>
            Elevated geopolitical and financial exposure requires immediate attention across 3 supplier tiers.
          </p>
        </div>
      </div>

      {/* Category breakdown */}
      <div className="space-y-2.5">
        {riskCategories.map((cat) => {
          const Icon = cat.icon
          const risk = getRiskLevel(cat.score)
          const isActive = activeCategory === cat.id
          const barWidth = `${cat.score}%`

          return (
            <div key={cat.id}
              onClick={() => setActiveCategory(isActive ? null : cat.id)}
              className="rounded-lg p-3 cursor-pointer transition-all duration-200"
              style={{
                background: isActive ? 'var(--bg-hover)' : 'var(--bg-badge)',
                border: `1px solid ${isActive ? cat.color + '30' : 'var(--border-2)'}`,
              }}>

              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded-md flex items-center justify-center"
                    style={{ background: cat.color + '20' }}>
                    <Icon size={12} style={{ color: cat.color }} />
                  </div>
                  <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{cat.label}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold" style={{ color: risk.color }}>{risk.label}</span>
                  <span className="text-sm font-bold" style={{ color: 'var(--text-primary)' }}>{cat.score}</span>
                  <div className="flex items-center gap-0.5">
                    {cat.trend === 'up' && <TrendingUp size={10} className="text-red-400" />}
                    {cat.trend === 'down' && <TrendingDown size={10} className="text-green-400" />}
                    {cat.trend === 'neutral' && <Minus size={10} className="text-gray-500" />}
                    <span className={`text-[10px] ${cat.trend === 'up' ? 'text-red-400' : cat.trend === 'down' ? 'text-green-400' : 'text-gray-500'}`}>
                      {cat.change}
                    </span>
                  </div>
                </div>
              </div>

              {/* Progress bar */}
              <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--border)' }}>
                <div className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: barWidth,
                    background: `linear-gradient(90deg, ${cat.color}aa, ${cat.color})`,
                    boxShadow: `0 0 8px ${cat.color}60`,
                  }} />
              </div>

              {isActive && (
                <p className="text-[10px] mt-2 leading-relaxed" style={{ color: 'var(--text-muted)' }}>{cat.desc}</p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
