import { NextRequest, NextResponse } from 'next/server'
import { membersStore } from '@/app/api/team/members/route'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { email, role } = body

  const validRoles = ['Viewer', 'Analyst', 'Manager', 'Admin']
  if (!email) return NextResponse.json({ success: false, error: 'Email is required' }, { status: 400 })
  if (!role || !validRoles.includes(role)) {
    return NextResponse.json({ success: false, error: `Role must be one of: ${validRoles.join(', ')}` }, { status: 400 })
  }
  if (membersStore.find(m => m.email === email)) {
    return NextResponse.json({ success: false, error: 'A member with this email already exists' }, { status: 409 })
  }

  const newMember = {
    id: `m${Date.now()}`,
    name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, (c: string) => c.toUpperCase()),
    email,
    role,
    status: 'pending' as const,
    joinedAt: new Date().toISOString().split('T')[0],
    avatar: email[0].toUpperCase(),
    lastActive: 'Never',
  }
  membersStore.push(newMember)

  return NextResponse.json({
    success: true,
    message: `Invitation sent to ${email} as ${role}`,
    member: newMember,
  }, { status: 201 })
}
