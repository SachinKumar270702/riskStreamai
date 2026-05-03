import { NextRequest, NextResponse } from 'next/server'
import { getSupplier } from '@/lib/supplierData'

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const supplier = getSupplier(params.id)

  if (!supplier) {
    return NextResponse.json(
      { success: false, error: `Supplier '${params.id}' not found` },
      { status: 404 }
    )
  }

  const { searchParams } = new URL(req.url)
  const type   = searchParams.get('type')   // news | social | filing | ai
  const impact = searchParams.get('impact') // critical | high | medium | low

  let signals = supplier.signals

  if (type && type !== 'all') {
    signals = signals.filter(s => s.type === type)
  }
  if (impact && impact !== 'all') {
    signals = signals.filter(s => s.impact === impact)
  }

  return NextResponse.json({
    success: true,
    timestamp: new Date().toISOString(),
    supplierId: supplier.id,
    supplierName: supplier.name,
    total: signals.length,
    filters: { type: type ?? 'all', impact: impact ?? 'all' },
    signals,
  })
}
