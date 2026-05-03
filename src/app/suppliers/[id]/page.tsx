'use client'

import { useEffect, useState } from 'react'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import Navbar from '@/components/Navbar'
import StatusBar from '@/components/StatusBar'
import SupplierProfile from '@/components/SupplierProfile'
import RiskScoreBreakdown from '@/components/RiskScoreBreakdown'
import SignalFeed from '@/components/SignalFeed'
import RiskTimeline from '@/components/RiskTimeline'
import { suppliersData, getRiskColor, type Supplier, type Signal } from '@/lib/supplierData'
import {
  ArrowLeft, ChevronRight, RefreshCw, Clock, AlertTriangle,
  Newspaper, Twitter, FileText, Bot, Filter
} from 'lucide-react'

const typeColors: Record<string, { color: string; bg: string; label: string }> = {
  news:   { color: '#60a5fa', bg: 'rgba(96,165,250,0.1)',   label: 'News'    },
  social: { color: '#a78bfa', bg: 'rgba(167,139,250,0.1)',  label: 'Social'  },
  filing: { color: '#34d399', bg: 'rgba(52,211,153,0.1)',   label: 'Filing'  },
  ai:     { color: '#FF6B35', bg: 'rgba(255,107,53,0.1)',   label: 'AI Flag' },
}

const impactColors: Record<string, string> = {
  critical: '#ef4444', high: '#f97316', medium: '#eab308', low: '#22c55e',
}

export default function SupplierDetailPage({ params }: { params: { id: string } }) {
  const { id } = params

  const [supplier,   setSupplier]   = useState<Supplier | null>(null)
  const [signals,    setSignals]    = useState<Signal[]>([])
  const [loadingSup, setLoadingSup] = useState(true)
  const [loadingSig, setLoadingSig] = useState(true)
  const [error,      setError]      = useState<string | null>(null)
  const [lastFetch,  setLastFetch]  = useState('')
  const [sigFilter,  setSigFilter]  = useState<string>('all')
  const [impFilter,  setImpFilter]  = useState<string>('all')

  const fetchSupplier = async () => {
    setLoadingSup(true)
    try {
      const res  = await fetch(`/api/suppliers/${id}`)
      const data = await res.json()
      if (!data.success) { setError(data.error); return }
      setSupplier(data.supplier)
      setLastFetch(new Date().toLocaleTimeString())
    } catch {
      setError('Failed to load supplier')
    } finally {
      setLoadingSup(false)
    }
  }

  const fetchSignals = async () => {
    setLoadingSig(true)
    try {
      const p = new URLSearchParams()
      if (sigFilter !== 'all') p.set('type',   sigFilter)
      if (impFilter !== 'all') p.set('impact', impFilter)
      const res  = await fetch(`/api/suppliers/${id}/signals?${p}`)
      const data = await res.json()
      if (data.success) setSignals(data.signals)
    } catch { /* silent */ } finally {
      setLoadingSig(false)
    }
  }

  useEffect(() => { fetchSupplier() }, [id])
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (supplier) fetchSignals() }, [supplier, sigFilter, impFilter])

  if (!loadingSup && !supplier && error) return notFound()

  const all  = suppliersData
  const idx  = all.findIndex(s => s.id === id)
  const prev = all[idx - 1]
  const next = all[idx + 1]
  const risk = supplier ? getRiskColor(supplier.riskLevel) : null

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-page)' }}>
      <Navbar />
      <main className="flex-1 px-6 pt-5 pb-4">

        {/* Breadcrumb */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/suppliers" className="flex items-center gap-1.5 text-gray-500 hover:text-orange-400 transition-colors">
              <ArrowLeft size={14} /> Suppliers
            </Link>
            <ChevronRight size={12} className="text-gray-700" />
            <span className="text-white font-medium">{supplier?.name ?? '…'}</span>
            {risk && (
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full ml-1"
                style={{ background: risk.bg, color: risk.color, border: `1px solid ${risk.border}` }}>
                {risk.label}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {prev && (
              <Link href={`/suppliers/${prev.id}`}
                className="flex items-center gap-1.5 text-[10px] px-3 py-1.5 rounded-lg text-gray-400 hover:text-white transition-all"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <ArrowLeft size={11} /> {prev.name}
              </Link>
            )}
            {next && (
              <Link href={`/suppliers/${next.id}`}
                className="flex items-center gap-1.5 text-[10px] px-3 py-1.5 rounded-lg text-gray-400 hover:text-white transition-all"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                {next.name} <ChevronRight size={11} />
              </Link>
            )}
          </div>
        </div>

        {/* Page header */}
        <div className="flex items-center justify-between mb-5">
          <div>
            <h1 className="text-xl font-bold text-white">Supplier Intelligence</h1>
            <p className="text-xs text-gray-500 mt-0.5">Deep dive into individual suppliers</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap justify-end">
            {lastFetch && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-500"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
                <Clock size={11} /> {lastFetch}
              </div>
            )}
            <button onClick={() => { fetchSupplier(); fetchSignals() }} disabled={loadingSup}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-400 transition-all hover:text-white disabled:opacity-50"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <RefreshCw size={11} className={loadingSup ? 'animate-spin' : ''} /> Refresh
            </button>
            {[`GET /suppliers/${id}`, `GET /suppliers/${id}/signals`].map(badge => (
              <code key={badge} className="text-[10px] px-2.5 py-1.5 rounded font-mono"
                style={{ background: 'rgba(255,69,0,0.08)', color: '#FF6B35', border: '1px solid rgba(255,69,0,0.15)' }}>
                {badge}
              </code>
            ))}
          </div>
        </div>

        {/* Error banner */}
        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl text-sm text-red-400 flex items-center gap-2"
            style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
            <AlertTriangle size={14} /> {error}
          </div>
        )}

        {/* Loading skeleton */}
        {loadingSup && (
          <div className="space-y-4">
            {[120, 80, 200].map(h => (
              <div key={h} className="rounded-xl animate-pulse"
                style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)', height: h }} />
            ))}
          </div>
        )}

        {/* Content */}
        {!loadingSup && supplier && (
          <>
            {/* Signals API panel */}
            <div className="rounded-xl p-4 mb-4"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
                <div className="flex items-center gap-2">
                  <p className="text-xs font-semibold text-white">Live Signals</p>
                  <span className="text-[10px] font-mono text-orange-400 px-2 py-0.5 rounded"
                    style={{ background: 'rgba(255,69,0,0.08)', border: '1px solid rgba(255,69,0,0.15)' }}>
                    GET /suppliers/{id}/signals
                  </span>
                  {loadingSig && <RefreshCw size={11} className="text-gray-600 animate-spin" />}
                </div>
                <div className="flex items-center gap-2">
                  <Filter size={11} className="text-gray-600" />
                  <select value={sigFilter} onChange={e => setSigFilter(e.target.value)}
                    className="text-[10px] px-2 py-1 rounded-lg outline-none cursor-pointer"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#9ca3af' }}>
                    <option value="all">All types</option>
                    <option value="news">News</option>
                    <option value="social">Social</option>
                    <option value="filing">Filing</option>
                    <option value="ai">AI Flag</option>
                  </select>
                  <select value={impFilter} onChange={e => setImpFilter(e.target.value)}
                    className="text-[10px] px-2 py-1 rounded-lg outline-none cursor-pointer"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#9ca3af' }}>
                    <option value="all">All impact</option>
                    <option value="critical">Critical</option>
                    <option value="high">High</option>
                    <option value="medium">Medium</option>
                    <option value="low">Low</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                {signals.length === 0 && !loadingSig && (
                  <p className="text-xs text-gray-600 text-center py-4">No signals match the current filters</p>
                )}
                {signals.map(sig => {
                  const tc = typeColors[sig.type] ?? typeColors.news
                  const ic = impactColors[sig.impact] ?? '#6b7280'
                  return (
                    <div key={sig.id} className="rounded-lg p-3 flex items-start gap-3"
                      style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.06)' }}>
                      <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0 mt-0.5"
                        style={{ background: tc.bg, border: `1px solid ${tc.color}25` }}>
                        {sig.type === 'news'   && <Newspaper size={12} style={{ color: tc.color }} />}
                        {sig.type === 'social' && <Twitter   size={12} style={{ color: tc.color }} />}
                        {sig.type === 'filing' && <FileText  size={12} style={{ color: tc.color }} />}
                        {sig.type === 'ai'     && <Bot       size={12} style={{ color: tc.color }} />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-0.5">
                          <p className="text-xs font-semibold text-white leading-snug">{sig.title}</p>
                          <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0"
                            style={{ background: `${ic}18`, color: ic, border: `1px solid ${ic}30` }}>
                            {sig.impact.toUpperCase()}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-[10px] font-medium" style={{ color: tc.color }}>{tc.label}</span>
                          <span className="text-gray-700">·</span>
                          <span className="text-[10px] text-gray-500">{sig.source}</span>
                          <span className="text-gray-700">·</span>
                          <span className="text-[10px] text-gray-600">{sig.timeAgo}</span>
                        </div>
                        <p className="text-[11px] text-gray-400 leading-snug line-clamp-2">{sig.summary}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="mb-4"><SupplierProfile supplier={supplier} /></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
              <RiskScoreBreakdown supplier={supplier} />
              <SignalFeed supplier={supplier} />
            </div>
            <RiskTimeline supplier={supplier} />
          </>
        )}

      </main>
      <StatusBar />
    </div>
  )
}
