import { NextRequest, NextResponse } from 'next/server'
import { reportsStore, type ReportType, type ExportFormat } from '@/lib/reportsStore'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { type = 'custom', format = 'pdf', title, filters = {}, schedule = 'none' } = body

  const validTypes: ReportType[]   = ['monthly_risk_summary', 'supplier_tier_analysis', 'top_risky_suppliers', 'trend_report', 'custom']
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

  const newReport: {
    id: string
    type: ReportType
    title: string
    format: ExportFormat
    status: 'generating' | 'ready' | 'failed'
    createdAt: string
    sizeKb: number
    downloadUrl: string
    filters: Record<string, string>
  } = {
    id: `rpt${Date.now()}`,
    type: type as ReportType,
    title: reportTitles[type as ReportType],
    format: format as ExportFormat,
    status: 'generating' as const,
    createdAt: new Date().toISOString(),
    sizeKb: 0,
    downloadUrl: '',
    filters,
  }

  reportsStore.unshift(newReport)

  setTimeout(() => {
    newReport.status      = 'ready'
    newReport.sizeKb      = Math.floor(Math.random() * 1200) + 200
    newReport.downloadUrl = `/api/reports/${newReport.id}/export`
  }, 1500)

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
