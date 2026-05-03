import { NextRequest, NextResponse } from 'next/server'
import { alertsStore } from '@/lib/alertsStore'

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
