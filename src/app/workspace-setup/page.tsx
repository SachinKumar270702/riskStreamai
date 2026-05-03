'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronRight, ChevronLeft, Loader2, Upload, Plus, X, AlertCircle } from 'lucide-react'

type Step = 1 | 2 | 3 | 4

interface Supplier {
  id: string
  name: string
  country: string
  tier: 'Tier 1' | 'Tier 2' | 'Tier 3'
  category: string
  spend: string
}

interface RiskCategory {
  name: string
  selected: boolean
}

export default function WorkspaceSetupPage() {
  const router = useRouter()
  const [step, setStep] = useState<Step>(1)
  const [loading, setLoading] = useState(false)
  const [logoFile, setLogoFile] = useState<File | null>(null)
  const [logoPreview, setLogoPreview] = useState('')
  const [formData, setFormData] = useState({
    timezone: 'UTC',
    currency: 'USD',
    language: 'English',
  })
  const [suppliers, setSuppliers] = useState<Supplier[]>([])
  const [newSupplier, setNewSupplier] = useState({
    name: '',
    country: '',
    tier: 'Tier 1' as const,
    category: '',
    spend: '',
  })
  const [csvFile, setCsvFile] = useState<File | null>(null)
  const [riskCategories, setRiskCategories] = useState<RiskCategory[]>([
    { name: 'Financial', selected: true },
    { name: 'Geopolitical', selected: true },
    { name: 'Labor', selected: false },
    { name: 'Compliance', selected: true },
    { name: 'ESG', selected: false },
  ])
  const [thresholds, setThresholds] = useState({
    Financial: 70,
    Geopolitical: 65,
    Labor: 60,
    Compliance: 75,
    ESG: 50,
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('image/')) {
      setLogoFile(file)
      const reader = new FileReader()
      reader.onloadend = () => setLogoPreview(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  const handleCsvUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && file.type === 'text/csv') {
      setCsvFile(file)
      // Parse CSV (simplified)
      // In production, use a proper CSV parser
    }
  }

  const addSupplier = () => {
    if (!newSupplier.name || !newSupplier.country || !newSupplier.category || !newSupplier.spend) {
      setErrors({ supplier: 'Please fill all supplier fields' })
      return
    }
    setSuppliers([...suppliers, { ...newSupplier, id: Date.now().toString() }])
    setNewSupplier({ name: '', country: '', tier: 'Tier 1', category: '', spend: '' })
    setErrors({})
  }

  const removeSupplier = (id: string) => {
    setSuppliers(suppliers.filter(s => s.id !== id))
  }

  const toggleRiskCategory = (name: string) => {
    setRiskCategories(riskCategories.map(r => 
      r.name === name ? { ...r, selected: !r.selected } : r
    ))
  }

  const validateStep = () => {
    const newErrors: Record<string, string> = {}

    if (step === 1 && !logoFile) {
      newErrors.logo = 'Company logo is required'
    }
    if (step === 2) {
      if (suppliers.length === 0 && !csvFile) {
        newErrors.suppliers = 'Please add suppliers or upload CSV'
      }
    }
    if (step === 3) {
      const selectedRisks = riskCategories.filter(r => r.selected)
      if (selectedRisks.length === 0) {
        newErrors.risks = 'Please select at least one risk category'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = async () => {
    if (!validateStep()) return

    if (step === 4) {
      setLoading(true)
      await new Promise(res => setTimeout(res, 1500))
      // Simulate completion
      router.push('/dashboard')
    } else {
      setStep((step + 1) as Step)
    }
  }

  const handlePrev = () => {
    if (step > 1) setStep((step - 1) as Step)
  }

  const categories = ['Electronics', 'Raw Materials', 'Logistics', 'Packaging', 'Chemical', 'Parts']
  const countries = ['USA', 'China', 'Germany', 'India', 'Mexico', 'Vietnam', 'Japan', 'UK', 'Canada', 'Brazil']
  const timezones = ['UTC', 'EST', 'CST', 'MST', 'PST', 'GMT', 'IST', 'JST']
  const currencies = ['USD', 'EUR', 'GBP', 'CNY', 'INR', 'JPY']

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden"
      style={{ background: '#0a0a0a' }}>

      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 spin-slow"
        style={{ background: 'radial-gradient(circle, #FF4500 0%, transparent 70%)', filter: 'blur(60px)' }} />

      {/* Progress bar */}
      <div className="relative z-10 h-1" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <div className="h-full transition-all duration-500" 
          style={{ width: `${(step / 4) * 100}%`, background: 'linear-gradient(90deg, #FF4500, #FF8C00)' }} />
      </div>

      {/* Main content */}
      <div className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-3xl">

          {/* Header */}
          <div className="mb-12 animate-slide-up">
            <div className="inline-flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center" 
                style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)' }}>
                <span className="font-bold text-white text-sm">0{step}</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  {step === 1 && 'Step 1 — Company Profile'}
                  {step === 2 && 'Step 2 — Supplier Import'}
                  {step === 3 && 'Step 3 — Risk Preferences'}
                  {step === 4 && 'Step 4 — Alert Thresholds'}
                </h1>
                <p className="text-sm text-gray-500 mt-1">
                  {step === 1 && 'Upload logo, set timezone, select primary currency & language'}
                  {step === 2 && 'CSV upload or manual entry: supplier name, country, tier, category, spend'}
                  {step === 3 && 'Select monitored risk categories: financial, geopolitical, labor, compliance, ESG'}
                  {step === 4 && 'Set score thresholds per category (0-100 scale) that trigger alerts'}
                </p>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="glass-card p-8 mb-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>

            {/* Step 1: Company Profile */}
            {step === 1 && (
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-3">Company Logo</label>
                  <div className="relative">
                    {logoPreview ? (
                      <div className="relative w-32 h-32 rounded-lg overflow-hidden" style={{ background: 'rgba(255,69,0,0.1)' }}>
                        <img src={logoPreview} alt="Logo preview" className="w-full h-full object-contain" />
                        <button
                          onClick={() => { setLogoFile(null); setLogoPreview('') }}
                          className="absolute top-1 right-1 p-1 rounded-lg bg-red-500 hover:bg-red-600 transition-colors"
                        >
                          <X size={14} className="text-white" />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center w-full p-8 rounded-lg border-2 border-dashed cursor-pointer transition-colors"
                        style={{ borderColor: 'rgba(255,69,0,0.3)', background: 'rgba(255,69,0,0.05)' }}
                        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(255,69,0,0.6)'}
                        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,69,0,0.3)'}>
                        <Upload size={24} className="text-orange-500 mb-2" />
                        <span className="text-sm text-gray-400">Drop image or click to upload</span>
                        <span className="text-xs text-gray-600 mt-1">PNG, JPG (Max 5MB)</span>
                        <input type="file" accept="image/*" onChange={handleLogoUpload} className="hidden" />
                      </label>
                    )}
                  </div>
                  {errors.logo && (
                    <p className="text-red-400 text-xs mt-2 flex items-center gap-1">
                      <AlertCircle size={12} /> {errors.logo}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Timezone</label>
                    <select
                      value={formData.timezone}
                      onChange={(e) => setFormData({ ...formData, timezone: e.target.value })}
                      className="input-dark w-full"
                    >
                      {timezones.map(tz => (
                        <option key={tz} value={tz}>{tz}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2">Primary Currency</label>
                    <select
                      value={formData.currency}
                      onChange={(e) => setFormData({ ...formData, currency: e.target.value })}
                      className="input-dark w-full"
                    >
                      {currencies.map(curr => (
                        <option key={curr} value={curr}>{curr}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Language</label>
                  <select
                    value={formData.language}
                    onChange={(e) => setFormData({ ...formData, language: e.target.value })}
                    className="input-dark w-full"
                  >
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                    <option>Chinese</option>
                    <option>Japanese</option>
                  </select>
                </div>
              </div>
            )}

            {/* Step 2: Supplier Import */}
            {step === 2 && (
              <div className="space-y-6">
                {/* CSV Upload */}
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-3">CSV Upload</label>
                  <label className="flex flex-col items-center justify-center p-6 rounded-lg border-2 border-dashed cursor-pointer transition-colors"
                    style={{ borderColor: 'rgba(255,69,0,0.3)', background: 'rgba(255,69,0,0.05)' }}
                    onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(255,69,0,0.6)'}
                    onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(255,69,0,0.3)'}>
                    <Upload size={24} className="text-orange-500 mb-2" />
                    <span className="text-sm text-gray-400">{csvFile ? csvFile.name : 'Drop CSV or click to upload'}</span>
                    <input type="file" accept=".csv" onChange={handleCsvUpload} className="hidden" />
                  </label>
                </div>

                {/* Manual Entry */}
                <div className="pt-6 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                  <h3 className="text-sm font-medium text-gray-400 mb-4">Or add suppliers manually</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-4">
                    <input
                      type="text"
                      placeholder="Supplier name"
                      value={newSupplier.name}
                      onChange={(e) => setNewSupplier({ ...newSupplier, name: e.target.value })}
                      className="input-dark"
                    />
                    <select
                      value={newSupplier.country}
                      onChange={(e) => setNewSupplier({ ...newSupplier, country: e.target.value })}
                      className="input-dark"
                    >
                      <option value="">Select country</option>
                      {countries.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <select
                      value={newSupplier.tier}
                      onChange={(e) => setNewSupplier({ ...newSupplier, tier: e.target.value as any })}
                      className="input-dark"
                    >
                      <option value="Tier 1">Tier 1</option>
                      <option value="Tier 2">Tier 2</option>
                      <option value="Tier 3">Tier 3</option>
                    </select>
                    <select
                      value={newSupplier.category}
                      onChange={(e) => setNewSupplier({ ...newSupplier, category: e.target.value })}
                      className="input-dark"
                    >
                      <option value="">Select category</option>
                      {categories.map(c => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                    <input
                      type="number"
                      placeholder="Annual spend ($)"
                      value={newSupplier.spend}
                      onChange={(e) => setNewSupplier({ ...newSupplier, spend: e.target.value })}
                      className="input-dark"
                    />
                    <button
                      type="button"
                      onClick={addSupplier}
                      className="flex items-center justify-center gap-2 rounded-lg text-sm font-medium text-white transition-all hover:scale-105"
                      style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)' }}
                    >
                      <Plus size={14} /> Add
                    </button>
                  </div>
                </div>

                {/* Suppliers List */}
                {suppliers.length > 0 && (
                  <div className="pt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
                    <h3 className="text-sm font-medium text-gray-400 mb-3">Added suppliers ({suppliers.length})</h3>
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {suppliers.map((supplier) => (
                        <div key={supplier.id} className="flex items-center justify-between p-3 rounded-lg" style={{ background: 'rgba(255,69,0,0.05)', border: '1px solid rgba(255,69,0,0.1)' }}>
                          <div className="flex-1">
                            <p className="text-sm font-medium text-white">{supplier.name}</p>
                            <p className="text-xs text-gray-500">{supplier.country} • {supplier.tier} • ${supplier.spend}</p>
                          </div>
                          <button
                            onClick={() => removeSupplier(supplier.id)}
                            className="p-1 hover:bg-red-500 hover:bg-opacity-20 rounded transition-colors"
                          >
                            <X size={14} className="text-gray-500 hover:text-red-400" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {errors.suppliers && (
                  <p className="text-red-400 text-xs flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.suppliers}
                  </p>
                )}
              </div>
            )}

            {/* Step 3: Risk Preferences */}
            {step === 3 && (
              <div className="space-y-4">
                <h3 className="text-sm font-medium text-gray-400 mb-4">Select risk categories to monitor</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {riskCategories.map((risk) => (
                    <button
                      key={risk.name}
                      onClick={() => toggleRiskCategory(risk.name)}
                      className="p-4 rounded-lg text-left transition-all transform hover:scale-105"
                      style={{
                        background: risk.selected ? 'linear-gradient(135deg, rgba(255,69,0,0.2), rgba(255,140,0,0.1))' : 'rgba(255,255,255,0.03)',
                        border: risk.selected ? '2px solid rgba(255,69,0,0.5)' : '1px solid rgba(255,255,255,0.1)'
                      }}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-white">{risk.name}</span>
                        <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${
                          risk.selected ? 'border-orange-500' : 'border-gray-600'
                        }`}
                          style={risk.selected ? { background: 'linear-gradient(135deg, #FF4500, #FF8C00)' } : {}}>
                          {risk.selected && (
                            <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                              <path d="M1 5L4.5 8.5L11 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                          )}
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-2">{risk.name} risks in supply chain</p>
                    </button>
                  ))}
                </div>
                {errors.risks && (
                  <p className="text-red-400 text-xs flex items-center gap-1 mt-3">
                    <AlertCircle size={12} /> {errors.risks}
                  </p>
                )}
              </div>
            )}

            {/* Step 4: Alert Thresholds */}
            {step === 4 && (
              <div className="space-y-6">
                <h3 className="text-sm font-medium text-gray-400 mb-4">Set alert threshold scores (0-100)</h3>
                {riskCategories.filter(r => r.selected).map((risk) => (
                  <div key={risk.name}>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-medium text-gray-400">{risk.name} Risk Threshold</label>
                      <span className="text-sm font-bold text-orange-500">{thresholds[risk.name as keyof typeof thresholds]}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={thresholds[risk.name as keyof typeof thresholds]}
                      onChange={(e) => setThresholds({
                        ...thresholds,
                        [risk.name]: parseInt(e.target.value)
                      })}
                      className="w-full h-2 rounded-lg appearance-none"
                      style={{
                        background: 'linear-gradient(to right, #FF4500, #FF8C00)',
                        WebkitAppearance: 'none'
                      } as any}
                    />
                    <div className="flex justify-between text-xs text-gray-600 mt-1">
                      <span>Low Risk</span>
                      <span>High Risk</span>
                    </div>
                  </div>
                ))}
                <p className="text-xs text-gray-500 p-3 rounded-lg" style={{ background: 'rgba(255,69,0,0.05)' }}>
                  💡 When a supplier's risk score exceeds your threshold, an alert will be triggered automatically.
                </p>
              </div>
            )}
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrev}
              disabled={step === 1}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-400 transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:text-white"
              style={{ background: 'rgba(255,255,255,0.05)' }}
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <div className="flex items-center gap-2">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className="w-2 h-2 rounded-full transition-all"
                  style={{
                    background: s === step ? '#FF4500' : (s < step ? '#FF8C00' : 'rgba(255,255,255,0.1)')
                  }}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-white transition-all hover:scale-105 transform active:scale-95"
              style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)' }}
            >
              {loading ? (
                <>
                  <Loader2 size={14} className="animate-spin" />
                  {step === 4 ? 'Completing...' : 'Loading...'}
                </>
              ) : (
                <>
                  {step === 4 ? 'Complete Setup' : 'Next'}
                  {step < 4 && <ChevronRight size={14} />}
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
