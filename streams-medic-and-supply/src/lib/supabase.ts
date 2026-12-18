import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined

export const hasSupabase = Boolean(url && key)
// Only the public anon key is used in the browser. Access is enforced by Row Level Security.
export const supabase = hasSupabase ? createClient(url!, key!) : null
