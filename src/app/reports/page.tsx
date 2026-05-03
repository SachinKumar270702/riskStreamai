'use client'

import { useEffect, useState, useCallback } from 'react'
import Navbar from '@/components/Navbar'
import StatusBar from '@/components/StatusBar'
import {
  FileText, Download, RefreshCw, Clock, AlertTriangle, Info,
  Calendar, SlidersHorizontal, Mail, Zap, CheckCircle2,
  FileSpreadsheet, FileJson, FilePdf, ChevronRight, Plus, Bell
} from 'lucide-react'

type ReportType   = 'monthly_risk_summary' | 'supplier_tier_analysis' | 'top_risky_suppliers' | 'trend_report' | 'custom'
type ExportFormat = 'pdf' | 'excel' | 'csv' | 'json'
type ReportStatus = 'generating' | 'ready' | 'failed'

interface Report {
  id: string
  type: ReportType
  title: string
  format: ExportFormat
  status: ReportStatus
  createdAt: string
  sizeKb: number
  pages?: number
  rows?: number
  downloadUrl: string
}

const typeConfig: Record<ReportType, { label: string; color: string; bg: string }> = {
  monthly_risk_summary:   { label: 'Monthly Risk Summary',   color: '#ef4444', bg: 'rgba(239,68,68,0.1)'   },
  supplier_tier_analysis: { label: 'Supplier Tier Analysis', color: '#f97316', bg: 'rgba(249,115,22,0.1)'  },
  top_risky_suppliers:    { label: 'Top Risky Suppliers',    color: '#a78bfa', bg: 'rgba(167,139,250,0.1)' },
  trend_report:           { label: 'Trend Report',           color: '#34d399', bg: 'rgba(52,211,153,0.1)'  },
  custom:                 { label: 'Custom Report',          color: '#60a5fa', bg: 'rgba(96,165,250,0.1)'  },
}

const formatConfig: Record<ExportFormat, { label: string; color: string; icon: React.ElementType }> = {
  pdf:   { label: 'PDF',   color: '#ef4444', icon: FileText       },
  excel: { label: 'Excel', color: '#22c55e', icon: FileSpreadsheet },
  csv:   { label: 'CSV',   color: '#60a5fa', icon: FileText       },
  json:  { label: 'JSON',  color: '#f97316', icon: FileJson       },
}

const prebuiltReports: Array<{ type: ReportType; desc: string }> = [
  { type: 'monthly_risk_summary',   desc: 'Full org risk overview with supplier breakdowns and trend analysis' },
  { type: 'supplier_tier_analysis', desc: 'Risk distribution across Tier 1, 2, and 3 suppliers' },
  { type: 'top_risky_suppliers',    desc: 'Top 10 highest-risk suppliers with recommended actions' },
  { type: 'trend_report',           desc: 'Risk score trends over 30/60/90 days per supplier and category' },
]

export default function ReportsPage() {
  const [reports,      setReports]      = useState<Report[]>([])
  const [loading,      setLoading]      = useState(true)
  const [generating,   setGenerating]   = useState<string | null>(null)
  const [exporting,    setExporting]    = useState<string | null>(null)
  const [error,        setError]        = useState<string | null>(null)
  const [lastFetch,    setLastFetch]    = useState('')
  const [toast,        setToast]        = useState<string | null>(null)

  // Custom builder state
  const [customType,     setCustomType]     = useState<ReportType>('custom')
  const [customFormat,   setCustomFormat]   = useState<ExportFormat>('pdf')
  const [customDateRange, setCustomDateRange] = useState('30d')
  const [customTier,     setCustomTier]     = useState('all')
  const [customCategory, setCustomCategory] = useState('all')
  const [customRisk,     setCustomRisk]     = useState('all')
  const [scheduleFreq,   setScheduleFreq]   = useState('none')
  const [scheduleEmail,  setScheduleEmail]  = useState('')

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(null), 3000)
  }

  const fetchReports = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res  = await fetch('/api/reports/generate')
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setReports(data.reports)
      setLastFetch(new Date().toLocaleTimeString())
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load reports')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchReports() }, [fetchReports])

  const generateReport = async (type: ReportType, format: ExportFormat = 'pdf', filters = {}, schedule = 'none') => {
    setGenerating(type)
    try {
      const res  = await fetch('/api/reports/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, format, filters, schedule }),
      })
      const data = await res.json()
      if (data.success) {
        showToast(`"${data.report.title}" is being generated`)
        setTimeout(fetchReports, 1800)
      }
    } finally {
      setGenerating(null)
    }
  }

  const exportReport = async (id: string, title: string) => {
    setExporting(id)
    try {
      const res  = await fetch(`/api/reports/${id}/export`)
      const data = await res.json()
      if (data.success) showToast(`Export ready: ${title}`)
    } finally {
      setExporting(null)
    }
  }

  const handleCustomGenerate = () => {
    generateReport(customType, customFormat, {
      dateRange: customDateRange,
      tier: customTier,
      category: customCategory,
      riskLevel: customRisk,
    }, scheduleFreq)
  }

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-page)' }}>
      <Navbar />

      <main className="flex-1 px-6 pt-5 pb-4 overflow-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Reports &amp; Exports</h1>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Generate and share risk reports</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs"
              style={{ background: 'var(--bg-input)', border: '1px solid var(--border-input)', color: 'var(--text-secondary)' }}>
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse inline-block" />
              Live data
            </div>
            {lastFetch && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs"
                style={{ background: 'var(--bg-input)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                <Clock size={11} /> {lastFetch}
              </div>
            )}
            <button onClick={fetchReports} disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all hover:opacity-80 disabled:opacity-50"
              style={{ background: 'var(--bg-input)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
              <RefreshCw size={11} className={loading ? 'animate-spin' : ''} /> Refresh
            </button>
            {['POST /reports/generate', 'GET /reports/{id}/export'].map(b => (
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
            { label: 'PRE-BUILT REPORTS',      text: 'Monthly risk summary, supplier tier analysis, top 10 risky suppliers, trend report' },
            { label: 'CUSTOM REPORT BUILDER',  text: 'Filter by date range, supplier tier, category, risk level → export' },
            { label: 'EXPORT FORMATS',         text: 'PDF (boardroom ready), Excel/CSV (for analysts), JSON (for internal systems)' },
            { label: 'SCHEDULED REPORTS',      text: 'Set weekly / monthly auto-email reports to stakeholders' },
          ].map(card => (
            <div key={card.label} className="rounded-xl p-3"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <p className="text-[9px] font-bold tracking-widest mb-1.5" style={{ color: 'var(--text-muted)' }}>{card.label}</p>
              <p className="text-[11px] leading-snug" style={{ color: 'var(--text-primary)' }}>{card.text}</p>
            </div>
          ))}
        </div>

        {/* Routing note */}
        <div className="flex items-start gap-2 mb-5 px-3 py-2.5 rounded-xl"
          style={{ background: 'var(--bg-input)', border: '1px solid var(--border)' }}>
          <Info size={11} className="text-gray-500 mt-0.5 shrink-0" />
          <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
            Reports are white-labelled with your company logo by default.
          </p>
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl text-sm text-red-400 flex items-center gap-2"
            style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
            <AlertTriangle size={14} /> {error}
            <button onClick={fetchReports} className="ml-auto text-xs underline">Retry</button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Left: Pre-built + Custom builder */}
          <div className="lg:col-span-1 space-y-4">

            {/* Pre-built reports */}
            <div className="rounded-xl p-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <p className="text-xs font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Pre-built Reports</p>
              <div className="space-y-2">
                {prebuiltReports.map(r => {
                  const cfg = typeConfig[r.type]
                  const isGen = generating === r.type
                  return (
                    <div key={r.type} className="rounded-lg p-3"
                      style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                          style={{ background: cfg.bg, color: cfg.color }}>
                          {cfg.label}
                        </span>
                        <button onClick={() => generateReport(r.type)} disabled={!!generating}
                          className="flex items-center gap-1 text-[10px] px-2 py-1 rounded-lg font-medium transition-all hover:scale-105 disabled:opacity-50 shrink-0"
                          style={{ background: 'rgba(255,69,0,0.12)', color: '#fb923c', border: '1px solid rgba(255,69,0,0.25)' }}>
                          {isGen ? <RefreshCw size={9} className="animate-spin" /> : <Plus size={9} />}
                          Generate
                        </button>
                      </div>
                      <p className="text-[10px] leading-snug" style={{ color: 'var(--text-muted)' }}>{r.desc}</p>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Custom builder */}
            <div className="rounded-xl p-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="flex items-center gap-2 mb-3">
                <SlidersHorizontal size={13} className="text-orange-400" />
                <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>Custom Report Builder</p>
              </div>
              <div className="space-y-2.5">
                {[
                  { label: 'Report Type', value: customType, setter: setCustomType, options: [
                    { v: 'custom', l: 'Custom' }, { v: 'monthly_risk_summary', l: 'Monthly Risk' },
                    { v: 'trend_report', l: 'Trend Report' }, { v: 'top_risky_suppliers', l: 'Top Risky' },
                  ]},
                  { label: 'Format', value: customFormat, setter: setCustomFormat, options: [
                    { v: 'pdf', l: 'PDF' }, { v: 'excel', l: 'Excel' }, { v: 'csv', l: 'CSV' }, { v: 'json', l: 'JSON' },
                  ]},
                  { label: 'Date Range', value: customDateRange, setter: setCustomDateRange, options: [
                    { v: '7d', l: 'Last 7 days' }, { v: '30d', l: 'Last 30 days' },
                    { v: '60d', l: 'Last 60 days' }, { v: '90d', l: 'Last 90 days' },
                  ]},
                  { label: 'Supplier Tier', value: customTier, setter: setCustomTier, options: [
                    { v: 'all', l: 'All Tiers' }, { v: '1', l: 'Tier 1' }, { v: '2', l: 'Tier 2' }, { v: '3', l: 'Tier 3' },
                  ]},
                  { label: 'Category', value: customCategory, setter: setCustomCategory, options: [
                    { v: 'all', l: 'All Categories' }, { v: 'geopolitical', l: 'Geopolitical' },
                    { v: 'financial', l: 'Financial' }, { v: 'compliance', l: 'Compliance' }, { v: 'labor', l: 'Labor' },
                  ]},
                  { label: 'Risk Level', value: customRisk, setter: setCustomRisk, options: [
                    { v: 'all', l: 'All Levels' }, { v: 'critical', l: 'Critical' },
                    { v: 'high', l: 'High' }, { v: 'medium', l: 'Medium' }, { v: 'low', l: 'Low' },
                  ]},
                ].map(field => (
                  <div key={field.label}>
                    <label className="text-[10px] font-medium mb-1 block" style={{ color: 'var(--text-muted)' }}>{field.label}</label>
                    <select value={field.value} onChange={e => (field.setter as any)(e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg outline-none cursor-pointer"
                      style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border-input)', color: 'var(--text-primary)' }}>
                      {field.options.map(o => <option key={o.v} value={o.v}>{o.l}</option>)}
                    </select>
                  </div>
                ))}

                {/* Schedule */}
                <div style={{ borderTop: '1px solid var(--border-2)', paddingTop: '10px' }}>
                  <label className="text-[10px] font-medium mb-1 block" style={{ color: 'var(--text-muted)' }}>Schedule</label>
                  <select value={scheduleFreq} onChange={e => setScheduleFreq(e.target.value)}
                    className="w-full text-xs px-2.5 py-1.5 rounded-lg outline-none cursor-pointer mb-2"
                    style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border-input)', color: 'var(--text-primary)' }}>
                    <option value="none">No schedule</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                  {scheduleFreq !== 'none' && (
                    <input type="email" placeholder="Stakeholder email…" value={scheduleEmail}
                      onChange={e => setScheduleEmail(e.target.value)}
                      className="w-full text-xs px-2.5 py-1.5 rounded-lg outline-none"
                      style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border-input)', color: 'var(--text-primary)' }} />
                  )}
                </div>

                <button onClick={handleCustomGenerate} disabled={!!generating}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all hover:opacity-90 disabled:opacity-50"
                  style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)', color: '#fff' }}>
                  {generating === 'custom' ? <RefreshCw size={12} className="animate-spin" /> : <Zap size={12} />}
                  Generate Custom Report
                </button>
              </div>
            </div>
          </div>

          {/* Right: Report history */}
          <div className="lg:col-span-2">
            <div className="rounded-xl p-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="flex items-center justify-between mb-4">
                <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>Generated Reports</p>
                <span className="text-[10px] font-mono text-orange-400 px-2 py-0.5 rounded"
                  style={{ background: 'rgba(255,69,0,0.08)', border: '1px solid rgba(255,69,0,0.15)' }}>
                  POST /reports/generate
                </span>
              </div>

              {loading ? (
                <div className="space-y-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="rounded-xl animate-pulse"
                      style={{ background: 'var(--bg-card-2)', height: 72 }} />
                  ))}
                </div>
              ) : reports.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center">
                  <FileText size={28} className="mb-3" style={{ color: 'var(--text-faint)' }} />
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No reports yet. Generate one above.</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {reports.map(report => {
                    const tc  = typeConfig[report.type]
                    const fc  = formatConfig[report.format]
                    const FmtIcon = fc.icon
                    const isExp = exporting === report.id
                    const date = new Date(report.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

                    return (
                      <div key={report.id} className="rounded-xl p-3.5 flex items-center gap-3"
                        style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>

                        {/* Format icon */}
                        <div className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
                          style={{ background: `${fc.color}15`, border: `1px solid ${fc.color}25` }}>
                          <FmtIcon size={16} style={{ color: fc.color }} />
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                            <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{report.title}</p>
                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full shrink-0"
                              style={{ background: tc.bg, color: tc.color }}>{tc.label}</span>
                          </div>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[10px] font-medium uppercase" style={{ color: fc.color }}>{fc.label}</span>
                            <span style={{ color: 'var(--text-faint)' }}>·</span>
                            <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{date}</span>
                            {report.sizeKb > 0 && <>
                              <span style={{ color: 'var(--text-faint)' }}>·</span>
                              <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>
                                {report.sizeKb > 1000 ? `${(report.sizeKb / 1024).toFixed(1)} MB` : `${report.sizeKb} KB`}
                              </span>
                            </>}
                            {report.pages && <>
                              <span style={{ color: 'var(--text-faint)' }}>·</span>
                              <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{report.pages} pages</span>
                            </>}
                            {report.rows && <>
                              <span style={{ color: 'var(--text-faint)' }}>·</span>
                              <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{report.rows} rows</span>
                            </>}
                          </div>
                        </div>

                        {/* Status + action */}
                        <div className="flex items-center gap-2 shrink-0">
                          {report.status === 'generating' && (
                            <span className="flex items-center gap-1 text-[10px] text-orange-400">
                              <RefreshCw size={10} className="animate-spin" /> Generating…
                            </span>
                          )}
                          {report.status === 'ready' && (
                            <button onClick={() => exportReport(report.id, report.title)} disabled={isExp}
                              className="flex items-center gap-1.5 text-[10px] px-3 py-1.5 rounded-lg font-medium transition-all hover:scale-105 disabled:opacity-50"
                              style={{ background: 'rgba(255,69,0,0.12)', color: '#fb923c', border: '1px solid rgba(255,69,0,0.25)' }}>
                              {isExp ? <RefreshCw size={10} className="animate-spin" /> : <Download size={10} />}
                              Export
                            </button>
                          )}
                          {report.status === 'failed' && (
                            <span className="text-[10px] text-red-400">Failed</span>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              {/* Export endpoint hint */}
              <div className="flex items-center gap-2 mt-4 pt-3" style={{ borderTop: '1px solid var(--border-2)' }}>
                <span className="text-[10px] font-mono text-orange-400 px-2 py-0.5 rounded"
                  style={{ background: 'rgba(255,69,0,0.08)', border: '1px solid rgba(255,69,0,0.15)' }}>
                  GET /reports/&#123;id&#125;/export
                </span>
                <ChevronRight size={10} style={{ color: 'var(--text-faint)' }} />
                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Returns signed download URL</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <StatusBar />

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium shadow-xl animate-slide-up z-50"
          style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)', color: '#fff' }}>
          <CheckCircle2 size={15} /> {toast}
        </div>
      )}
    </div>
  )
}
