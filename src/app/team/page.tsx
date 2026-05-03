'use client'

import { useEffect, useState, useCallback } from 'react'
import Navbar from '@/components/Navbar'
import StatusBar from '@/components/StatusBar'
import {
  Users, UserPlus, Shield, Eye, BarChart2,
  RefreshCw, Clock, AlertTriangle, CheckCircle2, Info,
  Mail, ChevronRight, Search, ArrowDown
} from 'lucide-react'

type Role   = 'Viewer' | 'Analyst' | 'Manager' | 'Admin'
type Status = 'active' | 'pending'

interface Member {
  id: string
  name: string
  email: string
  role: Role
  status: Status
  joinedAt: string
  avatar: string
  lastActive: string
}

const roleConfig: Record<Role, { color: string; bg: string; icon: React.ElementType; desc: string }> = {
  Viewer:  { color: '#60a5fa', bg: 'rgba(96,165,250,0.1)',  icon: Eye,      desc: 'Read-only access'    },
  Analyst: { color: '#34d399', bg: 'rgba(52,211,153,0.1)',  icon: BarChart2, desc: 'Add notes + export' },
  Manager: { color: '#f97316', bg: 'rgba(249,115,22,0.1)',  icon: Users,    desc: 'Full access'          },
  Admin:   { color: '#a78bfa', bg: 'rgba(167,139,250,0.1)', icon: Shield,   desc: 'Billing + team'       },
}

const avatarColors = ['#FF4500','#f97316','#eab308','#22c55e','#60a5fa','#a78bfa','#ec4899']
const getAvatarColor = (id: string) => avatarColors[id.charCodeAt(1) % avatarColors.length]

export default function TeamPage() {
  const [members,     setMembers]     = useState<Member[]>([])
  const [loading,     setLoading]     = useState(true)
  const [inviting,    setInviting]    = useState(false)
  const [error,       setError]       = useState<string | null>(null)
  const [toast,       setToast]       = useState<string | null>(null)
  const [lastFetch,   setLastFetch]   = useState('')
  const [search,      setSearch]      = useState('')
  const [inviteEmail, setInviteEmail] = useState('')
  const [inviteRole,  setInviteRole]  = useState<Role>('Analyst')
  const [inviteError, setInviteError] = useState('')

  const showToast = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 3000) }

  const fetchMembers = useCallback(async () => {
    setLoading(true); setError(null)
    try {
      const res  = await fetch('/api/team/members')
      const data = await res.json()
      if (!data.success) throw new Error(data.error)
      setMembers(data.members)
      setLastFetch(new Date().toLocaleTimeString())
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to load team')
    } finally { setLoading(false) }
  }, [])

  useEffect(() => { fetchMembers() }, [fetchMembers])

  const handleInvite = async (e: React.FormEvent) => {
    e.preventDefault()
    setInviteError('')
    if (!inviteEmail.trim()) { setInviteError('Email is required'); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inviteEmail)) { setInviteError('Enter a valid email'); return }
    setInviting(true)
    try {
      const res  = await fetch('/api/team/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: inviteEmail, role: inviteRole }),
      })
      const data = await res.json()
      if (!data.success) { setInviteError(data.error); return }
      showToast(data.message)
      setInviteEmail('')
      fetchMembers()
    } finally { setInviting(false) }
  }

  const filtered = members.filter(m =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.email.toLowerCase().includes(search.toLowerCase()) ||
    m.role.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-page)' }}>
      <Navbar />

      <main className="flex-1 px-6 pt-5 pb-4 overflow-auto">

        {/* Page header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <div>
            <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Team Management</h1>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>Collaborate with your organisation</p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {lastFetch && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs"
                style={{ background: 'var(--bg-input)', border: '1px solid var(--border)', color: 'var(--text-muted)' }}>
                <Clock size={11} /> {lastFetch}
              </div>
            )}
            <button onClick={fetchMembers} disabled={loading}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all hover:opacity-80 disabled:opacity-50"
              style={{ background: 'var(--bg-input)', border: '1px solid var(--border)', color: 'var(--text-secondary)' }}>
              <RefreshCw size={11} className={loading ? 'animate-spin' : ''} /> Refresh
            </button>
          </div>
        </div>

        {error && (
          <div className="mb-4 px-4 py-3 rounded-xl text-sm text-red-400 flex items-center gap-2"
            style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
            <AlertTriangle size={14} /> {error}
          </div>
        )}

        {/* ── Feature card — matches the image exactly ── */}
        <div className="rounded-xl p-5 mb-6"
          style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>

          {/* "07" badge + title */}
          <div className="flex items-center gap-4 mb-5">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
              style={{ background: 'linear-gradient(135deg, #3b4a6b, #2d3a55)' }}>
              07
            </div>
            <div>
              <h2 className="text-base font-bold" style={{ color: 'var(--text-primary)' }}>Team management</h2>
              <p className="text-xs" style={{ color: 'var(--text-muted)' }}>Collaborate with your organisation</p>
            </div>
          </div>

          {/* 2×2 info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            {[
              { label: 'INVITE TEAM MEMBERS',
                text:  'Settings > Team > Invite by email. Assign role on invite.' },
              { label: 'ROLES AVAILABLE',
                text:  'Viewer (read-only), Analyst (add notes + export), Manager (full access), Admin (billing + team)' },
              { label: 'SHARED WATCHLISTS',
                text:  "Create named watchlists (e.g. 'Critical Tier-1') and share with team" },
              { label: 'AUDIT LOG',
                text:  'Settings > Audit Log — see all actions taken by all users in your org' },
            ].map(card => (
              <div key={card.label} className="rounded-lg p-4"
                style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>
                <p className="text-[9px] font-bold tracking-widest mb-2" style={{ color: 'var(--text-muted)' }}>
                  {card.label}
                </p>
                <p className="text-sm leading-snug font-medium" style={{ color: 'var(--text-primary)' }}>
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          {/* API endpoint pills */}
          <div className="flex items-center gap-2 mb-4">
            {['POST /team/invite', 'GET /team/members'].map(b => (
              <span key={b} className="text-xs font-mono px-3 py-1.5 rounded-lg"
                style={{ background: 'rgba(255,69,0,0.12)', color: '#fb923c', border: '1px solid rgba(255,69,0,0.25)' }}>
                {b}
              </span>
            ))}
          </div>

          {/* Down arrow */}
          <div className="flex justify-center mb-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center"
              style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>
              <ArrowDown size={14} style={{ color: 'var(--text-muted)' }} />
            </div>
          </div>

          {/* Info note */}
          <div className="flex items-start gap-2">
            <Info size={12} style={{ color: 'var(--text-muted)' }} className="mt-0.5 shrink-0" />
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Role changes take effect immediately. Users receive email notification of role changes.
            </p>
          </div>
        </div>

        {/* ── Functional section below ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Invite form + Roles */}
          <div className="space-y-4">

            {/* Invite form */}
            <div className="rounded-xl p-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <div className="flex items-center gap-2 mb-4">
                <UserPlus size={14} className="text-orange-400" />
                <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>Invite Team Member</p>
              </div>
              <form onSubmit={handleInvite} className="space-y-3">
                <div>
                  <label className="text-[10px] font-medium mb-1 block" style={{ color: 'var(--text-muted)' }}>Work email</label>
                  <input type="email" value={inviteEmail}
                    onChange={e => { setInviteEmail(e.target.value); setInviteError('') }}
                    placeholder="colleague@company.com"
                    className="w-full text-xs px-3 py-2 rounded-lg outline-none"
                    style={{ background: 'var(--bg-card-2)', border: `1px solid ${inviteError ? '#ef4444' : 'var(--border-input)'}`, color: 'var(--text-primary)' }} />
                  {inviteError && <p className="text-[10px] text-red-400 mt-1">{inviteError}</p>}
                </div>
                <div>
                  <label className="text-[10px] font-medium mb-1 block" style={{ color: 'var(--text-muted)' }}>Role</label>
                  <select value={inviteRole} onChange={e => setInviteRole(e.target.value as Role)}
                    className="w-full text-xs px-3 py-2 rounded-lg outline-none cursor-pointer"
                    style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border-input)', color: 'var(--text-primary)' }}>
                    {(Object.keys(roleConfig) as Role[]).map(r => (
                      <option key={r} value={r}>{r} — {roleConfig[r].desc}</option>
                    ))}
                  </select>
                </div>
                <button type="submit" disabled={inviting}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-lg text-xs font-semibold transition-all hover:opacity-90 disabled:opacity-50"
                  style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)', color: '#fff' }}>
                  {inviting ? <RefreshCw size={12} className="animate-spin" /> : <Mail size={12} />}
                  Send Invitation
                </button>
              </form>
            </div>

            {/* Roles reference */}
            <div className="rounded-xl p-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>
              <p className="text-xs font-semibold mb-3" style={{ color: 'var(--text-primary)' }}>Roles Available</p>
              <div className="space-y-2">
                {(Object.entries(roleConfig) as [Role, typeof roleConfig[Role]][]).map(([role, cfg]) => {
                  const Icon = cfg.icon
                  return (
                    <div key={role} className="flex items-center gap-3 p-2.5 rounded-lg"
                      style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>
                      <div className="w-7 h-7 rounded-md flex items-center justify-center shrink-0"
                        style={{ background: cfg.bg }}>
                        <Icon size={13} style={{ color: cfg.color }} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold" style={{ color: cfg.color }}>{role}</p>
                        <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{cfg.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Members list */}
          <div className="lg:col-span-2">
            <div className="rounded-xl p-4" style={{ background: 'var(--bg-card)', border: '1px solid var(--border)' }}>

              {/* Header */}
              <div className="flex items-center justify-between mb-4 gap-3 flex-wrap">
                <div className="flex items-center gap-2">
                  <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>Team Members</p>
                  <span className="text-[10px] px-1.5 py-0.5 rounded-full font-semibold"
                    style={{ background: 'rgba(255,69,0,0.12)', color: '#fb923c' }}>
                    {members.length}
                  </span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg flex-1 max-w-xs"
                  style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border-input)' }}>
                  <Search size={12} style={{ color: 'var(--text-muted)' }} />
                  <input value={search} onChange={e => setSearch(e.target.value)}
                    placeholder="Search members…" className="bg-transparent outline-none text-xs flex-1"
                    style={{ color: 'var(--text-primary)' }} />
                </div>
              </div>

              {/* Stats strip */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {[
                  { label: 'Total',   value: members.length,                                     color: 'var(--text-primary)' },
                  { label: 'Active',  value: members.filter(m => m.status === 'active').length,   color: '#22c55e' },
                  { label: 'Pending', value: members.filter(m => m.status === 'pending').length,  color: '#f97316' },
                  { label: 'Admins',  value: members.filter(m => m.role === 'Admin').length,      color: '#a78bfa' },
                ].map(s => (
                  <div key={s.label} className="text-center p-2 rounded-lg"
                    style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>
                    <div className="text-lg font-bold" style={{ color: s.color }}>{s.value}</div>
                    <div className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Rows */}
              {loading ? (
                <div className="space-y-2">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className="rounded-xl animate-pulse"
                      style={{ background: 'var(--bg-card-2)', height: 64 }} />
                  ))}
                </div>
              ) : filtered.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <Users size={24} className="mb-2" style={{ color: 'var(--text-faint)' }} />
                  <p className="text-sm" style={{ color: 'var(--text-muted)' }}>No members found</p>
                </div>
              ) : (
                <div className="space-y-2">
                  {filtered.map(member => {
                    const rc = roleConfig[member.role]
                    const RoleIcon = rc.icon
                    const avatarBg = getAvatarColor(member.id)
                    return (
                      <div key={member.id} className="flex items-center gap-3 p-3 rounded-xl transition-all"
                        style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}
                        onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(255,69,0,0.25)')}
                        onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border)')}>
                        <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                          style={{ background: avatarBg }}>
                          {member.avatar}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-0.5">
                            <p className="text-xs font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{member.name}</p>
                            {member.status === 'pending'
                              ? <span className="text-[9px] px-1.5 py-0.5 rounded-full font-semibold shrink-0"
                                  style={{ background: 'rgba(249,115,22,0.12)', color: '#f97316' }}>Pending</span>
                              : <span className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0" />}
                          </div>
                          <p className="text-[10px] truncate" style={{ color: 'var(--text-muted)' }}>{member.email}</p>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-1 rounded-lg shrink-0"
                          style={{ background: rc.bg, border: `1px solid ${rc.color}25` }}>
                          <RoleIcon size={11} style={{ color: rc.color }} />
                          <span className="text-[10px] font-semibold" style={{ color: rc.color }}>{member.role}</span>
                        </div>
                        <div className="text-right shrink-0 hidden sm:block">
                          <p className="text-[9px]" style={{ color: 'var(--text-faint)' }}>Last active</p>
                          <p className="text-[10px]" style={{ color: 'var(--text-muted)' }}>{member.lastActive}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}

              {/* Footer */}
              <div className="flex items-center gap-2 mt-4 pt-3" style={{ borderTop: '1px solid var(--border)' }}>
                <span className="text-[10px] font-mono text-orange-400 px-2 py-0.5 rounded"
                  style={{ background: 'rgba(255,69,0,0.08)', border: '1px solid rgba(255,69,0,0.15)' }}>
                  GET /team/members
                </span>
                <ChevronRight size={10} style={{ color: 'var(--text-faint)' }} />
                <span className="text-[10px]" style={{ color: 'var(--text-muted)' }}>Returns all org members with roles</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      <StatusBar />

      {toast && (
        <div className="fixed bottom-6 right-6 flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-medium shadow-xl animate-slide-up z-50"
          style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)', color: '#fff' }}>
          <CheckCircle2 size={15} /> {toast}
        </div>
      )}
    </div>
  )
}
