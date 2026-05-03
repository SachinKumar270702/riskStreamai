'use client'

import { useState } from 'react'
import { Newspaper, Twitter, FileText, Bot, ExternalLink, ChevronRight, RefreshCw, Zap } from 'lucide-react'
import { type Supplier, type Signal, getRiskColor } from '@/lib/supplierData'

const typeConfig = {
  news:   { icon: Newspaper, label: 'News',    color: '#60a5fa', bg: 'rgba(96,165,250,0.1)'  },
  social: { icon: Twitter,   label: 'Social',  color: '#a78bfa', bg: 'rgba(167,139,250,0.1)' },
  filing: { icon: FileText,  label: 'Filing',  color: '#34d399', bg: 'rgba(52,211,153,0.1)'  },
  ai:     { icon: Bot,       label: 'AI Flag', color: '#FF6B35', bg: 'rgba(255,107,53,0.1)'  },
}

const ALL_TYPES = ['all', 'news', 'social', 'filing', 'ai'] as const
type FilterType = typeof ALL_TYPES[number]

function SignalCard({ signal, expanded, onToggle }: { signal: Signal; expanded: boolean; onToggle: () => void }) {
  const risk = getRiskColor(signal.impact)
  const type = typeConfig[signal.type]
  const TypeIcon = type.icon

  return (
    <div onClick={onToggle}
      className="rounded-lg p-3.5 cursor-pointer transition-all duration-200 group"
      style={{
        background: expanded ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.025)',
        border: `1px solid ${expanded ? risk.border : 'rgba(255,255,255,0.06)'}`,
      }}>

      <div className="flex items-start gap-3">
        {/* Type icon */}
        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
          style={{ background: type.bg, border: `1px solid ${type.color}25` }}>
          <TypeIcon size={14} style={{ color: type.color }} />
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>
              {signal.title}
            </p>
            <ChevronRight size={12} className="text-gray-600 shrink-0 mt-0.5 transition-transform"
              style={{ transform: expanded ? 'rotate(90deg)' : 'rotate(0deg)' }} />
          </div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-medium" style={{ color: type.color }}>{type.label}</span>
            <span className="text-gray-700">·</span>
            <span className="text-[10px] text-gray-500">{signal.source}</span>
            <span className="text-gray-700">·</span>
            <span className="text-[10px] text-gray-600">{signal.timeAgo}</span>
            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full ml-auto"
              style={{ background: risk.bg, color: risk.color, border: `1px solid ${risk.border}` }}>
              {risk.label}
            </span>
          </div>

          {!expanded && (
            <p className="text-[11px] text-gray-400 leading-snug line-clamp-2">{signal.summary}</p>
          )}

          {expanded && (
            <div className="space-y-3 animate-fade-in mt-1">
              <p className="text-[11px] text-gray-300 leading-relaxed">{signal.summary}</p>

              {signal.aiReasoning && (
                <div className="rounded-lg p-3"
                  style={{ background: 'rgba(255,107,53,0.08)', border: '1px solid rgba(255,107,53,0.2)' }}>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Bot size={11} className="text-orange-400" />
                    <span className="text-[10px] font-semibold text-orange-400">AI Reasoning</span>
                  </div>
                  <p className="text-[11px] text-orange-200 leading-relaxed">{signal.aiReasoning}</p>
                </div>
              )}

              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105"
                  style={{ background: 'rgba(255,255,255,0.06)', color: '#9ca3af', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <ExternalLink size={10} /> View Source
                </button>
                <button className="flex items-center gap-1 text-[10px] px-2.5 py-1.5 rounded-lg font-medium transition-all hover:scale-105"
                  style={{ background: risk.bg, color: risk.color, border: `1px solid ${risk.border}` }}>
                  Flag for Review
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function SignalFeed({ supplier }: { supplier: Supplier }) {
  const [filter, setFilter] = useState<FilterType>('all')
  const [expandedId, setExpandedId] = useState<string | null>(supplier.signals[0]?.id ?? null)
  const [refreshing, setRefreshing] = useState(false)

  const filtered = filter === 'all' ? supplier.signals : supplier.signals.filter(s => s.type === filter)

  const handleRefresh = () => {
    setRefreshing(true)
    setTimeout(() => setRefreshing(false), 800)
  }

  return (
    <div className="rounded-xl p-5 flex flex-col gap-4 transition-all duration-300"
      style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>Signal Feed</h3>
            <div className="flex items-center gap-1">
              <div className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
              <span className="text-[10px] text-orange-400 font-medium">LIVE</span>
            </div>
          </div>
          <p className="text-[11px] text-gray-500 mt-0.5">AI-curated · {supplier.signals.length} signals detected</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1 text-[10px] font-bold px-2 py-1 rounded-full"
            style={{ background: 'rgba(255,107,53,0.12)', color: '#FF6B35', border: '1px solid rgba(255,107,53,0.25)' }}>
            <Zap size={9} /> {supplier.signals.filter(s => s.impact === 'critical').length} Critical
          </span>
          <button onClick={handleRefresh}
            className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:scale-110"
            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--border-input)' }}>
            <RefreshCw size={12} className={`text-gray-400 ${refreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Type filters */}
      <div className="flex items-center gap-1.5 flex-wrap">
        {ALL_TYPES.map(t => {
          const cfg = t !== 'all' ? typeConfig[t] : null
          const count = t === 'all' ? supplier.signals.length : supplier.signals.filter(s => s.type === t).length
          if (count === 0 && t !== 'all') return null
          return (
            <button key={t} onClick={() => setFilter(t)}
              className="flex items-center gap-1.5 text-[10px] px-2.5 py-1.5 rounded-lg font-medium capitalize transition-all"
              style={{
                background: filter === t ? (cfg?.bg ?? 'rgba(255,255,255,0.12)') : 'rgba(255,255,255,0.03)',
                color: filter === t ? (cfg?.color ?? '#fff') : '#6b7280',
                border: `1px solid ${filter === t ? (cfg?.color ?? '#fff') + '40' : 'rgba(255,255,255,0.07)'}`,
              }}>
              {cfg && <cfg.icon size={10} />}
              {t === 'all' ? 'All' : cfg?.label} <span className="opacity-60">({count})</span>
            </button>
          )
        })}
      </div>

      {/* Feed */}
      <div className="space-y-2 overflow-auto" style={{ maxHeight: 520 }}>
        {filtered.length === 0 ? (
          <div className="text-center py-8 text-gray-600 text-sm">No {filter} signals for this supplier</div>
        ) : (
          filtered.map(sig => (
            <SignalCard key={sig.id} signal={sig}
              expanded={expandedId === sig.id}
              onToggle={() => setExpandedId(expandedId === sig.id ? null : sig.id)} />
          ))
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2"
        style={{ borderTop: '1px solid var(--border-2)' }}>
        <code className="text-[10px] px-2 py-1 rounded font-mono"
          style={{ background: 'rgba(255,69,0,0.08)', color: '#FF6B35', border: '1px solid rgba(255,69,0,0.15)' }}>
          GET /suppliers/{supplier.id}/signals
        </code>
        <span className="text-[10px] text-gray-600">Click any signal for AI reasoning</span>
      </div>
    </div>
  )
}
