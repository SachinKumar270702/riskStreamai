import { NextRequest, NextResponse } from 'next/server'

export type AlertStatus = 'new' | 'reviewed' | 'snoozed' | 'escalated'
export type AlertType   = 'score_breach' | 'critical_signal' | 'watchlist' | 'digest'
export type Channel     = 'in_app' | 'email' | 'slack' | 'teams'

export interface AlertRecord {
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

// Shared in-memory store (resets on cold start — fine for demo)
export const alertsStore: AlertRecord[] = [
  {
    id: 'al1',
    type: 'score_breach',
    title: 'Risk score exceeded critical threshold',
    description: 'ShenZhen Components crossed the 80-point critical threshold. Score is now 81 — immediate review recommended.',
    supplierId: 's2',
    supplierName: 'ShenZhen Components',
    supplierFlag: '🇨🇳',
    supplierTier: 1,
    category: 'Geopolitical',
    severity: 'critical',
    status: 'new',
    channel: 'in_app',
    createdAt: '2025-03-02T09:52:00Z',
    timeAgo: '8 min ago',
  },
  {
    id: 'al2',
    type: 'critical_signal',
    title: 'New critical signal detected',
    description: 'Port of Santos shipment halt confirmed — BrazilMet S.A. logistics disruption escalating. AI projects 340-ton shortfall.',
    supplierId: 's6',
    supplierName: 'BrazilMet S.A.',
    supplierFlag: '🇧🇷',
    supplierTier: 1,
    category: 'Labor',
    severity: 'critical',
    status: 'new',
    channel: 'slack',
    createdAt: '2025-03-02T09:38:00Z',
    timeAgo: '22 min ago',
  },
  {
    id: 'al3',
    type: 'watchlist',
    title: 'Supplier added to watchlist',
    description: 'KoreSemi Inc. was automatically added to your watchlist following a credit rating downgrade to BB+.',
    supplierName: 'KoreSemi Inc.',
    supplierFlag: '🇰🇷',
    supplierTier: 2,
    category: 'Financial',
    severity: 'high',
    status: 'new',
    channel: 'email',
    createdAt: '2025-03-02T09:00:00Z',
    timeAgo: '1 hr ago',
  },
  {
    id: 'al4',
    type: 'score_breach',
    title: 'Risk score exceeded high threshold',
    description: 'Apex Textiles breached the 60-point high-risk threshold after failing the EU CBAM sustainability audit.',
    supplierId: 's4',
    supplierName: 'Apex Textiles',
    supplierFlag: '🇮🇳',
    supplierTier: 2,
    category: 'Compliance',
    severity: 'high',
    status: 'reviewed',
    channel: 'email',
    createdAt: '2025-03-02T05:00:00Z',
    timeAgo: '5 hr ago',
    note: 'Compliance team notified. Awaiting audit remediation plan from supplier.',
    assignedTo: 'Sarah Chen',
  },
  {
    id: 'al5',
    type: 'critical_signal',
    title: 'Quality rejection rate anomaly',
    description: 'TechCore Manufacturing PCB rejection rate increased from 2.1% to 3.8% over 6 weeks — correlated with new hire surge.',
    supplierId: 's1',
    supplierName: 'TechCore Manufacturing',
    supplierFlag: '🇺🇸',
    supplierTier: 1,
    category: 'Operations',
    severity: 'medium',
    status: 'new',
    channel: 'in_app',
    createdAt: '2025-03-02T06:00:00Z',
    timeAgo: '4 hr ago',
  },
  {
    id: 'al6',
    type: 'digest',
    title: 'Weekly risk digest ready',
    description: '5 suppliers reviewed · 4 score changes · 3 new critical signals · 2 alerts resolved this week.',
    category: 'Digest',
    severity: 'medium',
    status: 'snoozed',
    channel: 'in_app',
    createdAt: '2025-03-01T08:00:00Z',
    timeAgo: '1 day ago',
  },
  {
    id: 'al7',
    type: 'watchlist',
    title: 'Watchlist supplier score improved',
    description: 'EuroSup GmbH risk score dropped to 27 (LOW) following successful ISO 9001 recertification and clean audit.',
    supplierId: 's3',
    supplierName: 'EuroSup GmbH',
    supplierFlag: '🇩🇪',
    supplierTier: 2,
    category: 'Compliance',
    severity: 'medium',
    status: 'reviewed',
    channel: 'email',
    createdAt: '2025-03-01T10:00:00Z',
    timeAgo: '1 day ago',
    note: 'Removed from watchlist. Scheduled next review for Q3 2025.',
  },
]

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const status   = searchParams.get('status')
  const type     = searchParams.get('type')
  const severity = searchParams.get('severity')

  let results = [...alertsStore]
  if (status   && status   !== 'all') results = results.filter(a => a.status   === status)
  if (type     && type     !== 'all') results = results.filter(a => a.type     === type)
  if (severity && severity !== 'all') results = results.filter(a => a.severity === severity)

  return NextResponse.json({
    success: true,
    timestamp: new Date().toISOString(),
    total: results.length,
    newCount: alertsStore.filter(a => a.status === 'new').length,
    filters: { status: status ?? 'all', type: type ?? 'all', severity: severity ?? 'all' },
    alerts: results,
  })
}
