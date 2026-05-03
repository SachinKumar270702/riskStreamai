'use client'

import { TrendingUp, TrendingDown, Truck, Clock, Shield, Package } from 'lucide-react'

const kpiData = [
  {
    id: 'inventory-turnover',
    label: 'Inventory Turnover',
    value: '8.5',
    unit: '',
    change: '+1.6% vs last quarter',
    trend: 'up',
    icon: Package,
    isOrange: true,
  },
  {
    id: 'on-time-delivery',
    label: 'On-Time Delivery Rate',
    value: '94.2',
    unit: '%',
    change: '↓1.8% vs last quarter',
    trend: 'down',
    icon: Truck,
    isOrange: false,
  },
  {
    id: 'wip',
    label: 'Work In Progress (WIP)',
    value: '1,350',
    unit: 'Units',
    change: '↑2% vs last quarter',
    trend: 'up',
    icon: Clock,
    isOrange: false,
  },
  {
    id: 'supplier-risk',
    label: 'Supplier Risk Score',
    value: '52',
    unit: '',
    change: 'Updated 2 days ago',
    trend: 'neutral',
    icon: Shield,
    isOrange: false,
  },
  {
    id: 'order-fulfillment',
    label: 'Order Fulfillment',
    value: '98.7',
    unit: '%',
    change: 'Target: 95%',
    trend: 'up',
    icon: TrendingUp,
    isOrange: false,
  },
]

export default function KPICards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {kpiData.map((kpi) => {
        const Icon = kpi.icon
        return (
          <div key={kpi.id}
            className="relative overflow-hidden rounded-xl p-4 transition-all duration-300 hover:scale-105 cursor-pointer group"
            style={kpi.isOrange
              ? { background: 'linear-gradient(135deg, #FF4500 0%, #FF8C00 100%)', boxShadow: '0 4px 20px rgba(255,69,0,0.25)' }
              : { background: '#151515', border: '1px solid rgba(255,255,255,0.07)', transition: 'all 0.3s ease' }
            }
            onMouseEnter={(e) => {
              if (!kpi.isOrange) {
                e.currentTarget.style.borderColor = 'rgba(255,69,0,0.4)'
                e.currentTarget.style.background = '#1a1a1a'
              }
            }}
            onMouseLeave={(e) => {
              if (!kpi.isOrange) {
                e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'
                e.currentTarget.style.background = '#151515'
              }
            }}>

            {/* Background icon */}
            {kpi.isOrange && (
              <div className="absolute right-3 top-3 opacity-20 group-hover:opacity-30 transition-opacity">
                <Icon size={48} />
              </div>
            )}

            <div className="flex items-start justify-between mb-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110`}
                style={kpi.isOrange
                  ? { background: 'rgba(255,255,255,0.2)' }
                  : { background: 'rgba(255,69,0,0.15)', border: '1px solid rgba(255,69,0,0.2)' }
                }>
                <Icon size={18} className={kpi.isOrange ? 'text-white' : 'text-orange-400'} />
              </div>
            </div>

            <p className={`text-xs font-medium mb-1 ${kpi.isOrange ? 'text-orange-100' : 'text-gray-500'}`}>
              {kpi.label}
            </p>

            <div className="flex items-baseline gap-1">
              <span className={`text-2xl font-bold ${kpi.isOrange ? 'text-white' : 'text-white'}`}>
                {kpi.value}
              </span>
              {kpi.unit && (
                <span className={`text-sm font-medium ${kpi.isOrange ? 'text-orange-100' : 'text-gray-400'}`}>
                  {kpi.unit}
                </span>
              )}
            </div>

            <p className={`text-xs mt-1 ${kpi.isOrange ? 'text-orange-200' : kpi.trend === 'down' ? 'text-red-400' : kpi.trend === 'up' ? 'text-green-400' : 'text-gray-600'}`}>
              {kpi.change}
            </p>
          </div>
        )
      })}
    </div>
  )
}
