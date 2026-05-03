import { NextRequest, NextResponse } from 'next/server'

export type ReportType = 'monthly_risk_summary' | 'supplier_tier_analysis' | 'top_risky_suppliers' | 'trend_report' | 'custom'
export type ExportFormat = 'pdf' | 'excel' | 'csv' | 'json'
export type ScheduleFrequency = 'weekly' | 'monthly' | 'none'

export interface GeneratedReport {
  id: string
  type: ReportType
  title: string
  format: ExportFormat
  status: 'generating' | 'ready' | 'failed'
  createdAt: string
  sizeKb: number
  pages?: number
  rows?: number
  downloadUrl: string
  filters?: Record<string, string>
}

// In-memory store
export const reportsStore: GeneratedReport[] = [
  {
    id: 'rpt1',
    type: 'monthly_risk_summary',
    title: 'Monthly Risk Summary — March 2025',
    format: 'pdf',
    status: 'ready',
    createdAt: '2025-03-01T08:00:00Z',
    sizeKb: 842,
    pages: 14,
    downloadUrl: '/api/reports/rpt1/export',
  },
  {
    id: 'rpt2',
    type: 'supplier_tier_analysis',
    title: 'Supplier Tier Analysis — Q1 2025',
    format: 'excel',
    status: 'ready',
    createdAt: '2025-03-01T09:00:00Z',
    sizeKb: 1240,
    rows: 312,
    downloadUrl: '/api/reports/rpt2/export',
  },
  {
    id: 'rpt3',
    type: 'top_risky_suppliers',
    title: 'Top 10 Risky Suppliers — March 2025',
    format: 'pdf',
    status: 'ready',
    createdAt: '2025-03-02T07:30:00Z',
    sizeKb: 560,
    pages: 8,
    downloadUrl: '/api/reports/rpt3/export',
  },
  {
    id: 'rpt4',
    type: 'trend_report',
    title: 'Risk Trend Report — 90 Day',
    format: 'json',
    status: 'ready',
    createdAt: '2025-03-02T08:00:00Z',
    sizeKb: 98,
    downloadUrl: '/api/reports/rpt4/export',
  },
]

export async function POST(req: NextRequest) {
  const body = await req.json()
  const {
    type = 'custom',
    format = 'pdf',
    title,
    filters = {},
    schedule = 'none',
  } = body

  const validTypes: ReportType[] = ['monthly_risk_summary', 'supplier_tier_analysis', 'top_risky_suppliers', 'trend_report', 'custom']
  const validFormats: ExportFormat[] = ['pdf', 'excel', 'csv', 'json']

  if (!validTypes.includes(type)) {
    return NextResponse.json({ success: false, error: `Invalid type. Must be one of: ${validTypes.join(', ')}` }, { status: 400 })
  }
  if (!validFormats.includes(format)) {
    return NextResponse.json({ success: false, error: `Invalid format. Must be one of: ${validFormats.join(', ')}` }, { status: 400 })
  }

  const reportTitles: Record<ReportType, string> = {
    monthly_risk_summary:   `Monthly Risk Summary — ${new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' })}`,
    supplier_tier_analysis: `Supplier Tier Analysis — ${new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' })}`,
    top_risky_suppliers:    `Top 10 Risky Suppliers — ${new Date().toLocaleString('en-US', { month: 'long', year: 'numeric' })}`,
    trend_report:           `Risk Trend Report — ${filters.dateRange ?? '30 Day'}`,
    custom:                 title ?? 'Custom Report',
  }

  const newReport: GeneratedReport = {
    id: `rpt${Date.now()}`,
    type,
    title: reportTitles[type as ReportType],
    format,
    status: 'generating',
    createdAt: new Date().toISOString(),
    sizeKb: 0,
    downloadUrl: '',
    filters,
  }

  // Simulate async generation — mark ready after creation
  setTimeout(() => {
    newReport.status = 'ready'
    newReport.sizeKb = Math.floor(Math.random() * 1200) + 200
    newReport.pages = format === 'pdf' ? Math.floor(Math.random() * 20) + 4 : undefined
    newReport.rows  = format !== 'pdf' ? Math.floor(Math.random() * 500) + 50 : undefined
    newReport.downloadUrl = `/api/reports/${newReport.id}/export`
    reportsStore.unshift(newReport)
  }, 1500)

  reportsStore.unshift(newReport)

  return NextResponse.json({
    success: true,
    message: `Report "${newReport.title}" is being generated`,
    report: newReport,
    schedule,
  }, { status: 202 })
}

export async function GET() {
  return NextResponse.json({
    success: true,
    total: reportsStore.length,
    reports: reportsStore,
  })
}
