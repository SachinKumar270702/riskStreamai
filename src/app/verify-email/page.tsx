'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Loader2, AlertCircle, ArrowLeft } from 'lucide-react'

export default function VerifyEmailPage() {
  const router = useRouter()
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [resendTimer, setResendTimer] = useState(0)
  const [email, setEmail] = useState('')

  useEffect(() => {
    // Get email from session
    const signupData = sessionStorage.getItem('signupData')
    if (signupData) {
      const data = JSON.parse(signupData)
      setEmail(data.email)
    }
  }, [])

  useEffect(() => {
    let timer: NodeJS.Timeout
    if (resendTimer > 0) {
      timer = setTimeout(() => setResendTimer(resendTimer - 1), 1000)
    }
    return () => clearTimeout(timer)
  }, [resendTimer])

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return
    
    const newOtp = [...otp]
    newOtp[index] = value.slice(-1)
    setOtp(newOtp)

    // Auto focus next input
    if (value && index < 5) {
      const nextInput = document.querySelector(`#otp-${index + 1}`) as HTMLInputElement
      nextInput?.focus()
    }

    setError('')
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.querySelector(`#otp-${index - 1}`) as HTMLInputElement
      prevInput?.focus()
    }
  }

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault()
    const otpCode = otp.join('')

    if (otpCode.length !== 6) {
      setError('Please enter all 6 digits')
      return
    }

    setLoading(true)
    // Simulate API call
    await new Promise(res => setTimeout(res, 1500))

    if (otpCode === '123456') {
      // Success - go to workspace setup
      router.push('/workspace-setup')
    } else {
      setError('Invalid OTP. Try 123456 for demo')
      setLoading(false)
    }
  }

  const handleResend = async () => {
    setResendTimer(60)
    setOtp(['', '', '', '', '', ''])
    setError('')
    // Simulate API call
    await new Promise(res => setTimeout(res, 800))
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

        {/* Back button */}
        <button onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6 animate-slide-up">
          <ArrowLeft size={16} />
          <span className="text-sm">Back</span>
        </button>

        {/* Logo */}
        <div className="text-center mb-10 animate-slide-up">
          <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6" 
            style={{ background: 'linear-gradient(135deg, #FF4500, #FF8C00)' }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L4 5.5V11.5C4 15.8 7.4 19.8 12 21C16.6 19.8 20 15.8 20 11.5V5.5L12 2Z"
                fill="white" fillOpacity="0.15" stroke="white" strokeWidth="1.5" strokeLinejoin="round"/>
              <polyline points="5,12 8,12 9.5,8.5 11.5,15.5 13.5,10 15,12 19,12"
                stroke="white" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-white mb-2">Verify your email</h1>
          <p className="text-gray-500 text-sm">
            We sent a code to <span className="text-orange-500">{email || 'your email'}</span>
          </p>
        </div>

        {/* Card */}
        <div className="glass-card p-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>

          {/* Error */}
          {error && (
            <div className="mb-6 flex items-start gap-3 p-4 rounded-lg animate-fade-in"
              style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.3)' }}>
              <AlertCircle size={16} className="text-red-400 mt-0.5 shrink-0" />
              <p className="text-red-400 text-sm">{error}</p>
            </div>
          )}

          <form onSubmit={handleVerify} className="space-y-6">
            {/* OTP inputs */}
            <div>
              <label className="block text-sm font-medium text-gray-400 mb-4">Enter verification code</label>
              <div className="flex gap-2 justify-between">
                {otp.map((digit, index) => (
                  <input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    maxLength={1}
                    placeholder="0"
                    className="w-12 h-14 text-center text-2xl font-bold input-dark focus:border-orange-500"
                    disabled={loading}
                    autoFocus={index === 0}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-500 mt-2">For demo, use: 123456</p>
            </div>

            {/* Submit */}
            <button type="submit" className="btn-orange w-full flex items-center justify-center gap-2" disabled={loading || otp.join('').length !== 6}>
              {loading ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  <span>Verifying...</span>
                </>
              ) : (
                'Verify & Continue'
              )}
            </button>
          </form>

          {/* Resend */}
          <div className="mt-6 text-center">
            <p className="text-xs text-gray-500 mb-3">Didn't receive a code?</p>
            <button
              onClick={handleResend}
              disabled={resendTimer > 0 || loading}
              className="text-orange-500 hover:text-orange-400 text-sm font-medium transition-colors disabled:text-gray-600 disabled:cursor-not-allowed"
            >
              {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend code'}
            </button>
          </div>

          {/* Help */}
          <div className="mt-6 pt-6 border-t" style={{ borderColor: 'rgba(255,255,255,0.06)' }}>
            <p className="text-xs text-gray-600 text-center">
              Problems verifying? <span className="text-orange-500 hover:text-orange-400 cursor-pointer">Contact support</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
