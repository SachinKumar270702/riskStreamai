import { NextRequest, NextResponse } from 'next/server'
import { reportsStore } from '@/lib/reportsStore'

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const report = reportsStore.find(r => r.id === params.id)

  if (!report) {
    return NextResponse.json({ success: false, error: `Report '${params.id}' not found` }, { status: 404 })
  }
  if (report.status !== 'ready') {
    return NextResponse.json({ success: false, error: 'Report is still generating. Try again shortly.' }, { status: 202 })
  }

  return NextResponse.json({
    success: true,
    message: `Export ready for "${report.title}"`,
    report: { id: report.id, title: report.title, format: report.format, sizeKb: report.sizeKb, pages: report.pages, rows: report.rows, createdAt: report.createdAt },
    downloadUrl: `https://cdn.riskstream.ai/exports/${report.id}.${report.format}`,
    expiresIn: '1 hour',
  })
}
