import { NextResponse } from 'next/server'

export const membersStore = [
  { id: 'm1', name: 'Admin User',    email: 'admin@riskstream.ai',  role: 'Admin',    status: 'active',  joinedAt: '2024-11-01', avatar: 'A', lastActive: '2 min ago' },
  { id: 'm2', name: 'Sarah Chen',    email: 'sarah@riskstream.ai',  role: 'Manager',  status: 'active',  joinedAt: '2024-11-15', avatar: 'S', lastActive: '1 hr ago'  },
  { id: 'm3', name: 'James Miller',  email: 'james@riskstream.ai',  role: 'Analyst',  status: 'active',  joinedAt: '2024-12-01', avatar: 'J', lastActive: '3 hr ago'  },
  { id: 'm4', name: 'Priya Sharma',  email: 'priya@riskstream.ai',  role: 'Viewer',   status: 'active',  joinedAt: '2025-01-10', avatar: 'P', lastActive: '1 day ago' },
  { id: 'm5', name: 'Klaus Müller',  email: 'klaus@riskstream.ai',  role: 'Analyst',  status: 'pending', joinedAt: '2025-02-20', avatar: 'K', lastActive: 'Never'     },
]

export async function GET() {
  return NextResponse.json({ success: true, total: membersStore.length, members: membersStore })
}
