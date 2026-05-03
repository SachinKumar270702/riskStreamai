'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, AlertCircle, Loader2, Building2 } from 'lucide-react'

export default function SignUpPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    companyName: '',
    industry: '',
    suppliersCount: '',
    email: '',
    password: '',
    confirmPassword: '',
  })
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [ssoLoading, setSsoLoading] = useState<string | null>(null)

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.companyName.trim()) newErrors.companyName = 'Company name is required'
    if (!formData.industry) newErrors.industry = 'Please select an industry'
    if (!formData.suppliersCount) newErrors.suppliersCount = 'Number of suppliers is required'
    if (parseInt(formData.suppliersCount) < 1) newErrors.suppliersCount = 'Must have at least 1 supplier'

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email) newErrors.email = 'Work email is required'
    else if (!emailRegex.test(formData.email)) newErrors.email = 'Please enter a valid email address'

    if (!formData.password) newErrors.password = 'Password is required'
    else if (formData.password.length < 8) newErrors.password = 'Password must be at least 8 characters'
    else if (!/[A-Z]/.test(formData.password)) newErrors.password = 'Password must contain an uppercase letter'
    else if (!/[0-9]/.test(formData.password)) newErrors.password = 'Password must contain a number'

    if (!formData.confirmPassword) newErrors.confirmPassword = 'Please confirm your password'
    else if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = 'Passwords do not match'

    return newErrors
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors(prev => {
        const newErrs = { ...prev }
        delete newErrs[name]
        return newErrs
      })
    }
  }

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setLoading(true)
    // Simulate API call
    await new Promise(res => setTimeout(res, 1200))
    
    // Store signup data and go to verification
    sessionStorage.setItem('signupData', JSON.stringify(formData))
    router.push('/verify-email')
  }

  const handleSSO = (provider: string) => {
    setSsoLoading(provider)
    // Simulate SSO flow
    setTimeout(() => {
      router.push('/workspace-setup')
    }, 1500)
  }

  const industries = [
    'Manufacturing',
    'Retail & E-commerce',
    'Automotive',
    'Pharmaceuticals',
    'Food & Beverage',
    'Electronics',
    'Logistics & Distribution',
    'Other'
  ]

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: 'radial-gradient(ellipse at 20% 50%, rgba(255,69,0,0.08) 0%, #0a0a0a 60%), #0a0a0a' }}>

      {/* Background orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-10 spin-slow"
        style={{ background: 'radial-gradient(circle, #FF4500 0%, transparent 70%)', filter: 'blur(60px)' }} />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 rounded-full opacity-8"
        style={{ background: 'radial-gradient(circle, #FF8C00 0%, transparent 70%)', filter: 'blur(40px)' }} />

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }} />

      <div className="relative z-10 w-full max-w-2xl px-4">

        {/* Logo */}
        <div className="text-center mb-10 animate-slide-up">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L4 5.5V11.5C4 15.8 7.4 19.8 12 21C16.6 19.8 20 15.8 20 11.5V5.5L12 2Z"
                  fill="white" fillOpacity="0.15" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
                <polyline points="5,12 8,12 9.5,8.5 11.5,15.5 13.5,10 15,12 19,12"
                  stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
              </svg>
            </div>
            <div className="text-left">
              <div className="font-bold text-xl tracking-wide text-white">RiskStream</div>
              <div className="text-xs text-gray-500 tracking-widest font-medium">AI PLATFORM</div>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Create your account</h1>
          <p className="text-gray-500 text-sm">Join thousands of supply chain leaders managing risk with AI</p>
        </div>

        {/* Card */}
        <div className="glass-card p-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>

          <form onSubmit={handleSignUp} className="space-y-4">
            {/* Company Info Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Company name *</label>
                <input
                  type="text"
                  name="companyName"
                  value={formData.companyName}
                  onChange={handleChange}
                  placeholder="Acme Corporation"
                  className={`input-dark ${errors.companyName ? 'border-red-500' : ''}`}
                  disabled={loading}
                />
                {errors.companyName && (
                  <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.companyName}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Industry *</label>
                <select
                  name="industry"
                  value={formData.industry}
                  onChange={handleChange}
                  className={`input-dark ${errors.industry ? 'border-red-500' : ''}`}
                  disabled={loading}
                >
                  <option value="">Select an industry</option>
                  {industries.map(ind => (
                    <option key={ind} value={ind}>{ind}</option>
                  ))}
                </select>
                {errors.industry && (
                  <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.industry}
                  </p>
                )}
              </div>
            </div>

            {/* Suppliers Count */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Number of suppliers *</label>
              <div className="relative">
                <input
                  type="number"
                  name="suppliersCount"
                  value={formData.suppliersCount}
                  onChange={handleChange}
                  placeholder="e.g., 50"
                  min="1"
                  className={`input-dark pl-10 ${errors.suppliersCount ? 'border-red-500' : ''}`}
                  disabled={loading}
                />
                <Building2 size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
              </div>
              {errors.suppliersCount && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.suppliersCount}
                </p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Work email *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@company.com"
                className={`input-dark ${errors.email ? 'border-red-500' : ''}`}
                disabled={loading}
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Password *</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Min 8 chars, uppercase, number"
                    className={`input-dark pr-10 ${errors.password ? 'border-red-500' : ''}`}
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.password}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Confirm password *</label>
                <div className="relative">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm password"
                    className={`input-dark pr-10 ${errors.confirmPassword ? 'border-red-500' : ''}`}
                    disabled={loading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    disabled={loading}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                  >
                    {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                    <AlertCircle size={12} /> {errors.confirmPassword}
                  </p>
                )}
              </div>
            </div>

            {/* Terms */}
            <div className="text-xs text-gray-500 leading-relaxed">
              By signing up, you agree to our <span className="text-orange-500 hover:text-orange-400 cursor-pointer">Terms of Service</span> and <span className="text-orange-500 hover:text-orange-400 cursor-pointer">Privacy Policy</span>
            </div>

            {/* Submit */}
            <button type="submit" className="btn-orange w-full flex items-center justify-center gap-2 mt-6" disabled={loading}>
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Creating account...</span>
                </>
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
            <span className="text-xs text-gray-600">or continue with</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
          </div>

          {/* SSO buttons */}
          <div className="grid grid-cols-3 gap-3">
            {['Google', 'Microsoft', 'Okta'].map((provider) => (
              <button key={provider} type="button"
                onClick={() => handleSSO(provider)}
                disabled={ssoLoading === provider}
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium text-gray-300 transition-all hover:scale-105 transform active:scale-95"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                {ssoLoading === provider ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  <>
                    {provider === 'Google' && (
                      <svg width="14" height="14" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                      </svg>
                    )}
                    {provider === 'Microsoft' && (
                      <svg width="14" height="14" viewBox="0 0 23 23" fill="none">
                        <rect x="1" y="1" width="9" height="9" fill="#f25022" />
                        <rect x="13" y="1" width="9" height="9" fill="#7fba00" />
                        <rect x="1" y="13" width="9" height="9" fill="#00a4ef" />
                        <rect x="13" y="13" width="9" height="9" fill="#ffb900" />
                      </svg>
                    )}
                    {provider === 'Okta' && (
                      <div className="w-3.5 h-3.5 rounded-full" style={{ background: 'linear-gradient(135deg, #007dc3, #00d4ff)' }} />
                    )}
                    {provider}
                  </>
                )}
              </button>
            ))}
          </div>

          {/* Already have account */}
          <p className="text-center text-sm text-gray-400 mt-6">
            Already have an account?{' '}
            <button onClick={() => router.push('/login')} className="text-orange-500 hover:text-orange-400 font-medium transition-colors">
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}
