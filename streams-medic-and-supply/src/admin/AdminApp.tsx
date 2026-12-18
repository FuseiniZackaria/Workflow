import { useState, type FormEvent } from 'react'
import { Link, NavLink, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { Boxes, Building2, FolderTree, Image, Inbox, LayoutDashboard, LogOut, Settings as Cog, Store } from 'lucide-react'
import { DEMO_EMAIL, DEMO_PASSWORD, useAuth } from '../lib/auth'
import { isDemo, resetDemoData } from '../lib/db'
import { Spinner, ErrorNote } from '../components/ui'
import { ask } from './kit'
import Dashboard from './Dashboard'
import SettingsAdmin from './SettingsAdmin'
import ProductsAdmin from './ProductsAdmin'
import BranchesAdmin from './BranchesAdmin'
import GalleryAdmin from './GalleryAdmin'
import EnquiriesAdmin from './EnquiriesAdmin'
import CategoriesAdmin from './CategoriesAdmin'

function Login() {
  const { signIn } = useAuth()
  const [email, setEmail] = useState(isDemo ? DEMO_EMAIL : '')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setErr('')
    try { await signIn(email, password) } catch (x) { setErr((x as Error).message) } finally { setBusy(false) }
  }
  return (
    <div className="flex min-h-screen items-center justify-center bg-mist p-4">
      <form onSubmit={submit} className="card w-full max-w-md space-y-4 p-8">
        <img src="/media/logo.webp" alt="Streams Medic and Supply" className="mx-auto h-14 w-auto" />
        <h1 className="text-center text-xl font-extrabold">Staff login</h1>
        {isDemo && <div className="rounded-lg border border-amber-300 bg-amber-50 p-3 text-xs text-amber-900"><strong>Demo mode.</strong> No database is connected, so changes are saved only in this browser. Use <code>{DEMO_EMAIL}</code> / <code>{DEMO_PASSWORD}</code>. Connect Supabase for real, secure logins (see README).</div>}
        <div><label className="label" htmlFor="a-email">Email</label><input id="a-email" type="email" autoComplete="username" className="input" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
        <div><label className="label" htmlFor="a-pass">Password</label><input id="a-pass" type="password" autoComplete="current-password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
        {err && <ErrorNote message={err} />}
        <button className="btn btn-navy w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
        <Link to="/" className="block text-center text-sm text-slate-500 hover:text-navy">← Back to website</Link>
      </form>
    </div>
  )
}

const nav = [
  ['/admin', 'Dashboard', LayoutDashboard, true], ['/admin/enquiries', 'Enquiries', Inbox, false],
  ['/admin/drugstore-products', 'Drugstore products', Boxes, false], ['/admin/branches', 'Drugstore branches', Store, false],
  ['/admin/poultry', 'Poultry products', Building2, false], ['/admin/categories', 'Categories', FolderTree, false],
  ['/admin/gallery', 'Gallery', Image, false], ['/admin/settings', 'Company & content', Cog, false],
] as const

function Shell() {
  const { email, role, signOut } = useAuth()
  return (
    <div className="min-h-screen bg-mist md:flex">
      <aside className="bg-navy text-blue-100 md:sticky md:top-0 md:h-screen md:w-64 md:shrink-0 md:overflow-y-auto">
        <div className="flex items-center justify-between p-4 md:block"><div className="rounded-lg bg-white p-2"><img src="/media/logo.webp" alt="Streams" className="h-10 w-auto" /></div><span className="text-xs md:mt-3 md:block">{email} · {role}</span></div>
        <nav aria-label="Admin" className="flex gap-1 overflow-x-auto px-2 pb-3 md:block md:space-y-1">
          {nav.map(([to, l, I, end]) => <NavLink key={to} to={to} end={end} className={({ isActive }) => `flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium ${isActive ? 'bg-white text-navy' : 'hover:bg-white/10'}`}><I size={17} />{l}</NavLink>)}
          <a href="/" className="flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm hover:bg-white/10" target="_blank" rel="noreferrer">View website ↗</a>
          <button onClick={signOut} className="flex w-full shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm hover:bg-white/10"><LogOut size={17} />Sign out</button>
        </nav>
      </aside>
      <main className="min-w-0 flex-1 p-5 md:p-8">
        {isDemo && <div className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-amber-300 bg-amber-50 px-4 py-2.5 text-sm text-amber-900"><span><strong>Demo mode:</strong> changes are stored only in this browser.</span><button className="font-semibold underline" onClick={async () => { if (await ask('Reset all demo data to the original content?')) { resetDemoData(); location.reload() } }}>Reset demo data</button></div>}
        <Outlet />
      </main>
    </div>
  )
}

export default function AdminApp() {
  const { loading, email, role } = useAuth()
  if (loading) return <Spinner />
  if (!email) return <Login />
  if (!role) return (
    <div className="flex min-h-screen items-center justify-center bg-mist p-4"><div className="card max-w-md p-8 text-center"><h1 className="text-xl font-bold">Access not granted</h1><p className="mt-2 text-slate-600">You are signed in as {email}, but this account has not been given dashboard access. Ask an administrator to add you.</p><SignOut /></div></div>
  )
  return (
    <Routes>
      <Route element={<Shell />}>
        <Route index element={<Dashboard />} />
        <Route path="enquiries" element={<EnquiriesAdmin />} />
        <Route path="drugstore-products" element={<ProductsAdmin division="drugstores" />} />
        <Route path="poultry" element={<ProductsAdmin division="poultry" />} />
        <Route path="branches" element={<BranchesAdmin />} />
        <Route path="categories" element={<CategoriesAdmin />} />
        <Route path="gallery" element={<GalleryAdmin />} />
        <Route path="settings" element={<SettingsAdmin />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Route>
    </Routes>
  )
}
function SignOut() { const { signOut } = useAuth(); return <button className="btn btn-navy mt-5" onClick={signOut}>Sign out</button> }
