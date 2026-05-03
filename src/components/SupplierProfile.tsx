'use client'

import { Building2, Users, DollarSign, FileText, CalendarCheck, Phone, Mail, Globe, ChevronRight, Award } from 'lucide-react'
import { type Supplier, getRiskColor } from '@/lib/supplierData'

const tierLabels: Record<number, { label: string; color: string; bg: string }> = {
  1: { label: 'Tier 1', color: '#FF4500', bg: 'rgba(255,69,0,0.12)' },
  2: { label: 'Tier 2', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  3: { label: 'Tier 3', color: '#6b7280', bg: 'rgba(107,114,128,0.12)' },
}

export default function SupplierProfile({ supplier }: { supplier: Supplier }) {
  const risk = getRiskColor(supplier.riskLevel)
  const tier = tierLabels[supplier.tier]

  const details = [
    { icon: DollarSign,     label: 'Annual Spend',      value: supplier.annualSpend },
    { icon: FileText,       label: 'Contract Value',    value: supplier.contractValue },
    { icon: CalendarCheck,  label: 'Contract Expiry',   value: supplier.contractExpiry },
    { icon: CalendarCheck,  label: 'Last Audit',        value: supplier.lastAuditDate },
    { icon: CalendarCheck,  label: 'Next Audit',        value: supplier.nextAuditDate },
    { icon: Users,          label: 'Employees',         value: supplier.employeeCount },
    { icon: Building2,      label: 'Founded',           value: supplier.founded },
    { icon: Globe,          label: 'Website',           value: supplier.website },
  ]

  return (
    <div className="rounded-xl p-5 flex flex-col gap-5 transition-all duration-300"
      style={{ background: 'var(--bg-card-2)', border: '1px solid var(--border)' }}>

      {/* Identity */}
      <div className="flex items-start gap-4">
        <div className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl shrink-0"
          style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid var(--border-input)' }}>
          {supplier.flag}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{supplier.name}</h2>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{ background: risk.bg, color: risk.color, border: `1px solid ${risk.border}` }}>
              {risk.label}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
              style={{ background: tier.bg, color: tier.color }}>
              {tier.label}
            </span>
          </div>
          <p className="text-xs text-gray-400">{supplier.city}, {supplier.country} · {supplier.category}</p>
          <p className="text-[11px] text-gray-500 mt-1.5 leading-relaxed">{supplier.description}</p>
        </div>

        {/* Risk score badge */}
        <div className="shrink-0 text-center">
          <div className="text-3xl font-bold" style={{ color: risk.color }}>{supplier.overallScore}</div>
          <div className="text-[10px] text-gray-500">Risk Score</div>
        </div>
      </div>

      {/* Details grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {details.map(({ icon: Icon, label, value }) => (
          <div key={label} className="p-3 rounded-lg transition-all hover:bg-white hover:bg-opacity-5"
            style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="flex items-center gap-1.5 mb-1.5">
              <Icon size={11} className="text-gray-600" />
              <span className="text-[10px] text-gray-500 uppercase tracking-wide">{label}</span>
            </div>
            <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{value}</p>
          </div>
        ))}
      </div>

      {/* Contact + Certifications */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Contact */}
        <div className="rounded-lg p-3"
          style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-2.5">Primary Contact</p>
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold"
              style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)', color: 'var(--text-primary)' }}>
              {supplier.contact.name.charAt(0)}
            </div>
            <div>
              <p className="text-xs font-semibold" style={{ color: 'var(--text-primary)' }}>{supplier.contact.name}</p>
              <p className="text-[10px] text-gray-500">{supplier.contact.role}</p>
            </div>
          </div>
          <div className="mt-2.5 space-y-1.5">
            <a href={`mailto:${supplier.contact.email}`}
              className="flex items-center gap-2 text-[10px] text-gray-400 hover:text-orange-400 transition-colors">
              <Mail size={10} className="shrink-0" /> {supplier.contact.email}
            </a>
            <a href={`tel:${supplier.contact.phone}`}
              className="flex items-center gap-2 text-[10px] text-gray-400 hover:text-orange-400 transition-colors">
              <Phone size={10} className="shrink-0" /> {supplier.contact.phone}
            </a>
          </div>
        </div>

        {/* Certifications */}
        <div className="rounded-lg p-3"
          style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.05)' }}>
          <div className="flex items-center gap-1.5 mb-2.5">
            <Award size={11} className="text-gray-600" />
            <p className="text-[10px] text-gray-500 uppercase tracking-wide">Certifications</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {supplier.certifications.map(cert => (
              <span key={cert} className="text-[10px] px-2 py-0.5 rounded-full font-medium"
                style={{ background: 'rgba(255,255,255,0.05)', color: '#9ca3af', border: '1px solid var(--border-input)' }}>
                {cert}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* API hint */}
      <div className="flex items-center gap-2 pt-2" style={{ borderTop: '1px solid var(--border-2)' }}>
        <code className="text-[10px] px-2 py-1 rounded font-mono"
          style={{ background: 'rgba(255,69,0,0.08)', color: '#FF6B35', border: '1px solid rgba(255,69,0,0.15)' }}>
          GET /suppliers/{supplier.id}
        </code>
        <ChevronRight size={10} className="text-gray-700" />
        <span className="text-[10px] text-gray-600">Full profile endpoint</span>
      </div>
    </div>
  )
}
