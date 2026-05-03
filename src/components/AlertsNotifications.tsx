'use client'

import { useState } from 'react'
import {
  Bell, BellOff, CheckCheck, Clock, Zap, Mail, Slack, Webhook,
  ChevronRight, SlidersHorizontal, AlertTriangle, UserPlus, CalendarDays,
  MoreHorizontal, MessageSquarePlus, VolumeX, ArrowUpRight, Info
} from 'lucide-react'

type AlertStatus = 'new' | 'reviewed' | 'snoozed' | 'escalated'
type AlertType = 'score_breach' | 'critical_signal' | 'watchlist' | 'digest'
type Channel = 'in_app' | 'email' | 'slack' | 'teams'

interface AlertItem {
  id: string
  type: AlertType
  title: string
  description: string
  supplier?: string
  flag?: string
  severity: 'critical' | 'high' | 'medium'
  status: AlertStatus
  timeAgo: string
  channel: Channel
  note?: string
}

const typeConfig: Record<AlertType, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  score_breach:    { label: 'Score Breach',    color: '#ef4444', bg: 'rgba(239,68,68,0.1)',    icon: AlertTriangle },
  critical_signal: { label: 'Critical Signal', color: '#f97316', bg: 'rgba(249,115,22,0.1)',   icon: Zap },
  watchlist:       { label: 'Watchlist',       color: '#a78bfa', bg: 'rgba(167,139,250,0.1)',  icon: Bell },
  digest:          { label: 'Weekly Digest',   color: '#34d399', bg: 'rgba(52,211,153,0.1)',   icon: CalendarDays },
}

const severityConfig = {
  critical: { color: '#ef4444', bg: 'rgba(239,68,68,0.1)', border: 'rgba(239,68,68,0.25)', label: 'CRITICAL' },
  high:     { color: '#f97316', bg: 'rgba(249,115,22,0.1)', border: 'rgba(249,115,22,0.25)', label: 'HIGH' },
  medium:   { color: '#eab308', bg: 'rgba(234,179,8,0.1)',  border: 'rgba(234,179,8,0.25)',  label: 'MEDIUM' },
}

const channelConfig: Record<Channel, { label: string; icon: React.ElementType; color: string }> = {
  in_app: { label: 'In-App',  icon: Bell,    color: '#60a5fa' },
  email:  { label: 'Email',   icon: Mail,    color: '#34d399' },
  slack:  { label: 'Slack',   icon: Slack,   color: '#a78bfa' },
  teams:  { label: 'Teams',   icon: Webhook, color: '#f97316' },
}

const mockAlerts: AlertItem[] = [
  {
    id: 'al1',
    type: 'score_breach',
    title: 'Risk score exceeded threshold',
    description: 'ShenZhen Components crossed the 80-point critical threshold — immediate review recommended.',
    supplier: 'ShenZhen Components',
    flag: '🇨🇳',
    severity: 'critical',
    status: 'new',
    timeAgo: '8 min ago',
    channel: 'in_app',
  },
  {
    id: 'al2',
    type: 'critical_signal',
    title: 'New critical signal detected',
    description: 'Port of Santos shipment halt confirmed — BrazilMet S.A. logistics disruption escalating.',
    supplier: 'BrazilMet S.A.',
    flag: '🇧🇷',
    severity: 'critical',
    status: 'new',
    timeAgo: '22 min ago',
    channel: 'slack',
  },
  {
    id: 'al3',
    type: 'watchlist',
    title: 'Supplier added to watchlist',
    description: 'KoreSemi Inc. was added to your watchlist following credit rating downgrade to BB+.',
    supplier: 'KoreSemi Inc.',
    flag: '🇰🇷',
    severity: 'high',
    status: 'new',
    timeAgo: '1 hr ago',
    channel: 'email',
  },
  {
    id: 'al4',
    type: 'score_breach',
    title: 'Risk score exceeded threshold',
    description: 'Apex Textiles breached the 60-point high-risk threshold after failed EU sustainability audit.',
    supplier: 'Apex Textiles',
    flag: '🇮🇳',
    severity: 'high',
    status: 'reviewed',
    timeAgo: '5 hr ago',
    channel: 'email',
    note: 'Compliance team notified. Awaiting audit remediation plan.',
  },
  {
    id: 'al5',
    type: 'digest',
    title: 'Weekly risk digest ready',
    description: '7 suppliers reviewed · 3 score changes · 2 new critical signals this week.',
    severity: 'medium',
    status: 'snoozed',
    timeAgo: '1 day ago',
    channel: 'in_app',
  },
]

const ALL_TYPES = ['all', 'score_breach', 'critical_signal', 'watchlist', 'digest'] as const
type FilterType = typeof ALL_TYPES[number]

export default function AlertsNotifications() {
  const [alerts, setAlerts] = useState<AlertItem[]>(mockAlerts)
  const [expandedId, setExpandedId] = useState<string | null>('al1')
  const [filter, setFilter] = useState<FilterType>('all')
  const [noteInput, setNoteInput] = useState<Record<string, string>>({})
  const [showNoteFor, setShowNoteFor] = useState<string | null>(null)

  const filtered = filter === 'all' ? alerts : alerts.filter(a => a.type === filter)
  const newCount = alerts.filter(a => a.status === 'new').length

  const updateStatus = (id: string, status: AlertStatus) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, status } : a))
  }

  const addNote = (id: string) => {
    const text = noteInput[id]?.trim()
    if (!text) return
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, note: text } : a))
    setNoteInput(prev => ({ ...prev, [id]: '' }))
    setShowNoteFor(null)
  }

  return (
    <div className="rounded-xl flex flex-col"
      style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', height: '100%' }}>

      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'rgba(255,69,0,0.12)', border: '1px solid rgba(255,69,0,0.2)' }}>
            <Bell size={15} className="text-orange-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>Alerts &amp; Notifications</h2>
              {newCount > 0 && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{ background: 'rgba(239,68,68,0.15)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.3)' }}>
                  {newCount} new
                </span>
              )}
            </div>
            <p className="text-[10px] text-gray-500 mt-0.5">Stay informed without manual monitoring</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-mono text-orange-400"
            style={{ background: 'rgba(255,69,0,0.06)', border: '1px solid rgba(255,69,0,0.15)' }}>
            GET /alerts
          </div>
          <button className="p-1.5 rounded-lg transition-colors hover:bg-white/5"
            title="Notification preferences">
            <SlidersHorizontal size={13} className="text-gray-500" />
          </button>
        </div>
      </div>

      {/* Info cards row */}
      <div className="grid grid-cols-2 gap-2 px-5 pb-3">
        {[
          { label: 'ALERT TYPES',              text: 'Score threshold breach, new critical signal detected, supplier added to watchlist, weekly digest' },
          { label: 'DELIVERY CHANNELS',        text: 'In-app notification centre, email, Slack, Microsoft Teams webhook' },
          { label: 'ALERT MANAGEMENT',         text: 'Mark as reviewed, snooze, escalate to team member, add internal note' },
          { label: 'NOTIFICATION PREFERENCES', text: 'Per-category, per-supplier, per-channel preferences in Settings > Alerts' },
        ].map(card => (
          <div key={card.label} className="rounded-lg p-3"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border)' }}>
            <p className="text-[9px] font-bold tracking-widest text-gray-500 mb-1.5">{card.label}</p>
            <p className="text-[11px] text-gray-200 leading-snug">{card.text}</p>
          </div>
        ))}
      </div>

      {/* API badges */}
      <div className="flex items-center gap-2 px-5 pb-3">
        {['GET /alerts', 'PATCH /alerts/{id}/status'].map(badge => (
          <span key={badge} className="text-[10px] font-mono px-2 py-1 rounded-md"
            style={{ background: 'rgba(255,69,0,0.08)', color: '#fb923c', border: '1px solid rgba(255,69,0,0.2)' }}>
            {badge}
          </span>
        ))}
      </div>

      {/* Divider + routing note */}
      <div className="mx-5 mb-3" style={{ borderTop: '1px solid var(--border-2)' }} />
      <div className="flex items-start gap-2 px-5 pb-3">
        <Info size={11} className="text-gray-600 mt-0.5 shrink-0" />
        <p className="text-[10px] text-gray-500 leading-snug">
          Alerts can be routed to different team members based on supplier tier or category.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex items-center gap-1.5 px-5 pb-3 overflow-x-auto">
        {ALL_TYPES.map(t => {
          const count = t === 'all' ? alerts.length : alerts.filter(a => a.type === t).length
          const cfg = t !== 'all' ? typeConfig[t] : null
          return (
            <button key={t} onClick={() => setFilter(t)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-medium whitespace-nowrap transition-all"
              style={{
                background: filter === t ? (cfg?.bg ?? 'rgba(255,255,255,0.08)') : 'rgba(255,255,255,0.03)',
                color: filter === t ? (cfg?.color ?? '#ffffff') : '#6b7280',
                border: `1px solid ${filter === t ? (cfg?.color ?? 'rgba(255,255,255,0.15)') + '40' : 'rgba(255,255,255,0.06)'}`,
              }}>
              {t === 'all' ? 'All' : typeConfig[t].label}
              <span className="ml-0.5 opacity-70">{count}</span>
            </button>
          )
        })}
      </div>

      {/* Alert list */}
      <div className="flex-1 overflow-y-auto px-5 pb-5 space-y-2">
        {filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-10 text-center">
            <BellOff size={24} className="text-gray-700 mb-2" />
            <p className="text-xs text-gray-600">No alerts in this category</p>
          </div>
        )}

        {filtered.map(alert => {
          const expanded = expandedId === alert.id
          const sev = severityConfig[alert.severity]
          const typ = typeConfig[alert.type]
          const TypeIcon = typ.icon
          const ch = channelConfig[alert.channel]
          const ChIcon = ch.icon

          return (
            <div key={alert.id}
              className="rounded-lg p-3.5 cursor-pointer transition-all duration-200"
              style={{
                background: expanded ? 'rgba(255,255,255,0.04)' : 'rgba(255,255,255,0.02)',
                border: `1px solid ${expanded ? sev.border : 'rgba(255,255,255,0.06)'}`,
                opacity: alert.status === 'snoozed' ? 0.6 : 1,
              }}
              onClick={() => setExpandedId(expanded ? null : alert.id)}>

              <div className="flex items-start gap-3">
                {/* Type icon */}
                <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: typ.bg, border: `1px solid ${typ.color}25` }}>
                  <TypeIcon size={14} style={{ color: typ.color }} />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {alert.status === 'new' && (
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse inline-block shrink-0" />
                      )}
                      <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{alert.title}</p>
                    </div>
                    <ChevronRight size={12} className="text-gray-600 shrink-0 mt-0.5 transition-transform"
                      style={{ transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)' }} />
                  </div>

                  <div className="flex items-center gap-2 flex-wrap mb-1.5">
                    {alert.supplier && (
                      <span className="text-[10px] text-gray-400">{alert.flag} {alert.supplier}</span>
                    )}
                    <span className="text-gray-700 text-[10px]">·</span>
                    <span className="text-[10px]" style={{ color: typ.color }}>{typ.label}</span>
                    <span className="text-gray-700 text-[10px]">·</span>
                    <span className="text-[10px] text-gray-500">{alert.timeAgo}</span>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full ml-auto"
                      style={{ background: sev.bg, color: sev.color, border: `1px solid ${sev.border}` }}>
                      {sev.label}
                    </span>
                  </div>

                  {!expanded && (
                    <p className="text-[11px] text-gray-400 leading-snug line-clamp-2">{alert.description}</p>
                  )}

                  {expanded && (
                    <div className="space-y-3 animate-fade-in mt-1" onClick={e => e.stopPropagation()}>
                      <p className="text-[11px] text-gray-300 leading-relaxed">{alert.description}</p>

                      {/* Channel badge */}
                      <div className="flex items-center gap-1.5">
                        <ChIcon size={11} style={{ color: ch.color }} />
                        <span className="text-[10px]" style={{ color: ch.color }}>Delivered via {ch.label}</span>
                      </div>

                      {/* Existing note */}
                      {alert.note && (
                        <div className="rounded-lg p-2.5"
                          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-input)' }}>
                          <p className="text-[10px] font-semibold text-gray-400 mb-1">Internal note</p>
                          <p className="text-[11px] text-gray-300 leading-snug">{alert.note}</p>
                        </div>
                      )}

                      {/* Note input */}
                      {showNoteFor === alert.id && (
                        <div className="flex gap-2">
                          <input
                            className="flex-1 text-[11px] px-2.5 py-1.5 rounded-lg outline-none"
                            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-primary)' }}
                            placeholder="Add internal note…"
                            value={noteInput[alert.id] ?? ''}
                            onChange={e => setNoteInput(prev => ({ ...prev, [alert.id]: e.target.value }))}
                            onKeyDown={e => e.key === 'Enter' && addNote(alert.id)}
                          />
                          <button onClick={() => addNote(alert.id)}
                            className="text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105"
                            style={{ background: 'rgba(255,69,0,0.15)', color: '#fb923c', border: '1px solid rgba(255,69,0,0.3)' }}>
                            Save
                          </button>
                        </div>
                      )}

                      {/* Action buttons */}
                      <div className="flex items-center gap-2 flex-wrap">
                        {alert.status !== 'reviewed' && (
                          <button onClick={() => updateStatus(alert.id, 'reviewed')}
                            className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105"
                            style={{ background: 'rgba(52,211,153,0.1)', color: '#34d399', border: '1px solid rgba(52,211,153,0.2)' }}>
                            <CheckCheck size={10} /> Mark reviewed
                          </button>
                        )}
                        {alert.status !== 'snoozed' && (
                          <button onClick={() => updateStatus(alert.id, 'snoozed')}
                            className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105"
                            style={{ background: 'rgba(255,255,255,0.05)', color: '#9ca3af', border: '1px solid rgba(255,255,255,0.1)' }}>
                            <VolumeX size={10} /> Snooze
                          </button>
                        )}
                        <button onClick={() => updateStatus(alert.id, 'escalated')}
                          className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105"
                          style={{ background: 'rgba(167,139,250,0.1)', color: '#a78bfa', border: '1px solid rgba(167,139,250,0.2)' }}>
                          <UserPlus size={10} /> Escalate
                        </button>
                        <button onClick={() => setShowNoteFor(showNoteFor === alert.id ? null : alert.id)}
                          className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105"
                          style={{ background: 'rgba(255,255,255,0.04)', color: '#6b7280', border: '1px solid var(--border-input)' }}>
                          <MessageSquarePlus size={10} /> Add note
                        </button>
                        <button className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105 ml-auto"
                          style={{ background: 'rgba(255,255,255,0.04)', color: '#6b7280', border: '1px solid var(--border-input)' }}>
                          <ArrowUpRight size={10} /> View supplier
                        </button>
                      </div>

                      {/* Status badge */}
                      {alert.status !== 'new' && (
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
                            style={{
                              background: alert.status === 'reviewed' ? 'rgba(52,211,153,0.1)' : alert.status === 'escalated' ? 'rgba(167,139,250,0.1)' : 'rgba(255,255,255,0.05)',
                              color: alert.status === 'reviewed' ? '#34d399' : alert.status === 'escalated' ? '#a78bfa' : '#6b7280',
                            }}>
                            {alert.status}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
