'use client'

import Link from 'next/link'
import Navbar from '@/components/Navbar'
import StatusBar from '@/components/StatusBar'
import { suppliersData, getRiskColor } from '@/lib/supplierData'
import { Building2, ChevronRight, Search, SlidersHorizontal, TrendingUp, TrendingDown } from 'lucide-react'
import { useState } from 'react'

const tierLabels: Record<number, string> = { 1: 'Tier 1', 2: 'Tier 2', 3: 'Tier 3' }

export default function SuppliersPage() {
  const [query, setQuery] = useState('')

  const filtered = suppliersData.filter(s =>
    s.name.toLowerCase().includes(query.toLowerCase()) ||
    s.country.toLowerCase().includes(query.toLowerCase()) ||
    s.category.toLowerCase().includes(query.toLowerCase())
  )

  return (
    <div className="min-h-screen flex flex-col" style={{ background: 'var(--bg-page)' }}>
      <Navbar />
      <main className="flex-1 px-6 pt-5 pb-4">

        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Supplier Intelligence</h1>
            <p className="text-xs text-gray-500 mt-1">Deep dive into individual suppliers</p>
          </div>
          <div className="flex items-center gap-2">
            <code className="text-[10px] px-2.5 py-1.5 rounded font-mono"
              style={{ background: 'rgba(255,69,0,0.08)', color: '#FF6B35', border: '1px solid rgba(255,69,0,0.15)' }}>
              GET /suppliers/&#123;id&#125;
            </code>
            <code className="text-[10px] px-2.5 py-1.5 rounded font-mono"
              style={{ background: 'rgba(255,69,0,0.08)', color: '#FF6B35', border: '1px solid rgba(255,69,0,0.15)' }}>
              GET /suppliers/&#123;id&#125;/signals
            </code>
          </div>
        </div>

        {/* Search bar */}
        <div className="flex items-center gap-3 mb-5">
          <div className="flex items-center gap-2 flex-1 px-3 py-2 rounded-xl"
            style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border-input)' }}>
            <Search size={14} className="text-gray-500 shrink-0" />
            <input
              value={query} onChange={e => setQuery(e.target.value)}
              placeholder="Search suppliers by name, country, or category…"
            />
          </div>
          <button
            style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border-input)' }}>
            <SlidersHorizontal size={14} /> Filter
          </button>
        </div>

        {/* Summary row */}
        <div className="grid grid-cols-4 gap-3 mb-5">
          {[
            { label: 'Total Suppliers', value: suppliersData.length, color: 'var(--text-primary)' },
            { label: 'Critical Risk', value: suppliersData.filter(s => s.riskLevel === 'critical').length, color: '#ef4444' },
            { label: 'High Risk', value: suppliersData.filter(s => s.riskLevel === 'high').length, color: '#f97316' },
            { label: 'Low Risk', value: suppliersData.filter(s => s.riskLevel === 'low').length, color: '#22c55e' },
          ].map(stat => (
            <div key={stat.label} className="rounded-xl p-4 text-center"
              style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>
              <div className="text-2xl font-bold" style={{ color: stat.color }}>{stat.value}</div>
              <div className="text-[11px] text-gray-500 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Supplier table */}
        <div className="rounded-xl overflow-hidden"
          style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>

          {/* Table header */}
          <div className="grid grid-cols-12 gap-4 px-4 py-3 text-[10px] font-semibold text-gray-500 uppercase tracking-wider"
            style={{ borderBottom: '1px solid var(--border-2)' }}>
            <div className="col-span-4">Supplier</div>
            <div className="col-span-2">Category</div>
            <div className="col-span-1 text-center">Tier</div>
            <div className="col-span-2">Annual Spend</div>
            <div className="col-span-2 text-center">Risk Score</div>
            <div className="col-span-1"></div>
          </div>

          {/* Rows */}
          {filtered.map((s, i) => {
            const risk = getRiskColor(s.riskLevel)
            const lastEvent = s.timeline[s.timeline.length - 1]
            const prevEvent = s.timeline[s.timeline.length - 4]
            const trendDelta = lastEvent.score - prevEvent.score

            return (
              <Link key={s.id} href={`/suppliers/${s.id}`}>
                <div className="grid grid-cols-12 gap-4 px-4 py-3.5 items-center cursor-pointer transition-all group"
                  style={{
                    borderBottom: i < filtered.length - 1 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                    background: 'transparent',
                  }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,255,255,0.03)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}>

                  {/* Name */}
                  <div className="col-span-4 flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center text-xl shrink-0"
                      style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
                      {s.flag}
                    </div>
                    <div>
                      <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{s.name}</p>
                      <p className="text-[10px] text-gray-500">{s.city}</p>
                    </div>
                  </div>

                  {/* Category */}
                  <div className="col-span-2">
                    <span className="text-[11px] px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(255,255,255,0.05)', color: '#9ca3af' }}>
                      {s.category}
                    </span>
                  </div>

                  {/* Tier */}
                  <div className="col-span-1 text-center">
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                      style={{
                        background: s.tier === 1 ? 'rgba(255,69,0,0.12)' : s.tier === 2 ? 'rgba(245,158,11,0.12)' : 'rgba(107,114,128,0.12)',
                        color: s.tier === 1 ? '#FF6B35' : s.tier === 2 ? '#f59e0b' : '#9ca3af',
                      }}>
                      T{s.tier}
                    </span>
                  </div>

                  {/* Spend */}
                  <div className="col-span-2 text-sm text-gray-300">{s.annualSpend}</div>

                  {/* Risk Score */}
                  <div className="col-span-2 flex items-center justify-center gap-2">
                    <span className="text-lg font-bold" style={{ color: risk.color }}>{s.overallScore}</span>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                      style={{ background: risk.bg, color: risk.color, border: `1px solid ${risk.border}` }}>
                      {risk.label}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {trendDelta > 0
                        ? <TrendingUp size={11} className="text-red-400" />
                        : <TrendingDown size={11} className="text-green-400" />}
                      <span className={`text-[10px] ${trendDelta > 0 ? 'text-red-400' : 'text-green-400'}`}>
                        {trendDelta > 0 ? '+' : ''}{trendDelta}
                      </span>
                    </div>
                  </div>

                  {/* Arrow */}
                  <div className="col-span-1 flex justify-end">
                    <ChevronRight size={14} className="text-gray-600 group-hover:text-orange-400 transition-colors" />
                  </div>
                </div>
              </Link>
            )
          })}

          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-600 text-sm">
              No suppliers match &ldquo;{query}&rdquo;
            </div>
          )}
        </div>

      </main>
      <StatusBar />
    </div>
  )
}
