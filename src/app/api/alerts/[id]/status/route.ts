import { NextRequest, NextResponse } from 'next/server'
import { alertsStore } from '@/app/api/alerts/route'

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { id } = params
  const body = await req.json()
  const { status, note, assignedTo } = body

  const validStatuses = ['new', 'reviewed', 'snoozed', 'escalated']
  if (status && !validStatuses.includes(status)) {
    return NextResponse.json(
      { success: false, error: `Invalid status. Must be one of: ${validStatuses.join(', ')}` },
      { status: 400 }
    )
  }

  const idx = alertsStore.findIndex(a => a.id === id)
  if (idx === -1) {
    return NextResponse.json(
      { success: false, error: `Alert '${id}' not found` },
      { status: 404 }
    )
  }

  if (status)     alertsStore[idx].status     = status
  if (note)       alertsStore[idx].note       = note
  if (assignedTo) alertsStore[idx].assignedTo = assignedTo

  return NextResponse.json({
    success: true,
    message: `Alert '${id}' updated successfully`,
    alert: alertsStore[idx],
  })
}
