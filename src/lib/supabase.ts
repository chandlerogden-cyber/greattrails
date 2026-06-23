import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables. Check your .env.local file.')
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ── Types mirroring your DB schema ──────────────────────────────────────────

export interface Profile {
  id: string
  full_name: string | null
  phone: string | null
  handicap: number | null
  avatar_url: string | null
  created_at: string
}

export interface TeeTime {
  id: string
  user_id: string
  tee_date: string
  tee_time: string
  players: number
  holes: number
  notes: string | null
  created_at: string
}

export interface Round {
  id: string
  user_id: string
  played_at: string
  holes: number
  total_score: number
  total_putts: number | null
  notes: string | null
  created_at: string
}

export interface HoleScore {
  id: string
  round_id: string
  hole_number: number
  par: number
  strokes: number
  putts: number | null
  fairway_hit: boolean | null
}

export interface Deal {
  id: string
  title: string
  description: string
  image_url: string | null
  expires_at: string | null
  is_active: boolean
  created_at: string
}
