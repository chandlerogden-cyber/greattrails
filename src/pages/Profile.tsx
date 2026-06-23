import { useEffect, useState } from 'react'
import { LogOut, Edit2, Save, Loader2, User, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { TopBar } from '../components/layout/TopBar'
import { PageWrapper } from '../components/layout/PageWrapper'
import { supabase, Profile } from '../lib/supabase'
import { useAuth } from '../context/AuthContext'

export default function ProfilePage() {
  const { user, signOut } = useAuth()
  const [profile, setProfile] = useState<Profile | null>(null)
  const [editing, setEditing] = useState(false)
  const [saving, setSaving] = useState(false)
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [handicap, setHandicap] = useState('')

  useEffect(() => {
    if (!user) return
    supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (data) {
          setProfile(data)
          setFullName(data.full_name ?? '')
          setPhone(data.phone ?? '')
          setHandicap(data.handicap?.toString() ?? '')
        } else {
          // Seed from auth metadata
          const name = user.user_metadata?.full_name ?? ''
          setFullName(name)
        }
      })
  }, [user])

  async function saveProfile() {
    if (!user) return
    setSaving(true)
    const payload = {
      id: user.id,
      full_name: fullName || null,
      phone: phone || null,
      handicap: handicap ? parseFloat(handicap) : null,
    }
    const { data } = await supabase
      .from('profiles')
      .upsert(payload)
      .select()
      .single()
    if (data) setProfile(data)
    setSaving(false)
    setEditing(false)
  }

  // Not logged in
  if (!user) {
    return (
      <>
        <TopBar title="Profile" />
        <PageWrapper className="flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 rounded-full bg-turf-100 flex items-center justify-center mb-4">
            <User size={36} className="text-turf-400" />
          </div>
          <h2 className="font-display font-bold text-turf-800 text-xl mb-1">Welcome</h2>
          <p className="text-turf-500 text-sm mb-6">
            Log in to track tee times, scores, and your golf profile.
          </p>
          <Link to="/auth" className="btn-primary w-full max-w-xs">Log In or Sign Up</Link>
        </PageWrapper>
      </>
    )
  }

  const initials = (profile?.full_name || user.email || 'U')
    .split(' ').map(s => s[0]).join('').slice(0, 2).toUpperCase()

  return (
    <>
      <TopBar
        title="Profile"
        right={
          !editing ? (
            <button onClick={() => setEditing(true)} className="text-turf-600 active:opacity-60 p-1">
              <Edit2 size={18} />
            </button>
          ) : null
        }
      />
      <PageWrapper>
        {/* Avatar */}
        <div className="flex flex-col items-center py-2">
          <div className="w-20 h-20 rounded-full bg-turf-700 flex items-center justify-center mb-3">
            <span className="font-display font-bold text-white text-2xl">{initials}</span>
          </div>
          <p className="font-display font-bold text-turf-800 text-xl">
            {profile?.full_name || 'Golfer'}
          </p>
          <p className="text-turf-500 text-sm">{user.email}</p>
          {profile?.handicap != null && (
            <div className="mt-2 bg-turf-100 px-3 py-1 rounded-full">
              <p className="text-turf-700 text-xs font-semibold">
                Handicap: {profile.handicap}
              </p>
            </div>
          )}
        </div>

        {/* Edit form */}
        {editing && (
          <section className="gt-card p-4 space-y-3">
            <h3 className="font-semibold text-turf-800">Edit Profile</h3>
            <div>
              <label className="text-xs font-semibold text-turf-500 uppercase tracking-wide block mb-1">Full Name</label>
              <input className="gt-input" value={fullName} onChange={e => setFullName(e.target.value)} placeholder="Your name" />
            </div>
            <div>
              <label className="text-xs font-semibold text-turf-500 uppercase tracking-wide block mb-1">Phone</label>
              <input className="gt-input" type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="(330) 555-0100" inputMode="tel" />
            </div>
            <div>
              <label className="text-xs font-semibold text-turf-500 uppercase tracking-wide block mb-1">Handicap Index</label>
              <input className="gt-input" type="number" step="0.1" min="0" max="54" value={handicap}
                onChange={e => setHandicap(e.target.value)} placeholder="e.g. 12.4" inputMode="decimal" />
            </div>
            <div className="flex gap-2 pt-1">
              <button onClick={() => setEditing(false)} className="btn-outline flex-1">Cancel</button>
              <button onClick={saveProfile} disabled={saving} className="btn-primary flex-1">
                {saving ? <Loader2 size={16} className="animate-spin" /> : <><Save size={16} /> Save</>}
              </button>
            </div>
          </section>
        )}

        {/* Quick links */}
        <section className="gt-card divide-y divide-cream-100">
          {[
            { to: '/golf/my-tee-times', label: 'My Tee Times' },
            { to: '/scores/history',    label: 'Score History' },
          ].map(({ to, label }) => (
            <Link key={to} to={to} className="flex items-center gap-3 p-4 active:bg-cream-50 transition-colors">
              <p className="flex-1 text-turf-800 font-medium">{label}</p>
              <ChevronRight size={18} className="text-turf-300" />
            </Link>
          ))}
        </section>

        {/* Sign out */}
        <button
          onClick={signOut}
          className="w-full flex items-center justify-center gap-2 py-4 text-red-500 font-semibold active:opacity-60"
        >
          <LogOut size={18} />
          Sign Out
        </button>
      </PageWrapper>
    </>
  )
}
