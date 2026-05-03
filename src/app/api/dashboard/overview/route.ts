import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    success: true,
    timestamp: new Date().toISOString(),
    overview: {
      totalSuppliers: 5,
      activeAlerts: 7,
      avgRiskScore: 60.6,
      riskDistribution: {
        critical: 2,
        high: 1,
        medium: 1,
        low: 1,
      },
      totalSpend: '$39.0M',
      suppliersAtRisk: 3,
      newSignalsToday: 12,
      resolvedAlertsThisWeek: 4,
    },
    kpis: [
      { id: 'avg_risk',       label: 'Avg Risk Score',       value: 60.6,  unit: '/100',  trend: 'up',   change: '+3.2',  color: '#f97316' },
      { id: 'critical',       label: 'Critical Suppliers',   value: 2,     unit: '',      trend: 'up',   change: '+1',    color: '#ef4444' },
      { id: 'signals_today',  label: 'Signals Today',        value: 12,    unit: '',      trend: 'up',   change: '+5',    color: '#eab308' },
      { id: 'total_spend',    label: 'Total Annual Spend',   value: 39.0,  unit: 'M USD', trend: 'neutral', change: '0', color: '#60a5fa' },
    ],
    recentActivity: [
      { id: 'act1', type: 'alert',   message: 'ShenZhen Components crossed critical threshold (81)',  timeAgo: '8 min ago',  severity: 'critical' },
      { id: 'act2', type: 'signal',  message: 'New AI risk flag: BrazilMet supply gap projected',     timeAgo: '22 min ago', severity: 'critical' },
      { id: 'act3', type: 'update',  message: 'Apex Textiles CBAM audit result received',             timeAgo: '6 hr ago',   severity: 'high' },
      { id: 'act4', type: 'signal',  message: 'TechCore quality rejection rate anomaly detected',     timeAgo: '4 hr ago',   severity: 'medium' },
      { id: 'act5', type: 'resolved','message': 'EuroSup GmbH audit passed — risk score improved',   timeAgo: '1 day ago',  severity: 'low' },
    ],
  })
}
