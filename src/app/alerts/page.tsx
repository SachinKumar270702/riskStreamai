'use client'

import { useEffect, useState, useCallback } from 'react'
import Navbar from '@/components/Navbar'
import StatusBar from '@/components/StatusBar'
import {
  Bell, BellOff, CheckCheck, VolumeX, UserPlus, MessageSquarePlus,
  ArrowUpRight, RefreshCw, Clock, AlertTriangle, Zap, CalendarDays,
  SlidersHorizontal, Info, Filter, ChevronRight
} from 'lucide-react'
import Link from 'next/link'

type AlertStatus = 'new' | 'reviewed' | 'snoozed' | 'escalated'
type AlertType   = 'score_breach' | 'critical_signal' | 'watchlist' | 'digest'
type Channel     = 'in_app' | 'email' | 'slack' | 'teams'

interface AlertRecord {
  id: string
  type: AlertType
  title: string
  description: string
  supplierId?: string
  supplierName?: string
  supplierFlag?: string
  supplierTier?: number
  category: string
  severity: 'critical' | 'high' | 'medium'
  status: AlertStatus
  channel: Channel
  createdAt: string
  timeAgo: string
  note?: string
  assignedTo?: string
}

const typeConfig: Record<AlertType, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  score_breach:    { label: 'Score Breach',    color: '#ef4444', bg: 'rgba(239,68,68,0.1)',   icon: AlertTriangle },
  critical_signal: { label: 'Critical Signal', color: '#f97316', bg: 'rgba(249,115,22,0.1)',  icon: Zap },
  watchlist:       { label: 'Watchlist',       color: '#a78bfa', bg: 'rgba(167,139,250,0.1)', icon: Bell },
  digest:          { label: 'Weekly Digest',   color: '#34d399', bg: 'rgba(52,211,153,0.1)',  icon: CalendarDays },
}

const severityConfig = {
  critical: { color: '#ef4444', bg: 'rgba(239,68,68,0.1)',  border: 'rgba(239,68,68,0.25)',  label: 'CRITICAL' },
  high:     { color: '#f97316', bg: 'rgba(249,115,22,0.1)', border: 'rgba(249,115,22,0.25)', label: 'HIGH' },
  medium:   { color: '#eab308', bg: 'rgba(234,179,8,0.1)',  border: 'rgba(234,179,8,0.25)',  label: 'MEDIUM' },
}

const channelLabels: Record<Channel, string> = {
  in_app: 'In-App', email: 'Email', slack: 'Slack', teams: 'Teams',
}

const statusColors: Record<AlertStatus, { color: string; bg: string }> = {
  new:       { color: '#f97316', bg: 'rgba(249,115,22,0.1)'  },
  reviewed:  { color: '#34d399', bg: 'rgba(52,211,153,0.1)'  },
  snoozed:   { color: '#6b7280', bg: 'rgba(107,114,128,0.1)' },
  escalated: { color: '#a78bfa', bg: 'rgba(167,139,250,0.1)' },
}

const ALL_TYPES: Array<'all' | AlertType> = ['all', 'score_breach', 'critical_signal', 'watchlist', 'digest']

export default function AlertsPage() {
  const [alerts,     setAlerts]     = useState<AlertRecord[]>([])
  const [newCount,   setNewCount]   = useState(0)
  const [loading,    setLoading]    = useState(true)
  const [error,      setError]      = useState<string | null>(null)
  const [lastFetch,  setLastFetch]  = useState('')
  const [expandedId, setExpandedId] = useState<string | null>(null)
  const [typeFilter, setTypeFilter] = useState<'all' | AlertType>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | AlertStatus>('all')
  const [noteInput,  setNoteInput]  = useState<Record<string, string>>({})
  const [showNote,   setShowNote]   = useState<string | null>(null)
  const [patching,   setPatching]   = useState<string | null>(null)

  const fetchAlerts = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const p = new URLSearchParams()
      if (typeFilter   !== 'all') p.set('type',   typeFilter)
      if (statusFilter !== 'all') p.set('status', statusFilter)
      const res  = await fetch(`/api/alerts?${p}`)
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setAlerts(data.alerts)
      setNewCount(data.newCount)
      setLastFetch(new Date().toLocaleTimeString())
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load alerts')
    } finally {
      setLoading(false)
    }
  }, [typeFilter, statusFilter])

  useEffect(() => { fetchAlerts() }, [fetchAlerts])

  const patchStatus = async (id: string, status: AlertStatus, extra?: { note?: string; assignedTo?: string }) => {
    setPatching(id)
    try {
      const res  = await fetch(`/api/alerts/${id}/status`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, ...extra }),
      })
      const data = await res.json()
      if (data.success) {
        setAlerts(prev => prev.map(a => a.id === id ? data.alert : a))
      }
    } finally {
      setPatching(null)
    }
  }

  const saveNote = async (id: string) => {
    const note = noteInput[id]?.trim()
    if (!note) return
    await patchStatus(id, alerts.find(a => a.id === id)!.status, { note })
    setNoteInput(prev => ({ ...prev, [id]: '' }))
    setShowNote(null)
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-page)' }}>
      <Navbar />

      <main className="flex-1 px-6 pt-5 pb-4 overflow-auto">

        {/* Page header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Alerts &amp; Notifications</h1>
            <p className="text-xs text-gray-500 mt-1">Stay informed without manual monitoring</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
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
            <button onClick={fetchAlerts} disabled={loading}
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-input)' }}>
              <RefreshCw size={11} className={loading ? 'animate-spin' : ''} /> Refresh
            </button>
            {['GET /alerts', 'PATCH /alerts/{id}/status'].map(b => (
              <div key={b} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-orange-400"
                style={{ background: 'rgba(255,69,0,0.06)', border: '1px solid rgba(255,69,0,0.15)' }}>
                {b}
              </div>
            ))}
          </div>
        </div>

        {/* Info cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-4">
          {[
            { label: 'ALERT TYPES',              text: 'Score threshold breach, new critical signal, supplier added to watchlist, weekly digest' },
            { label: 'DELIVERY CHANNELS',        text: 'In-app notification centre, email, Slack, Microsoft Teams webhook' },
            { label: 'ALERT MANAGEMENT',         text: 'Mark as reviewed, snooze, escalate to team member, add internal note' },
            { label: 'NOTIFICATION PREFERENCES', text: 'Per-category, per-supplier, per-channel preferences in Settings > Alerts' },
          ].map(card => (
            <div key={card.label} className="rounded-xl p-3"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <p className="text-[9px] font-bold tracking-widest text-gray-500 mb-1.5">{card.label}</p>
              <p className="text-[11px] text-gray-200 leading-snug">{card.text}</p>
            </div>
          ))}
        </div>

        {/* Routing note */}
        <div className="flex items-start gap-2 mb-4 px-3 py-2.5 rounded-xl"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
          <Info size={11} className="text-gray-600 mt-0.5 shrink-0" />
          <p className="text-[10px] text-gray-500">
            Alerts can be routed to different team members based on supplier tier or category.
          </p>
        </div>

        {/* Stats row */}
        {!loading && (
          <div className="grid grid-cols-4 gap-3 mb-4">
            {[
              { label: 'Total',     value: alerts.length,                                        color: 'var(--text-primary)'     },
              { label: 'New',       value: newCount,                                              color: '#f97316'  },
              { label: 'Reviewed',  value: alerts.filter(a => a.status === 'reviewed').length,   color: '#34d399'  },
              { label: 'Escalated', value: alerts.filter(a => a.status === 'escalated').length,  color: '#a78bfa'  },
            ].map(s => (
              <div key={s.label} className="rounded-xl p-3 text-center"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
                <div className="text-xl font-bold" style={{ color: s.color }}>{s.value}</div>
                <div className="text-[10px] text-gray-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        )}

        {/* Filters */}
        <div className="flex items-center gap-3 mb-4 flex-wrap">
          <div className="flex items-center gap-1.5 overflow-x-auto">
            {ALL_TYPES.map(t => {
              const cfg = t !== 'all' ? typeConfig[t] : null
              const count = t === 'all' ? alerts.length : alerts.filter(a => a.type === t).length
              return (
                <button key={t} onClick={() => setTypeFilter(t)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-medium whitespace-nowrap transition-all"
                  style={{
                    background: typeFilter === t ? (cfg?.bg ?? 'rgba(255,255,255,0.08)') : 'rgba(255,255,255,0.03)',
                    color:      typeFilter === t ? (cfg?.color ?? '#fff') : '#6b7280',
                    border:     `1px solid ${typeFilter === t ? (cfg?.color ?? 'rgba(255,255,255,0.15)') + '40' : 'rgba(255,255,255,0.06)'}`,
                  }}>
                  {t === 'all' ? 'All types' : cfg!.label}
                  <span className="opacity-60 ml-0.5">{count}</span>
                </button>
              )
            })}
          </div>
          <div className="flex items-center gap-1.5 ml-auto">
            <Filter size={11} className="text-gray-600" />
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as 'all' | AlertStatus)}
              className="text-[10px] px-2 py-1 rounded-lg outline-none cursor-pointer"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#9ca3af' }}>
              <option value="all">All statuses</option>
              <option value="new">New</option>
              <option value="reviewed">Reviewed</option>
              <option value="snoozed">Snoozed</option>
              <option value="escalated">Escalated</option>
            </select>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl text-sm text-red-400 flex items-center gap-2"
            style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
            <AlertTriangle size={14} /> {error}
            <button onClick={fetchAlerts} className="ml-auto text-xs underline">Retry</button>
          </div>
        )}

        {/* Loading skeleton */}
        {loading && (
          <div className="space-y-2">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="rounded-xl animate-pulse"
                style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', height: 72 }} />
            ))}
          </div>
        )}

        {/* Empty */}
        {!loading && alerts.length === 0 && (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <BellOff size={28} className="text-gray-700 mb-3" />
            <p className="text-sm text-gray-600">No alerts match the current filters</p>
          </div>
        )}

        {/* Alert list */}
        {!loading && (
          <div className="space-y-2">
            {alerts.map(alert => {
              const expanded = expandedId === alert.id
              const sev = severityConfig[alert.severity]
              const typ = typeConfig[alert.type]
              const TypeIcon = typ.icon
              const sc  = statusColors[alert.status]
              const isPatch = patching === alert.id

              return (
                <div key={alert.id}
                  className="rounded-xl transition-all duration-200 cursor-pointer"
                  style={{
                    background: expanded ? 'rgba(255,255,255,0.04)' : '#111111',
                    border: `1px solid ${expanded ? sev.border : 'rgba(255,255,255,0.07)'}`,
                    opacity: alert.status === 'snoozed' ? 0.65 : 1,
                  }}
                  onClick={() => setExpandedId(expanded ? null : alert.id)}>

                  {/* Card header */}
                  <div className="flex items-start gap-3 p-4">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                      style={{ background: typ.bg, border: `1px solid ${typ.color}25` }}>
                      <TypeIcon size={15} style={{ color: typ.color }} />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2 flex-wrap">
                          {alert.status === 'new' && (
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse shrink-0" />
                          )}
                          <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{alert.title}</p>
                        </div>
                        <div className="flex items-center gap-2 shrink-0">
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                            style={{ background: sev.bg, color: sev.color, border: `1px solid ${sev.border}` }}>
                            {sev.label}
                          </span>
                          <span className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full capitalize"
                            style={{ background: sc.bg, color: sc.color }}>
                            {alert.status}
                          </span>
                          <ChevronRight size={13} className="text-gray-600 transition-transform"
                            style={{ transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)' }} />
                        </div>
                      </div>

                      <div className="flex items-center gap-2 flex-wrap">
                        {alert.supplierName && (
                          <span className="text-[10px] text-gray-400">{alert.supplierFlag} {alert.supplierName}</span>
                        )}
                        {alert.supplierTier && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded-full"
                            style={{ background: 'rgba(255,69,0,0.1)', color: '#FF6B35' }}>
                            T{alert.supplierTier}
                          </span>
                        )}
                        <span className="text-gray-700">·</span>
                        <span className="text-[10px]" style={{ color: typ.color }}>{typ.label}</span>
                        <span className="text-gray-700">·</span>
                        <span className="text-[10px] text-gray-500">{alert.category}</span>
                        <span className="text-gray-700">·</span>
                        <span className="text-[10px] text-gray-600">{alert.timeAgo}</span>
                        <span className="text-[10px] text-gray-600 ml-auto">via {channelLabels[alert.channel]}</span>
                      </div>

                      {!expanded && (
                        <p className="text-[11px] text-gray-400 leading-snug mt-1.5 line-clamp-1">{alert.description}</p>
                      )}
                    </div>
                  </div>

                  {/* Expanded body */}
                  {expanded && (
                    <div className="px-4 pb-4 space-y-3 animate-fade-in" onClick={e => e.stopPropagation()}>
                      <p className="text-[11px] text-gray-300 leading-relaxed">{alert.description}</p>

                      {/* Existing note */}
                      {alert.note && (
                        <div className="rounded-lg p-3"
                          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-input)' }}>
                          <p className="text-[9px] font-bold text-gray-500 uppercase tracking-wider mb-1">Internal note</p>
                          <p className="text-[11px] text-gray-300 leading-snug">{alert.note}</p>
                          {alert.assignedTo && (
                            <p className="text-[10px] text-gray-600 mt-1">Assigned to {alert.assignedTo}</p>
                          )}
                        </div>
                      )}

                      {/* Note input */}
                      {showNote === alert.id && (
                        <div className="flex gap-2">
                          <input
                            className="flex-1 text-[11px] px-3 py-2 rounded-lg outline-none"
                            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)' }}
                            placeholder="Add internal note…"
                            value={noteInput[alert.id] ?? ''}
                            onChange={e => setNoteInput(p => ({ ...p, [alert.id]: e.target.value }))}
                            onKeyDown={e => e.key === 'Enter' && saveNote(alert.id)}
                          />
                          <button onClick={() => saveNote(alert.id)}
                            className="text-[10px] px-3 py-2 rounded-lg font-medium transition-all hover:scale-105"
                            style={{ background: 'rgba(255,69,0,0.15)', color: '#fb923c', border: '1px solid rgba(255,69,0,0.3)' }}>
                            Save
                          </button>
                        </div>
                      )}

                      {/* Action buttons — PATCH /alerts/{id}/status */}
                      <div className="flex items-center gap-2 flex-wrap">
                        {alert.status !== 'reviewed' && (
                          <button onClick={() => patchStatus(alert.id, 'reviewed')} disabled={isPatch}
                            className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105 disabled:opacity-50"
                            style={{ background: 'rgba(52,211,153,0.1)', color: '#34d399', border: '1px solid rgba(52,211,153,0.2)' }}>
                            {isPatch ? <RefreshCw size={10} className="animate-spin" /> : <CheckCheck size={10} />}
                            Mark reviewed
                          </button>
                        )}
                        {alert.status !== 'snoozed' && (
                          <button onClick={() => patchStatus(alert.id, 'snoozed')} disabled={isPatch}
                            className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105 disabled:opacity-50"
                            style={{ background: 'rgba(255,255,255,0.05)', color: '#9ca3af', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <VolumeX size={10} /> Snooze
                          </button>
                        )}
                        {alert.status !== 'escalated' && (
                          <button onClick={() => patchStatus(alert.id, 'escalated', { assignedTo: 'Team Lead' })} disabled={isPatch}
                            className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105 disabled:opacity-50"
                            style={{ background: 'rgba(167,139,250,0.1)', color: '#a78bfa', border: '1px solid rgba(167,139,250,0.2)' }}>
                            <UserPlus size={10} /> Escalate
                          </button>
                        )}
                        <button onClick={() => setShowNote(showNote === alert.id ? null : alert.id)}
                          className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105"
                          style={{ background: 'rgba(255,255,255,0.04)', color: '#6b7280', border: '1px solid var(--border-input)' }}>
                          <MessageSquarePlus size={10} /> Add note
                        </button>
                        {alert.supplierId && (
                          <Link href={`/suppliers/${alert.supplierId}`}
                            className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105 ml-auto"
                            style={{ background: 'rgba(255,255,255,0.04)', color: '#6b7280', border: '1px solid var(--border-input)' }}>
                            <ArrowUpRight size={10} /> View supplier
                          </Link>
                        )}
                      </div>

                      {/* PATCH endpoint label */}
                      <div className="flex items-center gap-1.5 pt-1">
                        <span className="text-[9px] font-mono text-gray-700">PATCH /alerts/{alert.id}/status</span>
                      </div>
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}

      </main>
      <StatusBar />
    </div>
  )
}
