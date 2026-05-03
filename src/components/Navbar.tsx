'use client'

import { useState, useRef, useEffect } from 'react'
import { Search, Bell, Settings, Sun, Moon, LogOut, User, Copy, Check, Shield, ChevronRight, Info } from 'lucide-react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { useTheme } from '@/lib/ThemeContext'

export default function Navbar() {
  const router   = useRouter()
  const pathname = usePathname()
  const { dark, toggle } = useTheme()
  const [profileOpen, setProfileOpen] = useState(false)
  const [copied, setCopied]           = useState<'email' | 'password' | null>(null)
  const dropdownRef = useRef<HTMLDivElement>(null)

  const navItems = [
    { label: 'Overview',  href: '/dashboard' },
    { label: 'Suppliers', href: '/suppliers' },
    { label: 'Alerts',    href: '/alerts' },
    { label: 'Reports',   href: '/reports' },
    { label: 'Team',      href: '/team' },
  ]

  const credentials = {
    name:     'Admin User',
    email:    'admin@riskstream.ai',
    password: 'admin123',
    role:     'Admin',
    org:      'RiskStream Demo',
    initials: 'A',
  }

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setProfileOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const copyToClipboard = (text: string, field: 'email' | 'password') => {
    navigator.clipboard.writeText(text)
    setCopied(field)
    setTimeout(() => setCopied(null), 2000)
  }

  const handleLogout = () => {
    setProfileOpen(false)
    router.push('/login')
  }

  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-6 py-3 border-b"
      style={{ background: 'var(--nav-bg)', borderColor: 'var(--border)', backdropFilter: 'blur(20px)' }}>

      {/* Logo */}
      <div className="flex items-center gap-3 mr-10">
        <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
          style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            {/* Shield body */}
            <path d="M12 2L4 5.5V11.5C4 15.8 7.4 19.8 12 21C16.6 19.8 20 15.8 20 11.5V5.5L12 2Z"
              fill="white" fillOpacity="0.15" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
            {/* Pulse / signal line */}
            <polyline points="5,12 8,12 9.5,8.5 11.5,15.5 13.5,10 15,12 19,12"
              stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
        </div>
        <div>
          <div className="text-sm font-bold tracking-wide leading-none" style={{ color: 'var(--text-primary)' }}>RiskStream</div>
          <div className="text-[9px] tracking-widest font-medium" style={{ color: 'var(--text-muted)' }}>AI PLATFORM</div>
        </div>
      </div>

      {/* Nav links */}
      <nav className="flex items-center gap-7 mr-auto">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href) &&
            !(item.href === '/dashboard' && (pathname.startsWith('/suppliers') || pathname.startsWith('/alerts') || pathname.startsWith('/reports') || pathname.startsWith('/team')))
          return (
            <Link key={item.label} href={item.href}
              className={`nav-link text-sm font-medium pb-1 ${isActive ? 'active' : ''}`}>
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Right controls */}
      <div className="flex items-center gap-3">

        {/* Search */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
          style={{ background: 'var(--bg-input)', border: '1px solid var(--border-input)' }}>
          <Search size={14} style={{ color: 'var(--text-muted)' }} />
          <input type="text" placeholder="Search"
            className="bg-transparent outline-none text-sm w-28"
            style={{ color: 'var(--text-primary)' }} />
        </div>

        {/* Dark / Light toggle */}
        <div className="flex items-center gap-0.5 p-0.5 rounded-lg"
          style={{ background: 'var(--bg-input)', border: '1px solid var(--border-input)' }}>
          <button onClick={() => toggle(false)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all"
            style={{ background: !dark ? 'rgba(255,140,0,0.15)' : 'transparent', color: !dark ? '#FF6B35' : 'var(--text-muted)' }}>
            <Sun size={12} /> Light
          </button>
          <button onClick={() => toggle(true)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all"
            style={{ background: dark ? 'linear-gradient(135deg, #FF4500, #FF8C00)' : 'transparent', color: dark ? '#ffffff' : 'var(--text-muted)' }}>
            <Moon size={12} /> Dark
          </button>
        </div>

        {/* Bell */}
        <button className="relative w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-105"
          style={{ background: 'var(--bg-input)', border: '1px solid var(--border-input)', color: 'var(--text-secondary)' }}>
          <Bell size={15} />
          <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-orange-500" />
        </button>

        {/* Settings */}
        <button className="w-8 h-8 rounded-lg flex items-center justify-center transition-all hover:scale-105"
          style={{ background: 'var(--bg-input)', border: '1px solid var(--border-input)', color: 'var(--text-secondary)' }}>
          <Settings size={15} />
        </button>

        {/* Avatar with profile dropdown */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setProfileOpen(prev => !prev)}
            className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold transition-all hover:opacity-90 hover:scale-110 ring-2 ring-transparent hover:ring-orange-500"
            style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)', transition: 'all 0.2s' }}
            title="Profile">
            {credentials.initials}
          </button>

          {/* Dropdown */}
          {profileOpen && (
            <div className="absolute right-0 top-11 w-72 rounded-xl shadow-2xl animate-fade-in z-50"
              style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', boxShadow: '0 20px 60px rgba(0,0,0,0.4)' }}>

              {/* Profile header */}
              <div className="p-4" style={{ borderBottom: '1px solid var(--border)' }}>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center text-white font-bold text-base shrink-0"
                    style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)' }}>
                    {credentials.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{credentials.name}</p>
                    <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>{credentials.org}</p>
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold px-1.5 py-0.5 rounded-full mt-0.5"
                      style={{ background: 'rgba(255,69,0,0.15)', color: '#FF6B35', border: '1px solid rgba(255,69,0,0.25)' }}>
                      <Shield size={8} /> {credentials.role}
                    </span>
                  </div>
                </div>
              </div>

              {/* Credentials section */}
              <div className="p-4" style={{ borderBottom: '1px solid var(--border)' }}>
                <div className="flex items-center gap-1.5 mb-3">
                  <Info size={11} style={{ color: 'var(--text-muted)' }} />
                  <p className="text-[10px] font-semibold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                    Login Credentials
                  </p>
                </div>

                {/* Email row */}
                <div className="rounded-lg p-2.5 mb-2"
                  style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>
                  <p className="text-[9px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>Email</p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono truncate" style={{ color: 'var(--text-primary)' }}>
                      {credentials.email}
                    </span>
                    <button onClick={() => copyToClipboard(credentials.email, 'email')}
                      className="shrink-0 w-6 h-6 rounded-md flex items-center justify-center transition-all hover:scale-110"
                      style={{ background: copied === 'email' ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.06)', color: copied === 'email' ? '#22c55e' : 'var(--text-muted)' }}>
                      {copied === 'email' ? <Check size={11} /> : <Copy size={11} />}
                    </button>
                  </div>
                </div>

                {/* Password row */}
                <div className="rounded-lg p-2.5"
                  style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>
                  <p className="text-[9px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-muted)' }}>Password</p>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-mono" style={{ color: 'var(--text-primary)' }}>
                      {credentials.password}
                    </span>
                    <button onClick={() => copyToClipboard(credentials.password, 'password')}
                      className="shrink-0 w-6 h-6 rounded-md flex items-center justify-center transition-all hover:scale-110"
                      style={{ background: copied === 'password' ? 'rgba(34,197,94,0.15)' : 'rgba(255,255,255,0.06)', color: copied === 'password' ? '#22c55e' : 'var(--text-muted)' }}>
                      {copied === 'password' ? <Check size={11} /> : <Copy size={11} />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Menu items */}
              <div className="p-2">
                {[
                  { icon: User,     label: 'My Profile',   action: () => setProfileOpen(false) },
                  { icon: Settings, label: 'Settings',     action: () => setProfileOpen(false) },
                ].map(item => (
                  <button key={item.label} onClick={item.action}
                    className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all hover:scale-[1.01]"
                    style={{ color: 'var(--text-secondary)' }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'var(--bg-hover)' }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}>
                    <item.icon size={14} />
                    {item.label}
                    <ChevronRight size={12} className="ml-auto" style={{ color: 'var(--text-faint)' }} />
                  </button>
                ))}

                {/* Logout */}
                <button onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm transition-all mt-1"
                  style={{ color: '#ef4444', borderTop: '1px solid var(--border)' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(239,68,68,0.08)' }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'transparent' }}>
                  <LogOut size={14} />
                  Sign out
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
