'use client'

import { useEffect, useState } from 'react'
import Navbar from '@/components/Navbar'
import StatusBar from '@/components/StatusBar'
import RiskScoreCards from '@/components/RiskScoreCards'
import SupplierHeatMap from '@/components/SupplierHeatMap'
import RiskTrendChart from '@/components/RiskTrendChart'
import TopAlertsFeed from '@/components/TopAlertsFeed'
import {
  TrendingUp, TrendingDown, Minus, Activity, AlertTriangle,
  Zap, DollarSign, RefreshCw, Clock, CheckCircle2, Bell
} from 'lucide-react'

interface KPI {
  id: string
  label: string
  value: number
  unit: string
  trend: 'up' | 'down' | 'neutral'
  change: string
  color: string
}

interface ActivityItem {
  id: string
  type: string
  message: string
  timeAgo: string
  severity: string
}

interface OverviewData {
  kpis: KPI[]
  overview: {
    totalSuppliers: number
    activeAlerts: number
    avgRiskScore: number
    riskDistribution: Record<string, number>
    totalSpend: string
    suppliersAtRisk: number
    newSignalsToday: number
    resolvedAlertsThisWeek: number
  }
  recentActivity: ActivityItem[]
}

interface ScoresData {
  scores: Array<{
    supplierId: string
    name: string
    flag: string
    overallScore: number
    riskLevel: string
    categories: Record<string, number>
    trend: string
    change: string
  }>
  categoryAverages: Record<string, number>
}

const activityIcons: Record<string, React.ElementType> = {
  alert:    AlertTriangle,
  signal:   Zap,
  update:   Activity,
  resolved: CheckCircle2,
}

const severityColors: Record<string, string> = {
  critical: '#ef4444',
  high:     '#f97316',
  medium:   '#eab308',
  low:      '#22c55e',
}

function TrendIcon({ trend, size = 12 }: { trend: string; size?: number }) {
  if (trend === 'up')   return <TrendingUp   size={size} />
  if (trend === 'down') return <TrendingDown size={size} />
  return <Minus size={size} />
}

export default function DashboardPage() {
  const [overview, setOverview] = useState<OverviewData | null>(null)
  const [scores,   setScores]   = useState<ScoresData | null>(null)
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState<string | null>(null)
  const [lastFetch, setLastFetch] = useState<string>('')

  const fetchData = async () => {
    setLoading(true)
    setError(null)
    try {
      const [ovRes, scRes] = await Promise.all([
        fetch('/api/dashboard/overview'),
        fetch('/api/risk/scores'),
      ])
      if (!ovRes.ok || !scRes.ok) throw new Error('Failed to fetch dashboard data')
      const [ovData, scData] = await Promise.all([ovRes.json(), scRes.json()])
      setOverview(ovData)
      setScores(scData)
      setLastFetch(new Date().toLocaleTimeString())
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchData() }, [])

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-page)' }}>
      <Navbar />

      <main className="flex-1 px-6 pt-5 pb-4 overflow-auto">

        {/* Page header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold text-white">Dashboard — risk overview</h1>
            <p className="text-xs text-gray-500 mt-1">Your real-time supply chain risk view</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-400"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-input)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse inline-block" />
              Live data
            </div>
            {lastFetch && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-500"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <Clock size={11} /> {lastFetch}
              </div>
            )}
            <button onClick={fetchData} disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-400 transition-all hover:text-white disabled:opacity-50"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-input)' }}>
              <RefreshCw size={11} className={loading ? 'animate-spin' : ''} /> Refresh
            </button>
            {['GET /dashboard/overview', 'GET /risk/scores'].map(badge => (
              <div key={badge} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-orange-400"
                style={{ background: 'rgba(255,69,0,0.06)', border: '1px solid rgba(255,69,0,0.15)' }}>
                {badge}
              </div>
            ))}
          </div>
        </div>

        {/* Error state */}
        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl text-sm text-red-400 flex items-center gap-2"
            style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
            <AlertTriangle size={14} /> {error}
            <button onClick={fetchData} className="ml-auto text-xs underline">Retry</button>
          </div>
        )}

        {/* API data: KPI strip */}
        {loading ? (
          <div className="grid grid-cols-4 gap-3 mb-4">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="rounded-xl p-4 animate-pulse"
                style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)', height: 88 }} />
            ))}
          </div>
        ) : overview && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
            {overview.kpis.map(kpi => {
              const isUp   = kpi.trend === 'up'
              const isDown = kpi.trend === 'down'
              const trendColor = isUp ? '#ef4444' : isDown ? '#22c55e' : '#6b7280'
              return (
                <div key={kpi.id} className="rounded-xl p-4"
                  style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                  <div className="flex items-start justify-between mb-2">
                    <p className="text-[11px] text-gray-500">{kpi.label}</p>
                    <span className="flex items-center gap-0.5 text-[10px] font-medium" style={{ color: trendColor }}>
                      <TrendIcon trend={kpi.trend} size={10} />
                      {kpi.change !== '0' ? kpi.change : '—'}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-bold" style={{ color: kpi.color }}>{kpi.value}</span>
                    {kpi.unit && <span className="text-xs text-gray-600">{kpi.unit}</span>}
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* API data: Risk scores strip */}
        {!loading && scores && (
          <div className="rounded-xl p-4 mb-4"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-white">Risk Scores — all suppliers</p>
              <span className="text-[10px] font-mono text-orange-400 px-2 py-0.5 rounded"
                style={{ background: 'rgba(255,69,0,0.08)', border: '1px solid rgba(255,69,0,0.15)' }}>
                GET /risk/scores
              </span>
            </div>
            <div className="flex items-end gap-3 overflow-x-auto pb-1">
              {scores.scores.map(s => {
                const color = severityColors[s.riskLevel] ?? '#6b7280'
                const pct   = (s.overallScore / 100) * 100
                return (
                  <div key={s.supplierId} className="flex flex-col items-center gap-1.5 min-w-[72px]">
                    <span className="text-xs font-bold" style={{ color }}>{s.overallScore}</span>
                    <div className="w-full rounded-full overflow-hidden" style={{ height: 6, background: 'rgba(255,255,255,0.06)' }}>
                      <div className="h-full rounded-full transition-all duration-700"
                        style={{ width: `${pct}%`, background: color }} />
                    </div>
                    <span className="text-[10px] text-gray-500 text-center leading-tight">{s.flag} {s.name.split(' ')[0]}</span>
                    <span className="flex items-center gap-0.5 text-[9px]"
                      style={{ color: s.trend === 'up' ? '#ef4444' : '#22c55e' }}>
                      <TrendIcon trend={s.trend} size={9} /> {s.change}
                    </span>
                  </div>
                )
              })}
              {/* Category averages */}
              <div className="ml-auto pl-4 shrink-0" style={{ borderLeft: '1px solid rgba(255,255,255,0.06)' }}>
                <p className="text-[9px] text-gray-600 mb-2 uppercase tracking-wider">Category avg</p>
                <div className="space-y-1.5">
                  {Object.entries(scores.categoryAverages).map(([cat, avg]) => (
                    <div key={cat} className="flex items-center gap-2">
                      <span className="text-[10px] text-gray-500 w-20 capitalize">{cat}</span>
                      <div className="w-24 rounded-full overflow-hidden" style={{ height: 4, background: 'rgba(255,255,255,0.06)' }}>
                        <div className="h-full rounded-full"
                          style={{ width: `${avg}%`, background: avg > 70 ? '#ef4444' : avg > 50 ? '#f97316' : '#22c55e' }} />
                      </div>
                      <span className="text-[10px] font-mono text-gray-400">{avg.toFixed(1)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Recent activity feed from API */}
        {!loading && overview && (
          <div className="rounded-xl p-4 mb-4"
            style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
            <div className="flex items-center justify-between mb-3">
              <p className="text-xs font-semibold text-white">Recent Activity</p>
              <div className="flex items-center gap-1.5">
                <Bell size={11} className="text-orange-400" />
                <span className="text-[10px] text-orange-400">{overview.overview.activeAlerts} active alerts</span>
              </div>
            </div>
            <div className="space-y-2">
              {overview.recentActivity.map(item => {
                const Icon = activityIcons[item.type] ?? Activity
                const color = severityColors[item.severity] ?? '#6b7280'
                return (
                  <div key={item.id} className="flex items-start gap-3 py-2 rounded-lg px-2 transition-colors"
                    style={{ background: 'rgba(255,255,255,0.02)' }}>
                    <div className="w-6 h-6 rounded-md flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: `${color}18`, border: `1px solid ${color}30` }}>
                      <Icon size={11} style={{ color }} />
                    </div>
                    <p className="text-[11px] text-gray-300 flex-1 leading-snug">{item.message}</p>
                    <span className="text-[10px] text-gray-600 shrink-0">{item.timeAgo}</span>
                  </div>
                )
              })}
            </div>
          </div>
        )}

        {/* Existing chart components */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <RiskScoreCards />
          <SupplierHeatMap />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <RiskTrendChart />
          <TopAlertsFeed />
        </div>

      </main>
      <StatusBar />
    </div>
  )
}
