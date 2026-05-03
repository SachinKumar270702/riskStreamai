export type RiskLevel = 'critical' | 'high' | 'medium' | 'low'

export interface SupplierContact {
  name: string
  role: string
  email: string
  phone: string
}

export interface RiskCategory {
  id: string
  label: string
  score: number
  trend: 'up' | 'down' | 'neutral'
  change: string
  color: string
  signals: string[]
}

export interface Signal {
  id: string
  type: 'news' | 'social' | 'filing' | 'ai'
  title: string
  source: string
  summary: string
  impact: RiskLevel
  category: string
  timeAgo: string
  url?: string
  aiReasoning?: string
}

export interface TimelineEvent {
  date: string
  score: number
  event?: string
  severity?: RiskLevel
}

export interface Supplier {
  id: string
  name: string
  flag: string
  country: string
  city: string
  category: string
  tier: 1 | 2 | 3
  riskLevel: RiskLevel
  overallScore: number
  annualSpend: string
  contractValue: string
  contractExpiry: string
  lastAuditDate: string
  nextAuditDate: string
  employeeCount: string
  founded: string
  website: string
  contact: SupplierContact
  riskCategories: RiskCategory[]
  signals: Signal[]
  timeline: TimelineEvent[]
  description: string
  certifications: string[]
}

export const suppliersData: Supplier[] = [
  {
    id: 's2',
    name: 'ShenZhen Components',
    flag: '🇨🇳',
    country: 'China',
    city: 'Shenzhen, Guangdong',
    category: 'Semiconductors',
    tier: 1,
    riskLevel: 'critical',
    overallScore: 81,
    annualSpend: '$12.4M',
    contractValue: '$38.2M',
    contractExpiry: 'Dec 2026',
    lastAuditDate: 'Jan 15, 2025',
    nextAuditDate: 'Jul 15, 2025',
    employeeCount: '4,200',
    founded: '2008',
    website: 'szcmponents.cn',
    description: 'Tier-1 semiconductor and PCB assembly supplier. Primary source for advanced logic chips and passive components.',
    certifications: ['ISO 9001', 'ISO 14001', 'IATF 16949'],
    contact: {
      name: 'Wei Zhang',
      role: 'Account Manager',
      email: 'w.zhang@szcomponents.cn',
      phone: '+86 755 8234 5678',
    },
    riskCategories: [
      { id: 'geopolitical', label: 'Geopolitical', score: 88, trend: 'up', change: '+12 pts', color: '#ef4444',
        signals: ['US-China export controls on rare earths', 'Taiwan Strait tensions rising', 'CHIPS Act supply chain audit'] },
      { id: 'financial', label: 'Financial', score: 74, trend: 'up', change: '+6 pts', color: '#f97316',
        signals: ['Revenue down 18% YoY', 'Debt-to-equity ratio elevated at 2.3x', 'Delayed Q1 financial filing'] },
      { id: 'compliance', label: 'Compliance', score: 79, trend: 'neutral', change: '0 pts', color: '#eab308',
        signals: ['Forced labor audit pending', 'UFLPA watchlist proximity', 'Environmental fine issued Mar 2025'] },
      { id: 'labor', label: 'Labor', score: 55, trend: 'down', change: '-4 pts', color: '#22c55e',
        signals: ['Worker turnover stabilized at 12%', 'Wage dispute resolved Feb 2025'] },
    ],
    signals: [
      { id: 'sig1', type: 'news', title: 'US expands rare earth export restrictions targeting Chinese suppliers', source: 'Reuters', summary: 'New BIS regulations effective June 2025 restrict export of 12 rare earth compounds critical to semiconductor manufacturing, directly affecting SZ Components supply chain.', impact: 'critical', category: 'Geopolitical', timeAgo: '14 min ago', aiReasoning: 'This directly impacts SZ Components\' ability to source neodymium and dysprosium used in chip fab. Estimated 30-45 day supply disruption window.' },
      { id: 'sig2', type: 'filing', title: 'Q1 2025 Financial Filing: Revenue decline of 18% YoY', source: 'CNIPA Registry', summary: 'Annual revenue fell to ¥820M from ¥1.02B prior year. Cash position reduced to ¥45M — 60-day operating runway concern flagged.', impact: 'high', category: 'Financial', timeAgo: '2 hr ago', aiReasoning: 'Cash burn rate and declining revenue suggest potential solvency issues within 18 months if trend continues. Credit risk elevated.' },
      { id: 'sig3', type: 'news', title: 'Shenzhen factory fire investigation: SZ Components facility cited', source: 'South China Morning Post', summary: 'Local fire authority cited SZ Components\' Longhua facility for electrical safety violations. Partial production halt expected for 2 weeks.', impact: 'high', category: 'Operations', timeAgo: '5 hr ago' },
      { id: 'sig4', type: 'social', title: 'LinkedIn: mass layoffs reported by SZ Components employees', source: 'LinkedIn Signal', summary: '47 employee posts in the last 72 hours reference "restructuring" or "layoffs". Senior engineering staff departures detected.', impact: 'medium', category: 'Labor', timeAgo: '1 day ago', aiReasoning: 'Engineering talent loss correlated with quality degradation in 3 of 5 past similar cases across our supplier base.' },
      { id: 'sig5', type: 'ai', title: 'AI Risk Flag: Delivery lead time anomaly detected', source: 'RiskStream AI', summary: 'Purchase order fulfillment time increased from avg 18 days to 34 days over the last 6 weeks — 89% probability of supply disruption in next 30 days.', impact: 'critical', category: 'Operations', timeAgo: '3 hr ago', aiReasoning: 'Pattern matches pre-disruption signatures seen in 12 historical cases. Recommend dual-sourcing activation.' },
    ],
    timeline: [
      { date: 'Nov 3', score: 52 }, { date: 'Nov 10', score: 55 }, { date: 'Nov 17', score: 51 },
      { date: 'Nov 24', score: 58 }, { date: 'Dec 1', score: 60 }, { date: 'Dec 8', score: 57 },
      { date: 'Dec 15', score: 62, event: 'Export controls announced', severity: 'high' },
      { date: 'Dec 22', score: 68 }, { date: 'Dec 29', score: 65 }, { date: 'Jan 5', score: 63 },
      { date: 'Jan 12', score: 70, event: 'Financial filing delay', severity: 'high' },
      { date: 'Jan 19', score: 72 }, { date: 'Jan 26', score: 69 }, { date: 'Feb 2', score: 74 },
      { date: 'Feb 9', score: 77, event: 'Factory fire incident', severity: 'critical' },
      { date: 'Feb 16', score: 80 }, { date: 'Feb 23', score: 78 }, { date: 'Mar 2', score: 81 },
    ],
  },
  {
    id: 's6',
    name: 'BrazilMet S.A.',
    flag: '🇧🇷',
    country: 'Brazil',
    city: 'São Paulo, SP',
    category: 'Raw Materials',
    tier: 1,
    riskLevel: 'critical',
    overallScore: 76,
    annualSpend: '$8.1M',
    contractValue: '$24.5M',
    contractExpiry: 'Mar 2027',
    lastAuditDate: 'Oct 10, 2024',
    nextAuditDate: 'Apr 10, 2025',
    employeeCount: '2,800',
    founded: '1997',
    website: 'brazilmet.com.br',
    description: 'Primary raw materials supplier for ferrous and non-ferrous metals. Critical for automotive and industrial manufacturing.',
    certifications: ['ISO 9001', 'OHSAS 18001', 'FSC Certified'],
    contact: {
      name: 'Ana Costa',
      role: 'Supply Chain Director',
      email: 'a.costa@brazilmet.com.br',
      phone: '+55 11 3245 6789',
    },
    riskCategories: [
      { id: 'labor', label: 'Labor', score: 85, trend: 'up', change: '+18 pts', color: '#ef4444',
        signals: ['Mining strike day 3 — Port of Santos closed', 'Union demands 28% wage increase', '3,200 workers affected'] },
      { id: 'geopolitical', label: 'Geopolitical', score: 72, trend: 'up', change: '+5 pts', color: '#f97316',
        signals: ['Brazil election uncertainty', 'IBAMA environmental crackdown on mining', 'Tariff renegotiation ongoing'] },
      { id: 'financial', label: 'Financial', score: 65, trend: 'neutral', change: '+1 pt', color: '#eab308',
        signals: ['BRL weakening 8% vs USD', 'Commodity price volatility', 'Revenue stable but margins compressed'] },
      { id: 'compliance', label: 'Compliance', score: 48, trend: 'down', change: '-6 pts', color: '#22c55e',
        signals: ['Environmental compliance improved post-audit', 'IBAMA fine paid Mar 2025'] },
    ],
    signals: [
      { id: 'sig1', type: 'news', title: 'Mining strike enters day 3 — Port of Santos shipments halted', source: 'Agência Brasil', summary: 'Nationwide mining union strike has grounded operations at BrazilMet\'s Serra Pelada facility. All outbound shipments from Port of Santos suspended indefinitely.', impact: 'critical', category: 'Labor', timeAgo: '1 hr ago', aiReasoning: 'Historical data shows similar strikes last avg 11 days. Recommend activating 45-day raw material buffer inventory now.' },
      { id: 'sig2', type: 'social', title: 'Strike coverage spreads — social sentiment strongly pro-union', source: 'Twitter/X Monitor', summary: '12,400 mentions of #GreveBrazilMet trending nationally. Government mediation talks failed round 1.', impact: 'high', category: 'Labor', timeAgo: '3 hr ago' },
      { id: 'sig3', type: 'filing', title: 'Q4 2024: Revenue stable, EBITDA margin compressed to 8.2%', source: 'CVM Brazil', summary: 'Annual revenue R$1.2B (+2% YoY). EBITDA margin declined from 14.1% to 8.2% due to rising labor and energy costs.', impact: 'medium', category: 'Financial', timeAgo: '1 day ago' },
      { id: 'sig4', type: 'ai', title: 'AI Risk Flag: Supply gap of 340 tons of ferrous material projected', source: 'RiskStream AI', summary: 'If strike continues beyond 7 days, a 340-ton shortfall in Q2 raw material deliveries is projected with 91% confidence.', impact: 'critical', category: 'Operations', timeAgo: '2 hr ago', aiReasoning: 'Based on current strike trajectory, port closure duration, and your downstream production schedule, immediate dual-sourcing from MexiCo Logistics and SA Mining Corp recommended.' },
    ],
    timeline: [
      { date: 'Nov 3', score: 42 }, { date: 'Nov 10', score: 44 }, { date: 'Nov 17', score: 43 },
      { date: 'Nov 24', score: 48 }, { date: 'Dec 1', score: 46 }, { date: 'Dec 8', score: 50 },
      { date: 'Dec 15', score: 52 }, { date: 'Dec 22', score: 55, event: 'Union wage talks begin', severity: 'medium' },
      { date: 'Dec 29', score: 57 }, { date: 'Jan 5', score: 60 }, { date: 'Jan 12', score: 58 },
      { date: 'Jan 19', score: 62 }, { date: 'Jan 26', score: 65 }, { date: 'Feb 2', score: 68 },
      { date: 'Feb 9', score: 70 }, { date: 'Feb 16', score: 73, event: 'Strike begins', severity: 'critical' },
      { date: 'Feb 23', score: 75 }, { date: 'Mar 2', score: 76 },
    ],
  },
  {
    id: 's3',
    name: 'EuroSup GmbH',
    flag: '🇩🇪',
    country: 'Germany',
    city: 'Munich, Bavaria',
    category: 'Auto Parts',
    tier: 2,
    riskLevel: 'low',
    overallScore: 27,
    annualSpend: '$5.6M',
    contractValue: '$16.8M',
    contractExpiry: 'Jun 2028',
    lastAuditDate: 'Feb 20, 2025',
    nextAuditDate: 'Feb 20, 2026',
    employeeCount: '890',
    founded: '1985',
    website: 'eurosup.de',
    description: 'Precision automotive component manufacturer. Specializes in drivetrain and suspension systems.',
    certifications: ['ISO 9001', 'IATF 16949', 'ISO 14001', 'TISAX'],
    contact: {
      name: 'Klaus Müller',
      role: 'Key Account Manager',
      email: 'k.mueller@eurosup.de',
      phone: '+49 89 1234 5678',
    },
    riskCategories: [
      { id: 'financial', label: 'Financial', score: 28, trend: 'down', change: '-3 pts', color: '#22c55e',
        signals: ['Revenue up 6% YoY', 'A- credit rating maintained', 'Strong EBITDA at 18.4%'] },
      { id: 'compliance', label: 'Compliance', score: 22, trend: 'neutral', change: '0 pts', color: '#22c55e',
        signals: ['ISO 9001 recertified Jan 2025', 'Zero non-conformances in last audit', 'CSRD reporting on track'] },
      { id: 'geopolitical', label: 'Geopolitical', score: 31, trend: 'up', change: '+2 pts', color: '#22c55e',
        signals: ['EU tariff changes on auto parts', 'Stable political environment'] },
      { id: 'labor', label: 'Labor', score: 25, trend: 'neutral', change: '0 pts', color: '#22c55e',
        signals: ['Low turnover at 4.2%', 'IG Metall agreement in place until 2027'] },
    ],
    signals: [
      { id: 'sig1', type: 'news', title: 'EuroSup GmbH expands Munich facility — capacity +25%', source: 'Automobilwoche', summary: 'EuroSup announced a €12M investment in Munich plant expansion, increasing production capacity by 25% for precision drivetrain components.', impact: 'low', category: 'Operations', timeAgo: '2 days ago' },
      { id: 'sig2', type: 'filing', title: 'FY2024 Annual Report: Record revenue €240M, EBITDA 18.4%', source: 'Handelsregister', summary: 'Strong performance driven by EV transition component demand. Balance sheet remains robust with net cash position of €28M.', impact: 'low', category: 'Financial', timeAgo: '3 days ago' },
    ],
    timeline: [
      { date: 'Nov 3', score: 32 }, { date: 'Nov 10', score: 30 }, { date: 'Nov 17', score: 29 },
      { date: 'Nov 24', score: 31 }, { date: 'Dec 1', score: 28 }, { date: 'Dec 8', score: 27 },
      { date: 'Dec 15', score: 29 }, { date: 'Dec 22', score: 26 }, { date: 'Dec 29', score: 28 },
      { date: 'Jan 5', score: 25 }, { date: 'Jan 12', score: 27 }, { date: 'Jan 19', score: 24 },
      { date: 'Jan 26', score: 26 }, { date: 'Feb 2', score: 25 }, { date: 'Feb 9', score: 23 },
      { date: 'Feb 16', score: 27, event: 'Audit passed', severity: 'low' }, { date: 'Feb 23', score: 25 }, { date: 'Mar 2', score: 27 },
    ],
  },
  {
    id: 's4',
    name: 'Apex Textiles',
    flag: '🇮🇳',
    country: 'India',
    city: 'Surat, Gujarat',
    category: 'Textiles',
    tier: 2,
    riskLevel: 'high',
    overallScore: 61,
    annualSpend: '$3.2M',
    contractValue: '$9.8M',
    contractExpiry: 'Sep 2026',
    lastAuditDate: 'Nov 5, 2024',
    nextAuditDate: 'May 5, 2025',
    employeeCount: '1,400',
    founded: '2011',
    website: 'apextextiles.in',
    description: 'Textile and garment manufacturer. Primary supplier for workwear and industrial fabric products.',
    certifications: ['GOTS', 'OEKO-TEX 100', 'ISO 9001'],
    contact: {
      name: 'Priya Sharma',
      role: 'Export Manager',
      email: 'p.sharma@apextextiles.in',
      phone: '+91 261 234 5678',
    },
    riskCategories: [
      { id: 'compliance', label: 'Compliance', score: 72, trend: 'up', change: '+9 pts', color: '#ef4444',
        signals: ['Failed EU CBAM sustainability audit', 'Carbon disclosure gap — Scope 3 missing', 'EUDR compliance deadline missed'] },
      { id: 'geopolitical', label: 'Geopolitical', score: 58, trend: 'up', change: '+4 pts', color: '#f97316',
        signals: ['India-EU FTA negotiations stalled', 'INR volatility +6% vs EUR'] },
      { id: 'labor', label: 'Labor', score: 55, trend: 'neutral', change: '+1 pt', color: '#eab308',
        signals: ['Overtime hours exceed local limits', '2 minor safety incidents Q1 2025'] },
      { id: 'financial', label: 'Financial', score: 48, trend: 'down', change: '-3 pts', color: '#22c55e',
        signals: ['Revenue growing 11% YoY', 'Credit improved to BB'] },
    ],
    signals: [
      { id: 'sig1', type: 'filing', title: 'EU CBAM compliance audit FAILED — critical gaps identified', source: 'EU Registry', summary: 'Apex Textiles failed the Carbon Border Adjustment Mechanism audit with 3 critical non-conformances. Re-audit mandatory before June 2025 or import restrictions apply.', impact: 'critical', category: 'Compliance', timeAgo: '6 hr ago', aiReasoning: 'CBAM failure could trigger import bans affecting €3.2M of contracted goods. Recommend immediate corrective action plan activation.' },
      { id: 'sig2', type: 'news', title: 'India-EU trade negotiations stall on textile tariffs', source: 'Business Standard', summary: 'FTA talks deadlocked on textile sector carve-outs, risking tariff increases of 8-12% on Indian garment exports to EU.', impact: 'medium', category: 'Geopolitical', timeAgo: '1 day ago' },
    ],
    timeline: [
      { date: 'Nov 3', score: 44 }, { date: 'Nov 10', score: 46 }, { date: 'Nov 17', score: 48 },
      { date: 'Nov 24', score: 45 }, { date: 'Dec 1', score: 50 }, { date: 'Dec 8', score: 52 },
      { date: 'Dec 15', score: 50 }, { date: 'Dec 22', score: 53 }, { date: 'Dec 29', score: 55 },
      { date: 'Jan 5', score: 53 }, { date: 'Jan 12', score: 56 }, { date: 'Jan 19', score: 58 },
      { date: 'Jan 26', score: 57 }, { date: 'Feb 2', score: 60, event: 'CBAM audit started', severity: 'medium' },
      { date: 'Feb 9', score: 58 }, { date: 'Feb 16', score: 62, event: 'Audit failed', severity: 'critical' },
      { date: 'Feb 23', score: 60 }, { date: 'Mar 2', score: 61 },
    ],
  },
  {
    id: 's1',
    name: 'TechCore Manufacturing',
    flag: '🇺🇸',
    country: 'USA',
    city: 'Austin, Texas',
    category: 'Electronics',
    tier: 1,
    riskLevel: 'medium',
    overallScore: 58,
    annualSpend: '$9.7M',
    contractValue: '$29.1M',
    contractExpiry: 'Aug 2027',
    lastAuditDate: 'Dec 1, 2024',
    nextAuditDate: 'Jun 1, 2025',
    employeeCount: '1,850',
    founded: '2004',
    website: 'techcoremfg.com',
    description: 'Electronics contract manufacturer. Specializes in PCB assembly, IoT modules, and industrial controllers.',
    certifications: ['ISO 9001', 'UL Listed', 'IPC-A-610', 'ITAR Registered'],
    contact: {
      name: 'James Miller',
      role: 'VP Supply Chain',
      email: 'j.miller@techcoremfg.com',
      phone: '+1 512 234 5678',
    },
    riskCategories: [
      { id: 'financial', label: 'Financial', score: 62, trend: 'up', change: '+5 pts', color: '#f97316',
        signals: ['Revenue flat YoY — margin pressure from chip costs', 'Line of credit increased to $45M', 'DSO increasing trend'] },
      { id: 'compliance', label: 'Compliance', score: 55, trend: 'neutral', change: '0 pts', color: '#eab308',
        signals: ['ITAR audit pending Q2 2025', 'Minor EHS finding from Dec audit'] },
      { id: 'geopolitical', label: 'Geopolitical', score: 48, trend: 'neutral', change: '-1 pt', color: '#22c55e',
        signals: ['CHIPS Act funding application in progress', 'Texas grid resilience concerns'] },
      { id: 'labor', label: 'Labor', score: 65, trend: 'up', change: '+7 pts', color: '#f97316',
        signals: ['Skilled technician shortage — 14% vacancy rate', '3 OSHA recordable incidents Q1 2025', 'Wages up 12% to compete with Austin tech sector'] },
    ],
    signals: [
      { id: 'sig1', type: 'news', title: 'Austin electronics sector wages surge — TechCore faces retention risk', source: 'Austin Business Journal', summary: 'Semiconductor boom in Austin driving wage inflation of 15-20% for skilled electronics technicians. TechCore faces elevated attrition pressure.', impact: 'high', category: 'Labor', timeAgo: '8 hr ago' },
      { id: 'sig2', type: 'ai', title: 'AI Flag: Quality rejection rate uptick — 2.1% → 3.8%', source: 'RiskStream AI', summary: 'PCB assembly rejection rates increased from 2.1% to 3.8% over last 6 weeks, correlated with new hire onboarding surge. Quality risk elevated.', impact: 'medium', category: 'Operations', timeAgo: '4 hr ago', aiReasoning: 'Pattern linked to technician turnover. Recommend quality audit trigger before next major PO.' },
    ],
    timeline: [
      { date: 'Nov 3', score: 45 }, { date: 'Nov 10', score: 47 }, { date: 'Nov 17', score: 44 },
      { date: 'Nov 24', score: 49 }, { date: 'Dec 1', score: 50, event: 'Audit completed', severity: 'low' },
      { date: 'Dec 8', score: 48 }, { date: 'Dec 15', score: 51 }, { date: 'Dec 22', score: 53 },
      { date: 'Dec 29', score: 52 }, { date: 'Jan 5', score: 55 }, { date: 'Jan 12', score: 54 },
      { date: 'Jan 19', score: 57 }, { date: 'Jan 26', score: 56, event: 'OSHA incidents', severity: 'medium' },
      { date: 'Feb 2', score: 59 }, { date: 'Feb 9', score: 57 }, { date: 'Feb 16', score: 60 },
      { date: 'Feb 23', score: 58 }, { date: 'Mar 2', score: 58 },
    ],
  },
]

export function getSupplier(id: string): Supplier | undefined {
  return suppliersData.find(s => s.id === id)
}

export function getRiskColor(level: RiskLevel | string): { color: string; bg: string; border: string; label: string } {
  const map: Record<string, { color: string; bg: string; border: string; label: string }> = {
    critical: { color: '#ef4444', bg: 'rgba(239,68,68,0.12)', border: 'rgba(239,68,68,0.25)', label: 'CRITICAL' },
    high:     { color: '#f97316', bg: 'rgba(249,115,22,0.12)', border: 'rgba(249,115,22,0.25)', label: 'HIGH' },
    medium:   { color: '#eab308', bg: 'rgba(234,179,8,0.12)',  border: 'rgba(234,179,8,0.25)',  label: 'MEDIUM' },
    low:      { color: '#22c55e', bg: 'rgba(34,197,94,0.12)',  border: 'rgba(34,197,94,0.25)',  label: 'LOW' },
  }
  return map[level] ?? map.medium
}
