'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Eye, EyeOff, AlertCircle, Loader2 } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [emailError, setEmailError] = useState('')
  const [passwordError, setPasswordError] = useState('')

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setEmailError('')
    setPasswordError('')
    
    // Validate inputs
    let isValid = true
    if (!email) {
      setEmailError('Email is required')
      isValid = false
    } else if (!validateEmail(email)) {
      setEmailError('Please enter a valid email address')
      isValid = false
    }
    
    if (!password) {
      setPasswordError('Password is required')
      isValid = false
    } else if (password.length < 6) {
      setPasswordError('Password must be at least 6 characters')
      isValid = false
    }

    if (!isValid) {
      setLoading(false)
      return
    }

    setLoading(true)

    // Simulate auth delay
    await new Promise((res) => setTimeout(res, 1200))

    if (email === 'admin@riskstream.ai' && password === 'admin123') {
      if (rememberMe) {
        localStorage.setItem('rememberMe', 'true')
        localStorage.setItem('email', email)
      }
      router.push('/dashboard')
    } else {
      setError('Invalid email or password. Try admin@riskstream.ai / admin123')
      setLoading(false)
    }
  }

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

      <div className="relative z-10 w-full max-w-md px-4">

        {/* Logo */}
        <div className="text-center mb-10 animate-slide-up">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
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
          <h1 className="text-2xl font-bold text-white mb-1">Welcome back</h1>
          <p className="text-gray-500 text-sm">Sign in to your RiskStream AI dashboard</p>
        </div>

        {/* Card */}
        <div className="glass-card p-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>

          {/* Error */}
          {error && (
            <div className="mb-5 flex items-start gap-2 p-3 rounded-lg animate-fade-in"
              style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)' }}>
              <AlertCircle size={16} className="text-red-400 mt-0.5 shrink-0" />
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Email address</label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setEmailError('')
                }}
                placeholder="admin@riskstream.ai"
                className={`input-dark ${emailError ? 'border-red-500 focus:border-red-500' : ''}`}
                required
                autoComplete="email"
                disabled={loading}
              />
              {emailError && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {emailError}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-2">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value)
                    setPasswordError('')
                  }}
                  placeholder="Enter your password"
                  className={`input-dark pr-10 ${passwordError ? 'border-red-500 focus:border-red-500' : ''}`}
                  required
                  autoComplete="current-password"
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors"
                  disabled={loading}
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {passwordError && (
                <p className="text-red-400 text-xs mt-1 flex items-center gap-1">
                  <AlertCircle size={12} /> {passwordError}
                </p>
              )}
            </div>

            {/* Remember me + Forgot */}
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <div
                  onClick={() => setRememberMe(!rememberMe)}
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-all cursor-pointer ${rememberMe ? 'border-orange-500' : 'border-gray-600'}`}
                  style={rememberMe ? { background: 'linear-gradient(135deg, #FF4500, #FF8C00)', borderColor: '#FF4500' } : {}}
                >
                  {rememberMe && (
                    <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                      <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <span className="text-sm text-gray-400">Remember me</span>
              </label>
              <button type="button" className="text-sm font-medium transition-colors"
                style={{ color: '#FF6B35' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#FF8C00')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#FF6B35')}
                disabled={loading}>
                Forgot password?
              </button>
            </div>

            {/* Submit */}
            <button type="submit" className="btn-orange mt-2 flex items-center justify-center gap-2" disabled={loading || !email || !password}
              style={loading || !email || !password ? { opacity: 0.6, cursor: 'not-allowed' } : {}}>
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Signing in...</span>
                </>
              ) : (
                'Sign In'
              )}
            </button>
          </form>

          {/* Sign up link */}
          <div className="my-6 p-4 rounded-lg text-center text-sm" style={{ background: 'rgba(255,69,0,0.05)', border: '1px solid rgba(255,69,0,0.1)' }}>
            <span className="text-gray-400">Don't have an account? </span>
            <button onClick={() => router.push('/signup')} className="text-orange-500 hover:text-orange-400 font-medium transition-colors">
              Sign up for free
            </button>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 my-6">
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
            <span className="text-xs text-gray-600">or continue with</span>
            <div className="flex-1 h-px" style={{ background: 'rgba(255,255,255,0.07)' }} />
          </div>

          {/* SSO buttons */}
          <div className="grid grid-cols-2 gap-3">
            {['Google', 'Microsoft'].map((provider) => (
              <button key={provider} type="button"
                className="flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium text-gray-300 transition-all"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.08)'
                  e.currentTarget.style.borderColor = 'rgba(255,69,0,0.3)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(255,255,255,0.04)'
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'
                }}>
                {provider === 'Google' ? (
                  <svg width="16" height="16" viewBox="0 0 24 24">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 23 23" fill="none">
                    <rect x="1" y="1" width="10" height="10" fill="#f25022" />
                    <rect x="12" y="1" width="10" height="10" fill="#7fba00" />
                    <rect x="1" y="12" width="10" height="10" fill="#00a4ef" />
                    <rect x="12" y="12" width="10" height="10" fill="#ffb900" />
                  </svg>
                )}
                {provider}
              </button>
            ))}
          </div>
        </div>

        {/* Footer note */}
        <p className="text-center text-xs text-gray-600 mt-6">
          Don&apos;t have an account?{' '}
          <button className="font-medium transition-colors" style={{ color: '#FF6B35' }}
            onMouseEnter={(e) => (e.currentTarget.style.color = '#FF8C00')}
            onMouseLeave={(e) => (e.currentTarget.style.color = '#FF6B35')}>
            Contact your administrator
          </button>
        </p>

        <p className="text-center text-xs text-gray-700 mt-3">
          © 2025 RiskStream AI · v2.3.5
        </p>
      </div>
    </div>

  )
}
