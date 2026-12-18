import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { supabase } from './supabase'
import { isDemo } from './db'

export type Role = 'admin' | 'editor'
interface AuthState {
  loading: boolean
  email: string | null
  role: Role | null
  signIn: (email: string, password: string) => Promise<void>
  signOut: () => Promise<void>
}
const Ctx = createContext<AuthState>(null as never)
export const useAuth = () => useContext(Ctx)

export const DEMO_EMAIL = 'admin@demo.local'
export const DEMO_PASSWORD = 'demo1234'

let demoMem = false
function demoFlag(set?: boolean): boolean {
  if (set !== undefined) { demoMem = set; try { set ? sessionStorage.setItem('streams_demo_admin', '1') : sessionStorage.removeItem('streams_demo_admin') } catch { /* ignore */ } }
  try { return demoMem || Boolean(sessionStorage.getItem('streams_demo_admin')) } catch { return demoMem }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState<string | null>(null)
  const [role, setRole] = useState<Role | null>(null)

  useEffect(() => {
    if (!supabase) {
      if (demoFlag()) { setEmail(DEMO_EMAIL); setRole('admin') }
      setLoading(false)
      return
    }
    const load = async () => {
      const { data } = await supabase!.auth.getSession()
      const user = data.session?.user
      if (!user) { setEmail(null); setRole(null); setLoading(false); return }
      // Role comes from the profiles table; a signed-in user without a profile row gets NO dashboard access.
      const { data: p } = await supabase!.from('profiles').select('role').eq('id', user.id).maybeSingle()
      setEmail(user.email ?? null)
      setRole((p?.role as Role) ?? null)
      setLoading(false)
    }
    load()
    const { data: sub } = supabase.auth.onAuthStateChange(() => { load() })
    return () => sub.subscription.unsubscribe()
  }, [])

  const signIn = async (e: string, p: string) => {
    if (isDemo) {
      if (e.trim().toLowerCase() !== DEMO_EMAIL || p !== DEMO_PASSWORD) throw new Error('Invalid email or password.')
      demoFlag(true); setEmail(DEMO_EMAIL); setRole('admin'); return
    }
    const { error } = await supabase!.auth.signInWithPassword({ email: e.trim(), password: p })
    if (error) throw new Error('Invalid email or password.')
  }
  const signOut = async () => {
    if (isDemo) demoFlag(false)
    else await supabase!.auth.signOut()
    setEmail(null); setRole(null)
  }
  return <Ctx.Provider value={{ loading, email, role, signIn, signOut }}>{children}</Ctx.Provider>
}
