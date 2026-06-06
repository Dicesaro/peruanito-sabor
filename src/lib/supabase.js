import { createClient } from '@supabase/supabase-js'

const rawUrl = import.meta.env.VITE_SUPABASE_URL
const rawKey = import.meta.env.VITE_SUPABASE_ANON_KEY

const isValidUrl = rawUrl && /^https?:\/\/.+/.test(rawUrl)

if (!isValidUrl || !rawKey) {
  console.warn(
    'Supabase credentials not found or invalid. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env'
  )
}

export const supabase = createClient(
  isValidUrl ? rawUrl : 'https://placeholder.supabase.co',
  rawKey || 'placeholder-key'
)
