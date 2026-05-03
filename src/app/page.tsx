'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  Shield, Zap, Globe, BarChart2, Bell, Users, FileText, ChevronRight,
  ArrowRight, Check, Star, TrendingUp, AlertTriangle, Activity,
  Lock, RefreshCw, Eye, Menu, X
} from 'lucide-react'
import WorldMap from '@/components/WorldMap'

/* ─── Animated counter ─────────────────────────────────────── */
function Counter({ to, suffix = '' }: { to: number; suffix?: string }) {
  const [val, setVal] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      obs.disconnect()
      let start = 0
      const step = Math.ceil(to / 60)
      const t = setInterval(() => {
        start = Math.min(start + step, to)
        setVal(start)
        if (start >= to) clearInterval(t)
      }, 16)
    }, { threshold: 0.5 })
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [to])
  return <span ref={ref}>{val.toLocaleString()}{suffix}</span>
}

/* ─── Features data ─────────────────────────────────────────── */
const features = [
  { num:'01', icon: BarChart2, color:'#ef4444', bg:'rgba(239,68,68,0.1)',
    title:'Risk Score Engine', sub:'Real-time AI scoring',
    desc:'Composite risk scores across financial, geopolitical, labor and compliance dimensions — updated continuously from 50+ data sources.' },
  { num:'02', icon: Globe, color:'#f97316', bg:'rgba(249,115,22,0.1)',
    title:'Supplier Heat Map', sub:'Global visibility',
    desc:'Interactive world map showing all suppliers color-coded by risk level. Click any node for instant profile, signals and timeline.' },
  { num:'03', icon: Zap, color:'#eab308', bg:'rgba(234,179,8,0.1)',
    title:'Signal Intelligence', sub:'AI-curated feeds',
    desc:'News, social, regulatory filings and AI flags aggregated per supplier. Every signal includes AI reasoning and impact assessment.' },
  { num:'04', icon: TrendingUp, color:'#60a5fa', bg:'rgba(96,165,250,0.1)',
    title:'Risk Trend Charts', sub:'Historical analytics',
    desc:'30/60/90-day risk trajectories per supplier and category. Spot deterioration before it becomes a crisis.' },
  { num:'05', icon: Bell, color:'#a78bfa', bg:'rgba(167,139,250,0.1)',
    title:'Alerts & Notifications', sub:'Stay informed',
    desc:'Score threshold breaches, critical signals and watchlist changes delivered via in-app, email, Slack or Teams webhook.' },
  { num:'06', icon: FileText, color:'#34d399', bg:'rgba(52,211,153,0.1)',
    title:'Reports & Exports', sub:'Boardroom ready',
    desc:'Pre-built and custom reports in PDF, Excel, CSV or JSON. Schedule weekly/monthly auto-email to stakeholders.' },
  { num:'07', icon: Users, color:'#f472b6', bg:'rgba(244,114,182,0.1)',
    title:'Team Management', sub:'Collaborate at scale',
    desc:'Invite team members with role-based access (Viewer, Analyst, Manager, Admin). Shared watchlists and full audit log.' },
  { num:'08', icon: Shield, color:'#FF6B35', bg:'rgba(255,107,53,0.1)',
    title:'API-First Platform', sub:'Integrate anywhere',
    desc:'Every feature backed by a REST API. Embed risk data into your ERP, procurement or BI tools with a single token.' },
]

const stats = [
  { value: 500, suffix: '+', label: 'Suppliers monitored' },
  { value: 50,  suffix: '+', label: 'Data sources' },
  { value: 99,  suffix: '%', label: 'Uptime SLA' },
  { value: 12,  suffix: 'ms', label: 'Avg alert latency' },
]

const testimonials = [
  { name:'Sarah Chen', role:'VP Supply Chain, AutoCorp', avatar:'S', color:'#f97316',
    quote:'RiskStream flagged a critical supplier issue 3 weeks before our procurement team noticed. That early warning saved us $2.4M in emergency sourcing costs.' },
  { name:'James Miller', role:'Risk Director, GlobalMed', avatar:'J', color:'#60a5fa',
    quote:'The AI signal feed is unlike anything else on the market. It surfaces geopolitical risks we would never have caught manually across our 200+ supplier network.' },
  { name:'Priya Sharma', role:'Head of Procurement, TechScale', avatar:'P', color:'#34d399',
    quote:'We replaced three separate tools with RiskStream. The team management and shared watchlists alone saved us 8 hours a week in coordination overhead.' },
]

/* ─── Main component ─────────────────────────────────────────── */
export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFeature, setActiveFeature] = useState(0)

  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: '#080b12', color: '#fff', fontFamily: 'Inter, system-ui, sans-serif' }}>

      {/* ── NAV ── */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-12 py-4"
        style={{ background: 'rgba(8,11,18,0.85)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#FF4500,#FF8C00)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L4 5.5V11.5C4 15.8 7.4 19.8 12 21C16.6 19.8 20 15.8 20 11.5V5.5L12 2Z" fill="white" fillOpacity="0.15" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
              <polyline points="5,12 8,12 9.5,8.5 11.5,15.5 13.5,10 15,12 19,12" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
          </div>
          <div>
            <div className="text-sm font-bold tracking-wide">RiskStream</div>
            <div className="text-[9px] tracking-widest font-medium" style={{ color: '#6b7280' }}>AI PLATFORM</div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: 'Features',      href: '#features'      },
            { label: 'How it works',  href: '#how-it-works'  },
            { label: 'Pricing',       href: '#pricing'       },
            { label: 'Docs',          href: '#docs'          },
          ].map(l => (
            <a key={l.label} href={l.href}
              onClick={e => { e.preventDefault(); document.querySelector(l.href)?.scrollIntoView({ behavior: 'smooth' }) }}
              className="text-sm font-medium transition-colors hover:text-white cursor-pointer" style={{ color: '#9ca3af' }}>{l.label}</a>
          ))}
        </div>
        <div className="hidden md:flex items-center gap-3">
          <Link href="/login" className="text-sm font-medium px-4 py-2 rounded-lg transition-all hover:text-white" style={{ color: '#9ca3af' }}>
            Sign in
          </Link>
          <Link href="/signup" className="text-sm font-semibold px-4 py-2 rounded-lg transition-all hover:opacity-90"
            style={{ background: 'linear-gradient(135deg,#FF4500,#FF8C00)', color: '#fff' }}>
            Get started free
          </Link>
        </div>
        <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} style={{ color: '#9ca3af' }}>
          {menuOpen ? <X size={20}/> : <Menu size={20}/>}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 pt-16 px-6 flex flex-col gap-4 animate-fade-in"
          style={{ background: 'rgba(8,11,18,0.98)' }}>
          {[
            { label: 'Features',     href: '#features'     },
            { label: 'How it works', href: '#how-it-works' },
            { label: 'Pricing',      href: '#pricing'      },
            { label: 'Docs',         href: '#docs'         },
          ].map(l => (
            <a key={l.label} href={l.href} onClick={e => { e.preventDefault(); setMenuOpen(false); document.querySelector(l.href)?.scrollIntoView({ behavior: 'smooth' }) }}
              className="text-lg font-medium py-3 border-b" style={{ color: '#9ca3af', borderColor: 'rgba(255,255,255,0.06)' }}>{l.label}</a>
          ))}
          <Link href="/login" className="text-lg font-medium py-3" style={{ color: '#9ca3af' }}>Sign in</Link>
          <Link href="/signup" className="text-center py-3 rounded-xl font-semibold mt-2"
            style={{ background: 'linear-gradient(135deg,#FF4500,#FF8C00)', color: '#fff' }}>Get started free</Link>
        </div>
      )}

      {/* ── HERO ── */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-[0.07]"
            style={{ background: 'radial-gradient(circle,#FF4500,transparent 70%)', filter: 'blur(80px)' }}/>
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-[0.05]"
            style={{ background: 'radial-gradient(circle,#FF8C00,transparent 70%)', filter: 'blur(60px)' }}/>
          <div className="absolute inset-0 opacity-[0.025]"
            style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.4) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.4) 1px,transparent 1px)', backgroundSize: '60px 60px' }}/>
        </div>

        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-8 animate-fade-in"
            style={{ background: 'rgba(255,69,0,0.1)', border: '1px solid rgba(255,69,0,0.25)', color: '#FF6B35' }}>
            <Zap size={12}/> AI-Powered Supply Chain Risk Intelligence
          </div>

          <h1 className="text-5xl lg:text-7xl font-bold leading-tight mb-6 animate-slide-up"
            style={{ letterSpacing: '-0.02em' }}>
            Know your supply chain<br/>
            <span style={{ background: 'linear-gradient(135deg,#FF4500,#FF8C00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              risks before they hit
            </span>
          </h1>

          <p className="text-lg lg:text-xl mb-10 max-w-2xl mx-auto leading-relaxed animate-slide-up"
            style={{ color: '#9ca3af', animationDelay: '0.1s' }}>
            RiskStream monitors your global supplier network 24/7 — scoring risk across geopolitical, financial, compliance and labor dimensions so you can act before disruption strikes.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Link href="/signup"
              className="flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold transition-all hover:scale-105 hover:shadow-2xl"
              style={{ background: 'linear-gradient(135deg,#FF4500,#FF8C00)', color: '#fff', boxShadow: '0 8px 32px rgba(255,69,0,0.3)' }}>
              Start monitoring free <ArrowRight size={16}/>
            </Link>
            <Link href="/login"
              className="flex items-center gap-2 px-8 py-4 rounded-xl text-base font-medium transition-all hover:scale-105"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff' }}>
              View live demo <Eye size={16}/>
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-16" style={{ color: '#4b5563' }}>
            {[<><Lock size={13}/> SOC 2 Type II</>, <><Shield size={13}/> GDPR Compliant</>, <><Check size={13}/> No credit card</>, <><RefreshCw size={13}/> 14-day free trial</>].map((b,i) => (
              <div key={i} className="flex items-center gap-1.5 text-xs font-medium">{b}</div>
            ))}
          </div>

          {/* World map */}
          <div className="animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <WorldMap />
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-20 px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold mb-2"
                style={{ background: 'linear-gradient(135deg,#FF4500,#FF8C00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                <Counter to={s.value} suffix={s.suffix}/>
              </div>
              <div className="text-sm" style={{ color: '#6b7280' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
              style={{ background: 'rgba(255,69,0,0.1)', border: '1px solid rgba(255,69,0,0.2)', color: '#FF6B35' }}>
              PLATFORM FEATURES
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Everything you need to<br/>
              <span style={{ background: 'linear-gradient(135deg,#FF4500,#FF8C00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                manage supply chain risk
              </span>
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#6b7280' }}>
              Eight integrated modules, one unified platform. From real-time scoring to boardroom-ready reports.
            </p>
          </div>

          {/* Feature grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {features.map((f, i) => {
              const Icon = f.icon
              const isActive = activeFeature === i
              return (
                <div key={i} onClick={() => setActiveFeature(i)}
                  className="rounded-2xl p-5 cursor-pointer transition-all duration-300"
                  style={{
                    background: isActive ? `${f.color}12` : 'rgba(255,255,255,0.025)',
                    border: `1px solid ${isActive ? f.color + '40' : 'rgba(255,255,255,0.07)'}`,
                    transform: isActive ? 'translateY(-2px)' : 'none',
                    boxShadow: isActive ? `0 8px 32px ${f.color}20` : 'none',
                  }}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: f.bg }}>
                      <Icon size={18} style={{ color: f.color }}/>
                    </div>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{ background: 'rgba(255,255,255,0.05)', color: '#4b5563' }}>
                      {f.num}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold mb-0.5 text-white">{f.title}</h3>
                  <p className="text-[10px] font-medium mb-2" style={{ color: f.color }}>{f.sub}</p>
                  <p className="text-[11px] leading-relaxed" style={{ color: '#6b7280' }}>{f.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS — expanded ── */}
      <section id="how-it-works" className="py-24 px-6" style={{ background: 'rgba(255,255,255,0.015)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
              style={{ background: 'rgba(96,165,250,0.1)', border: '1px solid rgba(96,165,250,0.2)', color: '#60a5fa' }}>
              HOW IT WORKS
            </div>
            <h2 className="text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Up and running in <span style={{ background: 'linear-gradient(135deg,#FF4500,#FF8C00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>minutes</span>
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#6b7280' }}>
              No complex setup. No professional services. Import your suppliers and RiskStream starts working immediately.
            </p>
          </div>

          {/* Steps */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {[
              { step:'01', title:'Import your suppliers', desc:'Upload a CSV or connect your ERP. Add supplier name, country, tier and spend. We handle the rest.', color:'#FF6B35',
                detail: ['Supports CSV, Excel, JSON', 'ERP connectors: SAP, Oracle, Coupa', 'Manual entry for quick onboarding', 'Bulk import up to 10,000 suppliers'] },
              { step:'02', title:'AI starts monitoring', desc:'Our engine immediately begins scoring each supplier across 4 risk dimensions using 50+ live data sources.', color:'#f97316',
                detail: ['Geopolitical, financial, labor, compliance', '50+ data sources updated in real-time', 'AI reasoning for every signal', 'Scores recalculated every 15 minutes'] },
              { step:'03', title:'Act on real-time alerts', desc:'Receive instant alerts when scores breach thresholds. Drill into signals, escalate to teammates, export reports.', color:'#eab308',
                detail: ['In-app, email, Slack, Teams delivery', 'One-click escalation to team members', 'Mark reviewed, snooze, add notes', 'Export to PDF, Excel, CSV, JSON'] },
            ].map((s, i) => (
              <div key={i} className="relative rounded-2xl p-6"
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="text-5xl font-black mb-4 leading-none" style={{ color: 'rgba(255,255,255,0.04)' }}>{s.step}</div>
                <div className="w-8 h-1 rounded-full mb-4" style={{ background: `linear-gradient(90deg,${s.color},transparent)` }}/>
                <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: '#6b7280' }}>{s.desc}</p>
                <ul className="space-y-1.5">
                  {s.detail.map((d, j) => (
                    <li key={j} className="flex items-center gap-2 text-xs" style={{ color: '#9ca3af' }}>
                      <div className="w-1 h-1 rounded-full shrink-0" style={{ background: s.color }}/>
                      {d}
                    </li>
                  ))}
                </ul>
                {i < 2 && (
                  <div className="hidden md:flex absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full items-center justify-center z-10"
                    style={{ background: 'rgba(255,69,0,0.15)', border: '1px solid rgba(255,69,0,0.3)' }}>
                    <ChevronRight size={12} style={{ color: '#FF6B35' }}/>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Architecture diagram */}
          <div className="rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <p className="text-xs font-semibold uppercase tracking-widest mb-6 text-center" style={{ color: '#4b5563' }}>Platform Architecture</p>
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              {[
                { label: 'Data Sources', items: ['News APIs', 'Financial filings', 'Social signals', 'Govt databases'], color: '#60a5fa' },
                { label: 'AI Engine', items: ['Signal parsing', 'Risk scoring', 'Anomaly detection', 'NLP reasoning'], color: '#FF6B35' },
                { label: 'Platform', items: ['Dashboard', 'Alerts', 'Reports', 'Team tools'], color: '#34d399' },
                { label: 'Integrations', items: ['REST API', 'Webhooks', 'Slack / Teams', 'ERP connectors'], color: '#a78bfa' },
              ].map((col, i) => (
                <div key={i} className="flex-1 min-w-0">
                  <div className="text-center mb-3">
                    <span className="text-[10px] font-bold px-2 py-1 rounded-full" style={{ background: `${col.color}15`, color: col.color }}>{col.label}</span>
                  </div>
                  <div className="rounded-xl p-3 space-y-1.5" style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${col.color}20` }}>
                    {col.items.map((item, j) => (
                      <div key={j} className="text-xs text-center py-1 rounded-lg" style={{ background: `${col.color}08`, color: '#9ca3af' }}>{item}</div>
                    ))}
                  </div>
                  {i < 3 && <div className="hidden md:block text-center mt-2 text-lg" style={{ color: '#374151' }}>→</div>}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="flex items-center justify-center gap-1 mb-4">
              {[...Array(5)].map((_,i) => <Star key={i} size={16} fill="#FF6B35" style={{ color: '#FF6B35' }}/>)}
            </div>
            <h2 className="text-4xl font-bold" style={{ letterSpacing: '-0.02em' }}>
              Trusted by supply chain leaders
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="rounded-2xl p-6"
                style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_,j) => <Star key={j} size={12} fill="#FF6B35" style={{ color: '#FF6B35' }}/>)}
                </div>
                <p className="text-sm leading-relaxed mb-5" style={{ color: '#d1d5db' }}>"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0"
                    style={{ background: t.color }}>
                    {t.avatar}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">{t.name}</p>
                    <p className="text-[10px]" style={{ color: '#6b7280' }}>{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" className="py-24 px-6" style={{ background: 'rgba(255,255,255,0.015)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
              style={{ background: 'rgba(52,211,153,0.1)', border: '1px solid rgba(52,211,153,0.2)', color: '#34d399' }}>
              PRICING
            </div>
            <h2 className="text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>Simple, transparent pricing</h2>
            <p className="text-base" style={{ color: '#6b7280' }}>Start free. Scale as you grow.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name:'Starter', price:'$0', period:'/mo', desc:'For teams just getting started with supply chain risk.',
                features:['Up to 25 suppliers','Basic risk scoring','Email alerts','CSV export'], color:'#6b7280', popular:false },
              { name:'Professional', price:'$299', period:'/mo', desc:'For growing teams that need real-time intelligence.',
                features:['Up to 200 suppliers','AI signal feed','Slack & Teams alerts','Custom reports','API access','5 team members'], color:'#FF6B35', popular:true },
              { name:'Enterprise', price:'Custom', period:'', desc:'For large organisations with complex supply chains.',
                features:['Unlimited suppliers','Dedicated AI model','SLA guarantee','SSO & SAML','Custom integrations','Unlimited team'], color:'#a78bfa', popular:false },
            ].map((p, i) => (
              <div key={i} className="relative rounded-2xl p-6 transition-all hover:scale-[1.02]"
                style={{
                  background: p.popular ? 'linear-gradient(135deg,rgba(255,69,0,0.12),rgba(255,140,0,0.06))' : 'rgba(255,255,255,0.025)',
                  border: `1px solid ${p.popular ? 'rgba(255,69,0,0.4)' : 'rgba(255,255,255,0.07)'}`,
                  boxShadow: p.popular ? '0 0 40px rgba(255,69,0,0.12)' : 'none',
                }}>
                {p.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[10px] font-bold"
                    style={{ background: 'linear-gradient(135deg,#FF4500,#FF8C00)', color: '#fff' }}>
                    MOST POPULAR
                  </div>
                )}
                <h3 className="text-base font-bold text-white mb-1">{p.name}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                  <span className="text-3xl font-black" style={{ color: p.color }}>{p.price}</span>
                  <span className="text-sm" style={{ color: '#6b7280' }}>{p.period}</span>
                </div>
                <p className="text-xs mb-5" style={{ color: '#6b7280' }}>{p.desc}</p>
                <div className="space-y-2 mb-6">
                  {p.features.map((f, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs" style={{ color: '#d1d5db' }}>
                      <Check size={12} style={{ color: p.color }}/> {f}
                    </div>
                  ))}
                </div>
                <Link href="/signup"
                  className="block text-center py-2.5 rounded-xl text-sm font-semibold transition-all hover:opacity-90"
                  style={p.popular
                    ? { background: 'linear-gradient(135deg,#FF4500,#FF8C00)', color: '#fff' }
                    : { background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff' }}>
                  {p.price === 'Custom' ? 'Contact sales' : 'Get started'}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOCS ── */}
      <section id="docs" className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold mb-4"
              style={{ background: 'rgba(167,139,250,0.1)', border: '1px solid rgba(167,139,250,0.2)', color: '#a78bfa' }}>
              DOCUMENTATION
            </div>
            <h2 className="text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
              Everything you need to <span style={{ background: 'linear-gradient(135deg,#FF4500,#FF8C00)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>build & integrate</span>
            </h2>
            <p className="text-base max-w-xl mx-auto" style={{ color: '#6b7280' }}>
              Full REST API, webhooks, SDKs and guides. Get your first risk score in under 5 minutes.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Quick start */}
            <div className="lg:col-span-2 rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ background: 'rgba(255,69,0,0.15)' }}>
                  <Zap size={13} style={{ color: '#FF6B35' }}/>
                </div>
                <span className="text-sm font-bold text-white">Quick Start</span>
                <span className="text-[10px] px-2 py-0.5 rounded-full ml-auto" style={{ background: 'rgba(34,197,94,0.12)', color: '#34d399' }}>5 min</span>
              </div>
              {/* Code block */}
              <div className="rounded-xl p-4 mb-4 font-mono text-xs leading-relaxed overflow-x-auto"
                style={{ background: '#0d1117', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ color: '#6b7280' }}># 1. Authenticate</div>
                <div><span style={{ color: '#60a5fa' }}>curl</span> <span style={{ color: '#34d399' }}>-X POST</span> https://api.riskstream.ai/auth/token \</div>
                <div className="pl-4"><span style={{ color: '#f97316' }}>-H</span> <span style={{ color: '#fbbf24' }}>"Content-Type: application/json"</span> \</div>
                <div className="pl-4"><span style={{ color: '#f97316' }}>-d</span> <span style={{ color: '#fbbf24' }}>{`'{"email":"you@co.com","password":"••••"}'`}</span></div>
                <div className="mt-3" style={{ color: '#6b7280' }}># 2. Get supplier risk score</div>
                <div><span style={{ color: '#60a5fa' }}>curl</span> https://api.riskstream.ai/suppliers/s2 \</div>
                <div className="pl-4"><span style={{ color: '#f97316' }}>-H</span> <span style={{ color: '#fbbf24' }}>"Authorization: Bearer {'<token>'}"</span></div>
                <div className="mt-3" style={{ color: '#6b7280' }}># 3. Fetch live signals</div>
                <div><span style={{ color: '#60a5fa' }}>curl</span> https://api.riskstream.ai/suppliers/s2/signals<span style={{ color: '#a78bfa' }}>?type=ai&impact=critical</span></div>
              </div>
              <div className="flex items-center gap-3">
                <Link href="/login" className="flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg transition-all hover:opacity-90"
                  style={{ background: 'linear-gradient(135deg,#FF4500,#FF8C00)', color: '#fff' }}>
                  Try in dashboard <ArrowRight size={12}/>
                </Link>
                <span className="text-xs" style={{ color: '#4b5563' }}>or copy the snippet above</span>
              </div>
            </div>

            {/* API endpoints */}
            <div className="rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.025)', border: '1px solid rgba(255,255,255,0.07)' }}>
              <p className="text-sm font-bold text-white mb-4">API Reference</p>
              <div className="space-y-2">
                {[
                  { method:'GET',   path:'/dashboard/overview',      color:'#34d399' },
                  { method:'GET',   path:'/risk/scores',             color:'#34d399' },
                  { method:'GET',   path:'/suppliers/{id}',          color:'#34d399' },
                  { method:'GET',   path:'/suppliers/{id}/signals',  color:'#34d399' },
                  { method:'GET',   path:'/alerts',                  color:'#34d399' },
                  { method:'PATCH', path:'/alerts/{id}/status',      color:'#f97316' },
                  { method:'POST',  path:'/reports/generate',        color:'#60a5fa' },
                  { method:'GET',   path:'/reports/{id}/export',     color:'#34d399' },
                  { method:'POST',  path:'/team/invite',             color:'#60a5fa' },
                  { method:'GET',   path:'/team/members',            color:'#34d399' },
                ].map((ep, i) => (
                  <div key={i} className="flex items-center gap-2 py-1.5 px-2 rounded-lg transition-all hover:bg-white/5 cursor-pointer">
                    <span className="text-[9px] font-bold w-10 shrink-0" style={{ color: ep.color }}>{ep.method}</span>
                    <span className="text-[10px] font-mono truncate" style={{ color: '#9ca3af' }}>{ep.path}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Doc cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { icon: FileText, color:'#60a5fa', bg:'rgba(96,165,250,0.1)',  title:'Getting Started',   desc:'Install, authenticate and make your first API call in under 5 minutes.' },
              { icon: Shield,   color:'#34d399', bg:'rgba(52,211,153,0.1)',  title:'Authentication',    desc:'API keys, OAuth 2.0, JWT tokens and role-based access control.' },
              { icon: Zap,      color:'#f97316', bg:'rgba(249,115,22,0.1)',  title:'Webhooks',          desc:'Real-time event delivery to your endpoints. Retry logic and signature verification.' },
              { icon: Users,    color:'#a78bfa', bg:'rgba(167,139,250,0.1)', title:'SDKs & Libraries',  desc:'Official clients for Node.js, Python, Go and Java. Community SDKs for Ruby, PHP.' },
            ].map((d, i) => {
              const Icon = d.icon
              return (
                <div key={i} className="rounded-xl p-4 cursor-pointer transition-all hover:scale-[1.02]"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = `${d.color}30`)}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)')}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center mb-3" style={{ background: d.bg }}>
                    <Icon size={15} style={{ color: d.color }}/>
                  </div>
                  <p className="text-xs font-bold text-white mb-1">{d.title}</p>
                  <p className="text-[11px] leading-relaxed" style={{ color: '#6b7280' }}>{d.desc}</p>
                  <div className="flex items-center gap-1 mt-3 text-[10px] font-medium" style={{ color: d.color }}>
                    Read docs <ChevronRight size={10}/>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="relative rounded-3xl p-12 overflow-hidden"
            style={{ background: 'linear-gradient(135deg,rgba(255,69,0,0.15),rgba(255,140,0,0.08))', border: '1px solid rgba(255,69,0,0.25)' }}>
            <div className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(ellipse at 50% 0%,rgba(255,69,0,0.15),transparent 70%)' }}/>
            <div className="relative z-10">
              <div className="flex items-center justify-center gap-1 mb-4">
                {[...Array(5)].map((_,i) => <Star key={i} size={14} fill="#FF6B35" style={{ color: '#FF6B35' }}/>)}
              </div>
              <h2 className="text-4xl font-bold mb-4" style={{ letterSpacing: '-0.02em' }}>
                Ready to de-risk your supply chain?
              </h2>
              <p className="text-base mb-8" style={{ color: '#9ca3af' }}>
                Join supply chain teams using RiskStream to catch disruptions before they happen. No credit card required.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup"
                  className="flex items-center gap-2 px-8 py-4 rounded-xl text-base font-semibold transition-all hover:scale-105"
                  style={{ background: 'linear-gradient(135deg,#FF4500,#FF8C00)', color: '#fff', boxShadow: '0 8px 32px rgba(255,69,0,0.3)' }}>
                  Start free trial <ArrowRight size={16}/>
                </Link>
                <Link href="/login"
                  className="flex items-center gap-2 px-8 py-4 rounded-xl text-base font-medium transition-all hover:scale-105"
                  style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff' }}>
                  Sign in <ChevronRight size={16}/>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="py-12 px-6" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#FF4500,#FF8C00)' }}>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L4 5.5V11.5C4 15.8 7.4 19.8 12 21C16.6 19.8 20 15.8 20 11.5V5.5L12 2Z" fill="white" fillOpacity="0.15" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                  <polyline points="5,12 8,12 9.5,8.5 11.5,15.5 13.5,10 15,12 19,12" stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
                </svg>
              </div>
              <div>
                <div className="text-sm font-bold">RiskStream AI</div>
                <div className="text-[10px]" style={{ color: '#4b5563' }}>© 2025 · v2.3.5</div>
              </div>
            </div>
            <div className="flex items-center gap-6">
              {['Privacy','Terms','Security','Docs','Status'].map(l => (
                <a key={l} href="#" className="text-xs transition-colors hover:text-white" style={{ color: '#4b5563' }}>{l}</a>
              ))}
            </div>
            <div className="flex items-center gap-2 text-xs" style={{ color: '#4b5563' }}>
              <Activity size={12} className="text-green-500"/>
              All systems operational
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
