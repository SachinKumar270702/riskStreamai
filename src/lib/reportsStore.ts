export type ReportType       = 'monthly_risk_summary' | 'supplier_tier_analysis' | 'top_risky_suppliers' | 'trend_report' | 'custom'
export type ExportFormat     = 'pdf' | 'excel' | 'csv' | 'json'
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

export const reportsStore: GeneratedReport[] = [
  {
    id: 'rpt1', type: 'monthly_risk_summary',
    title: 'Monthly Risk Summary — March 2025',
    format: 'pdf', status: 'ready',
    createdAt: '2025-03-01T08:00:00Z', sizeKb: 842, pages: 14,
    downloadUrl: '/api/reports/rpt1/export',
  },
  {
    id: 'rpt2', type: 'supplier_tier_analysis',
    title: 'Supplier Tier Analysis — Q1 2025',
    format: 'excel', status: 'ready',
    createdAt: '2025-03-01T09:00:00Z', sizeKb: 1240, rows: 312,
    downloadUrl: '/api/reports/rpt2/export',
  },
  {
    id: 'rpt3', type: 'top_risky_suppliers',
    title: 'Top 10 Risky Suppliers — March 2025',
    format: 'pdf', status: 'ready',
    createdAt: '2025-03-02T07:30:00Z', sizeKb: 560, pages: 8,
    downloadUrl: '/api/reports/rpt3/export',
  },
  {
    id: 'rpt4', type: 'trend_report',
    title: 'Risk Trend Report — 90 Day',
    format: 'json', status: 'ready',
    createdAt: '2025-03-02T08:00:00Z', sizeKb: 98,
    downloadUrl: '/api/reports/rpt4/export',
  },
]
