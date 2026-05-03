'use client'

import { HelpCircle, LogOut, Wifi, WifiOff } from 'lucide-react'
import { useState } from 'react'
import pkg from '../../package.json'

export default function StatusBar() {
  const [isOnline] = useState(true)

  return (
    <div className="flex items-center justify-between px-6 py-2 mt-2"
      style={{ borderTop: '1px solid var(--border-2)' }}>
      <div className="text-xs animate-pulse-subtle" style={{ color: 'var(--text-muted)' }}>
        ✓ Data updated 5 minutes ago
      </div>
      <div className="flex items-center gap-4 text-xs" style={{ color: 'var(--text-muted)' }}>
        <div className={`flex items-center gap-1 ${isOnline ? 'text-green-500' : 'text-red-500'}`}>
          {isOnline
            ? <><Wifi size={12} className="animate-pulse-subtle" /><span>Online</span></>
            : <><WifiOff size={12} /><span>Offline</span></>}
        </div>
        <button className="transition-all hover:scale-110" title="Help & Support"
          style={{ color: 'var(--text-muted)' }}>
          <HelpCircle size={14} />
        </button>
        <button className="transition-all hover:scale-110" title="Logout"
          style={{ color: 'var(--text-muted)' }}>
          <LogOut size={14} />
        </button>
        <span style={{ color: 'var(--text-faint)' }}>v{pkg.version}</span>
      </div>
    </div>
  )
}
