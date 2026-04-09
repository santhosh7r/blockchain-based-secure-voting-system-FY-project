'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/lib/auth-context'
import { Landmark, ArrowLeft, ShieldCheck } from 'lucide-react'

export default function RegisterPage() {
  const router = useRouter()
  const { register } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    fullName: '',
    dob: '',
    aadhaar: '',
    mobile: '',
    password: '',
    confirmPassword: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Confirmation passcode does not match.')
      return
    }

    if (formData.password.length < 8 || !/[A-Za-z]/.test(formData.password) || !/[0-9]/.test(formData.password)) {
      setError('Passcode must contain at least 8 characters, including letters and numbers.')
      return
    }

    setIsLoading(true)

    try {
      await register({
        fullName: formData.fullName,
        aadhaar: formData.aadhaar,
        dob: formData.dob,
        mobile: formData.mobile,
        password: formData.password
      })
      router.push('/dashboard')
    } catch (err: any) {
      setError(err.message || 'System issuance failed. Verification denied.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-white font-sans text-black flex flex-col selection:bg-black selection:text-white">
      {/* Minimal Top Bar */}
      <div className="bg-black text-white py-2 px-4 text-[10px] font-bold tracking-[0.2em] flex justify-center uppercase items-center gap-2">
        STATE ELECTIONS 2026
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 py-12">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-sm"
        >
          <button 
            onClick={() => router.push('/')}
            className="flex items-center text-xs font-bold text-gray-400 hover:text-black transition-colors mb-12 uppercase tracking-widest"
          >
            <ArrowLeft className="w-3 h-3 mr-2" />
            Back
          </button>
          
          <div className="mb-10">
            <h1 className="text-4xl font-black tracking-tighter mb-2">Register.</h1>
            <p className="text-gray-500 text-sm font-medium">Issue your official digital identity proxy.</p>
          </div>

          {error && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-black text-white p-4 mb-8 text-xs font-bold tracking-wide"
            >
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <Label htmlFor="fullName" className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 block">Full Legal Name</Label>
              <Input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="AS PER OFFICIAL DOCUMENTS"
                value={formData.fullName}
                onChange={handleChange}
                disabled={isLoading}
                className="border-0 border-b-2 border-gray-200 rounded-none px-0 h-10 text-base font-medium focus-visible:border-black focus-visible:ring-0 placeholder:text-gray-300 transition-colors"
                required
              />
            </div>

            <div className="space-y-3">
              <Label htmlFor="dob" className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 block">Date of Birth</Label>
              <Input
                id="dob"
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
                disabled={isLoading}
                className="border-0 border-b-2 border-gray-200 rounded-none px-0 h-10 text-base font-medium focus-visible:border-black focus-visible:ring-0 placeholder:text-gray-300 transition-colors uppercase"
                required
              />
            </div>

            <div className="space-y-3 relative">
              <Label htmlFor="aadhaar" className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 block">Identifier (Aadhaar)</Label>
              <Input
                id="aadhaar"
                name="aadhaar"
                type="text"
                maxLength={12}
                placeholder="12-DIGIT NUMBER"
                value={formData.aadhaar}
                onChange={handleChange}
                disabled={isLoading}
                className="border-0 border-b-2 border-gray-200 rounded-none px-0 h-10 text-base font-medium focus-visible:border-black focus-visible:ring-0 placeholder:text-gray-300 transition-colors"
                required
              />
            </div>

            <div className="space-y-3 relative">
              <Label htmlFor="mobile" className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 block">Mobile Number</Label>
              <Input
                id="mobile"
                name="mobile"
                type="tel"
                maxLength={10}
                placeholder="10-DIGIT NUMBER"
                value={formData.mobile}
                onChange={handleChange}
                disabled={isLoading}
                className="border-0 border-b-2 border-gray-200 rounded-none px-0 h-10 text-base font-medium focus-visible:border-black focus-visible:ring-0 placeholder:text-gray-300 transition-colors"
                required
              />
            </div>

            <div className="space-y-3">
              <Label htmlFor="password" className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 block">Passcode</Label>
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                disabled={isLoading}
                className="border-0 border-b-2 border-gray-200 rounded-none px-0 h-10 text-xl font-medium focus-visible:border-black focus-visible:ring-0 placeholder:text-gray-300 transition-colors tracking-widest"
                required
              />
            </div>

            <div className="space-y-3">
              <Label htmlFor="confirmPassword" className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500 block">Confirm Passcode</Label>
              <Input
                id="confirmPassword"
                name="confirmPassword"
                type="password"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
                disabled={isLoading}
                className="border-0 border-b-2 border-gray-200 rounded-none px-0 h-10 text-xl font-medium focus-visible:border-black focus-visible:ring-0 placeholder:text-gray-300 transition-colors tracking-widest"
                required
              />
            </div>

            <Button
              type="submit"
              disabled={isLoading || !/^\d{12}$/.test(formData.aadhaar) || !/^\d{10}$/.test(formData.mobile)}
              className="w-full bg-black hover:bg-black/80 text-white font-bold h-14 tracking-widest uppercase text-xs rounded-none transition-opacity mt-8"
            >
              {isLoading ? 'Processing...' : 'Submit Verification'}
            </Button>
          </form>
          
          <div className="mt-12 text-center">
            <Link href="/login" className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 hover:text-black transition-colors border-b border-transparent hover:border-black pb-1">
              Sign In Natively Here
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
