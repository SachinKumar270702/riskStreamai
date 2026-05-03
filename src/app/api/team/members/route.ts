import { NextResponse } from 'next/server'
import { membersStore } from '@/lib/teamStore'

export async function GET() {
  return NextResponse.json({ success: true, total: membersStore.length, members: membersStore })
}
