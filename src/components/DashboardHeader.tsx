'use client'

import { useState } from 'react'
import { Calendar, ChevronDown, Globe, Package, Users } from 'lucide-react'

const FilterButton = ({ icon: Icon, label }: { icon: React.ElementType; label: string }) => (
  <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs text-gray-400 transition-all hover:text-white hover:bg-orange-500 hover:bg-opacity-10 hover:scale-105 transform active:scale-95"
    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}>
    <Icon size={12} className="text-gray-500" />
    {label}
    <ChevronDown size={11} className="text-gray-600" />
  </button>
)

export default function DashboardHeader() {
  return (
    <div className="flex items-center justify-between mb-5">
      <div>
        <h1 className="text-xl font-bold text-white">Supply Chain Overview</h1>
        <p className="text-xs text-gray-500 mt-1">Monitor and manage your supply chain in real-time</p>
      </div>
      <div className="flex items-center gap-2 flex-wrap">
        <FilterButton icon={Calendar} label="Today" />
        <FilterButton icon={Globe} label="Region" />
        <FilterButton icon={Package} label="Product" />
        <FilterButton icon={Users} label="Supplier" />
      </div>
    </div>
  )
}
