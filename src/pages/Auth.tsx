import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Eye, EyeOff, Loader2 } from 'lucide-react'
import { supabase } from '../lib/supabase'

type Tab = 'login' | 'signup'

export default function Auth() {
  const navigate = useNavigate()
  const [tab, setTab] = useState<Tab>('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [message, setMessage] = useState<string | null>(null)

  const handleSubmit = async () => {
    setError(null)
    setMessage(null)
    setLoading(true)

    try {
      if (tab === 'login') {
        const { error } = await supabase.auth.signInWithPassword({ email, password })
        if (error) throw error
        navigate('/')
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: fullName } },
        })
        if (error) throw error
        setMessage('Check your email to confirm your account, then log in.')
        setTab('login')
      }
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col min-h-dvh bg-turf-800">
      {/* Header */}
      <div className="flex flex-col items-center justify-center pt-16 pb-8 px-6">
        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mb-4">
          <span className="text-3xl">⛳</span>
        </div>
        <h1 className="font-display text-white text-2xl font-bold text-center">
          Great Trail Golf Club
        </h1>
        <p className="text-turf-300 text-sm mt-1">Minerva, Ohio</p>
      </div>

      {/* Card */}
      <div className="flex-1 bg-cream-100 rounded-t-3xl px-5 pt-6 pb-8">
        {/* Tab switcher */}
        <div className="flex bg-cream-200 rounded-2xl p-1 mb-6">
          {(['login', 'signup'] as Tab[]).map((t) => (
            <button
              key={t}
              onClick={() => { setTab(t); setError(null); setMessage(null) }}
              className={`flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200
                          ${tab === t
                            ? 'bg-white text-turf-800 shadow-card'
                            : 'text-turf-500'
                          }`}
            >
              {t === 'login' ? 'Log In' : 'Sign Up'}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {tab === 'signup' && (
            <div>
              <label className="text-xs font-semibold text-turf-600 uppercase tracking-wide block mb-1">
                Full Name
              </label>
              <input
                className="gt-input"
                type="text"
                placeholder="Jane Smith"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                autoComplete="name"
              />
            </div>
          )}

          <div>
            <label className="text-xs font-semibold text-turf-600 uppercase tracking-wide block mb-1">
              Email
            </label>
            <input
              className="gt-input"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
              inputMode="email"
            />
          </div>

          <div>
            <label className="text-xs font-semibold text-turf-600 uppercase tracking-wide block mb-1">
              Password
            </label>
            <div className="relative">
              <input
                className="gt-input pr-12"
                type={showPass ? 'text' : 'password'}
                placeholder={tab === 'signup' ? 'At least 6 characters' : '••••••••'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={tab === 'login' ? 'current-password' : 'new-password'}
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-turf-400 active:text-turf-700"
              >
                {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
        </div>

        {error && (
          <p className="mt-4 text-sm text-red-600 bg-red-50 rounded-xl p-3">{error}</p>
        )}
        {message && (
          <p className="mt-4 text-sm text-turf-700 bg-turf-50 rounded-xl p-3">{message}</p>
        )}

        <button
          onClick={handleSubmit}
          disabled={loading || !email || !password || (tab === 'signup' && !fullName)}
          className="btn-primary w-full mt-6"
        >
          {loading
            ? <Loader2 size={18} className="animate-spin" />
            : tab === 'login' ? 'Log In' : 'Create Account'
          }
        </button>

        {tab === 'login' && (
          <button
            onClick={async () => {
              if (!email) { setError('Enter your email first.'); return }
              setLoading(true)
              const { error } = await supabase.auth.resetPasswordForEmail(email)
              setLoading(false)
              if (error) setError(error.message)
              else setMessage('Password reset email sent.')
            }}
            className="w-full mt-3 text-turf-500 text-sm text-center py-2"
          >
            Forgot password?
          </button>
        )}

        <p className="text-center text-turf-400 text-xs mt-6">
          By continuing you agree to our{' '}
          <a href="https://greattrailgc.com/terms/" className="underline text-turf-600">
            Terms of Use
          </a>
        </p>
      </div>
    </div>
  )
}
