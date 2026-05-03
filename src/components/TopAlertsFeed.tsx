'use client'

import { useState, useEffect } from 'react'
import { AlertTriangle, Clock, ExternalLink, RefreshCw, ChevronRight, Zap } from 'lucide-react'

type Severity = 'critical' | 'high' | 'medium'

interface Alert {
  id: string
  supplier: string
  country: string
  flag: string
  category: string
  issue: string
  riskScore: number
  severity: Severity
  timeAgo: string
  isNew?: boolean
}

const severityConfig: Record<Severity, { color: string; bg: string; label: string; border: string }> = {
  critical: { color: '#ef4444', bg: 'rgba(239,68,68,0.1)', label: 'CRITICAL', border: 'rgba(239,68,68,0.25)' },
  high:     { color: '#f97316', bg: 'rgba(249,115,22,0.1)', label: 'HIGH',     border: 'rgba(249,115,22,0.25)' },
  medium:   { color: '#eab308', bg: 'rgba(234,179,8,0.1)',  label: 'MEDIUM',   border: 'rgba(234,179,8,0.25)'  },
}

const initialAlerts: Alert[] = [
  {
    id: 'a1',
    supplier: 'ShenZhen Components',
    country: 'China',
    flag: '🇨🇳',
    category: 'Geopolitical',
    issue: 'New export controls on rare earth materials affecting semiconductor supply chain',
    riskScore: 81,
    severity: 'critical',
    timeAgo: '14 min ago',
    isNew: true,
  },
  {
    id: 'a2',
    supplier: 'BrazilMet S.A.',
    country: 'Brazil',
    flag: '🇧🇷',
    category: 'Labor',
    issue: 'Nationwide mining strike entered day 3 — shipments halted at Port of Santos',
    riskScore: 76,
    severity: 'critical',
    timeAgo: '1 hr ago',
    isNew: true,
  },
  {
    id: 'a3',
    supplier: 'KoreSemi Inc.',
    country: 'South Korea',
    flag: '🇰🇷',
    category: 'Financial',
    issue: 'Credit rating downgraded to BB+ — increased counterparty risk detected',
    riskScore: 74,
    severity: 'high',
    timeAgo: '3 hr ago',
  },
  {
    id: 'a4',
    supplier: 'Apex Textiles',
    country: 'India',
    flag: '🇮🇳',
    category: 'Compliance',
    issue: 'Failed EU sustainability audit — CBAM compliance gap identified',
    riskScore: 61,
    severity: 'high',
    timeAgo: '6 hr ago',
  },
  {
    id: 'a5',
    supplier: 'SA Mining Corp',
    country: 'South Africa',
    flag: '🇿🇦',
    category: 'Geopolitical',
    issue: 'Load-shedding at Stage 6 disrupting operations at Johannesburg facility',
    riskScore: 55,
    severity: 'medium',
    timeAgo: '11 hr ago',
  },
]

function AlertCard({ alert, expanded, onClick }: { alert: Alert; expanded: boolean; onClick: () => void }) {
  const cfg = severityConfig[alert.severity]
  return (
    <div
      onClick={onClick}
      className="rounded-lg p-3 cursor-pointer transition-all duration-200"
      style={{
        background: expanded ? cfg.bg : 'rgba(255,255,255,0.025)',
        border: `1px solid ${expanded ? cfg.border : 'rgba(255,255,255,0.05)'}`,
        transform: expanded ? 'scale(1.01)' : 'scale(1)',
      }}>
      <div className="flex items-start gap-3">
        {/* Flag + icon */}
        <div className="relative shrink-0">
          <div className="w-9 h-9 rounded-lg flex items-center justify-center text-lg"
            style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
            {alert.flag}
          </div>
          {alert.isNew && (
            <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-orange-500 border-2 border-[#151515]" />
          )}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between gap-2 mb-0.5">
            <div className="flex items-center gap-2 min-w-0">
              <span className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{alert.supplier}</span>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0"
                style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>
                {cfg.label}
              </span>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <span className="text-lg font-bold" style={{ color: cfg.color }}>{alert.riskScore}</span>
              <ChevronRight size={12} className="text-gray-600" style={{
                transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s'
              }} />
            </div>
          </div>

          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] px-1.5 py-0.5 rounded"
              style={{ background: 'rgba(255,255,255,0.05)', color: '#9ca3af' }}>
              {alert.category}
            </span>
            <span className="text-[10px] text-gray-600">{alert.flag} {alert.country}</span>
          </div>

          {!expanded && (
            <p className="text-[11px] text-gray-400 leading-snug line-clamp-1">{alert.issue}</p>
          )}
          {expanded && (
            <div className="mt-2 space-y-2 animate-fade-in">
              <p className="text-[11px] text-gray-300 leading-relaxed">{alert.issue}</p>
              <div className="flex items-center gap-3 mt-2">
                <button className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105"
                  style={{ background: cfg.bg, color: cfg.color, border: `1px solid ${cfg.border}` }}>
                  <ExternalLink size={10} /> View Details
                </button>
                <button className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105 text-gray-400"
                  style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-input)' }}>
                  Acknowledge
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-1 mt-2 pl-12">
        <Clock size={9} className="text-gray-600" />
        <span className="text-[10px] text-gray-600">{alert.timeAgo}</span>
        {alert.isNew && <span className="text-[9px] text-orange-400 font-medium ml-1">• NEW</span>}
      </div>
    </div>
  )
}

export default function TopAlertsFeed() {
  const [expandedId, setExpandedId] = useState<string | null>('a1')
  const [isLive, setIsLive] = useState(true)
  const [lastRefresh, setLastRefresh] = useState('just now')
  const [refreshing, setRefreshing] = useState(false)

  // Simulate live updates
  useEffect(() => {
    if (!isLive) return
    const interval = setInterval(() => {
      setLastRefresh('just now')
    }, 30000)
    return () => clearInterval(interval)
  }, [isLive])

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => {
      setRefreshing(false)
      setLastRefresh('just now')
    }, 800)
  }

  const criticalCount = initialAlerts.filter(a => a.severity === 'critical').length

  return (
    <div className="rounded-xl p-5 h-full flex flex-col transition-all duration-300"
      style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>

      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Top Alerts Feed</h3>
            {isLive && (
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                <span className="text-[10px] text-red-400 font-medium">LIVE</span>
              </div>
            )}
          </div>
          <p className="text-[11px] text-gray-500 mt-0.5">Last 24h • {initialAlerts.length} suppliers flagged</p>
        </div>
        <div className="flex items-center gap-2">
          {/* Critical badge */}
          <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full"
            style={{ background: 'rgba(239,68,68,0.12)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.25)' }}>
            <Zap size={9} /> {criticalCount} Critical
          </span>
          {/* Refresh */}
          <button onClick={handleRefresh}
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-input)' }}>
            <RefreshCw size={12} className={`text-gray-400 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
          {/* Live toggle */}
          <button onClick={() => setIsLive(!isLive)}
            className="text-[10px] px-2.5 py-1 rounded-lg font-medium transition-all"
            style={{
              background: isLive ? 'rgba(239,68,68,0.12)' : 'rgba(255,255,255,0.04)',
              color: isLive ? '#ef4444' : '#6b7280',
              border: `1px solid ${isLive ? 'rgba(239,68,68,0.25)' : 'rgba(255,255,255,0.08)'}`,
            }}>
            {isLive ? 'Live' : 'Paused'}
          </button>
        </div>
      </div>

      {/* Alert list */}
      <div className="flex-1 space-y-2.5 overflow-auto" style={{ maxHeight: 480 }}>
        {initialAlerts.map(alert => (
          <AlertCard
            key={alert.id}
            alert={alert}
            expanded={expandedId === alert.id}
            onClick={() => setExpandedId(expandedId === alert.id ? null : alert.id)}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between mt-3 pt-3"
        style={{ borderTop: '1px solid var(--border-2)' }}>
        <div className="flex items-center gap-1.5 text-[10px] text-gray-600">
          <Clock size={10} />
          <span>Updated {lastRefresh}</span>
        </div>
        <button className="flex items-center gap-1 text-[10px] font-medium transition-colors hover:text-orange-400"
          style={{ color: '#FF6B35' }}>
          View all alerts <ChevronRight size={10} />
        </button>
      </div>
    </div>
  )
}
