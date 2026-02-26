'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Lock, Mail, AlertCircle } from 'lucide-react'

export default function AdminLoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    // Demo login - in production, this would validate against the database
    if (email === 'admin@rubysgift.com' && password === 'admin123') {
      localStorage.setItem('admin_auth', 'true')
      router.push('/admin')
    } else {
      setError('Invalid email or password')
    }
    
    setIsLoading(false)
  }

  return (
    <div className="min-h-screen bg-espresso flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link href="/" className="inline-block">
            <span className="font-display text-3xl text-cream">Ruby's Gift</span>
            <span className="block text-xs font-body font-light tracking-wider text-cream/60 uppercase mt-1">
              Admin Panel
            </span>
          </Link>
        </div>

        <div className="bg-cream p-8 rounded-lg shadow-xl">
          <h1 className="heading-lg text-center mb-6">Sign In</h1>

          {error && (
            <div className="flex items-center gap-2 p-4 bg-red-50 border border-red-200 text-red-700 rounded-lg mb-6">
              <AlertCircle className="w-5 h-5" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="form-group">
              <label className="form-label" htmlFor="email">Email Address</label>
              <div className="relative">
                <input
                  type="email"
                  id="email"
                  className="input pl-12"
                  placeholder="admin@rubysgift.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">Password</label>
              <div className="relative">
                <input
                  type="password"
                  id="password"
                  className="input pl-12"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted" />
              </div>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-sm text-muted text-center mt-6">
            Demo credentials: admin@rubysgift.com / admin123
          </p>
        </div>

        <div className="text-center mt-6">
          <Link href="/" className="text-cream/60 hover:text-amber text-sm transition-colors">
            ← Back to Store
          </Link>
        </div>
      </div>
    </div>
  )
}