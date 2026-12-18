import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { ChevronDown, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react'
import { telLink, useSettings, waLink } from '../lib/hooks'

const divisions = [
  { to: '/pharmaceuticals', label: 'Pharmaceuticals & Medical Supplies' },
  { to: '/drugstores', label: 'Streams Drugstores' },
  { to: '/poultry', label: 'Poultry & Agriculture' },
]

function Header() {
  const [open, setOpen] = useState(false)
  const [dd, setDd] = useState(false)
  const loc = useLocation()
  const { settings } = useSettings()
  useEffect(() => { setOpen(false); setDd(false); window.scrollTo(0, 0) }, [loc.pathname])
  const link = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-semibold transition-colors ${isActive ? 'text-brand-red' : 'text-navy hover:text-brand-red'}`
  return (
    <>
      <div className="hidden bg-navy text-xs text-blue-100 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-8 py-2">
          <span>{settings.tagline}</span>
          <a href={telLink(settings.phone)} className="flex items-center gap-1.5 hover:text-white"><Phone size={13} /> {settings.phone}</a>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-2.5 md:px-8">
          <Link to="/" aria-label="Streams Medic and Supply home"><img src="/media/logo.webp" alt="Streams Medic and Supply" width={152} height={56} className="h-12 w-auto md:h-14" /></Link>
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
            <NavLink to="/" end className={link}>Home</NavLink>
            <NavLink to="/about" className={link}>About Us</NavLink>
            <div className="relative" onMouseLeave={() => setDd(false)}>
              <button onMouseEnter={() => setDd(true)} onClick={() => setDd(!dd)} aria-expanded={dd} className="flex items-center gap-1 rounded-md px-3 py-2 text-sm font-semibold text-navy hover:text-brand-red">
                Our Divisions <ChevronDown size={15} />
              </button>
              {dd && (
                <div className="absolute left-0 top-full w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                  <Link to="/divisions" className="block rounded-lg px-3 py-2 text-sm font-semibold text-navy hover:bg-mist">Overview of all divisions</Link>
                  {divisions.map((d) => <Link key={d.to} to={d.to} className="block rounded-lg px-3 py-2 text-sm text-slate-700 hover:bg-mist hover:text-navy">{d.label}</Link>)}
                </div>
              )}
            </div>
            <NavLink to="/products" className={link}>Products</NavLink>
            <NavLink to="/gallery" className={link}>Gallery</NavLink>
            <NavLink to="/contact" className={link}>Contact Us</NavLink>
            <Link to="/contact" className="btn btn-primary ml-3 !py-2.5">Make an enquiry</Link>
          </nav>
          <button className="rounded-md p-2 text-navy lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <nav className="border-t border-slate-200 bg-white px-5 pb-5 lg:hidden" aria-label="Mobile">
            {[['/', 'Home'], ['/about', 'About Us'], ['/divisions', 'Our Business Divisions']].map(([to, l]) => <NavLink key={to} to={to} end={to === '/'} className="block border-b border-slate-100 py-3 font-semibold text-navy">{l}</NavLink>)}
            {divisions.map((d) => <NavLink key={d.to} to={d.to} className="block border-b border-slate-100 py-2.5 pl-4 text-sm text-slate-600">{d.label}</NavLink>)}
            {[['/products', 'Products'], ['/gallery', 'Gallery'], ['/contact', 'Contact Us']].map(([to, l]) => <NavLink key={to} to={to} className="block border-b border-slate-100 py-3 font-semibold text-navy">{l}</NavLink>)}
            <Link to="/contact" className="btn btn-primary mt-4 w-full">Make an enquiry</Link>
          </nav>
        )}
      </header>
    </>
  )
}

function Footer() {
  const { settings: s } = useSettings()
  const socials = [[s.facebook, 'Facebook'], [s.instagram, 'Instagram'], [s.linkedin, 'LinkedIn'], [s.x, 'X'], [s.tiktok, 'TikTok']] as const
  return (
    <footer className="bg-navy-dark text-blue-100">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-1">
          <div className="inline-block rounded-lg bg-white p-2"><img src="/media/logo.webp" alt="Streams Medic and Supply" className="h-12 w-auto" /></div>
          <p className="mt-4 text-sm leading-relaxed">{s.tagline}</p>
          {s.registration_note && <p className="mt-3 text-xs text-blue-200">{s.registration_note}</p>}
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider !text-white">Company</h3>
          <ul className="space-y-2 text-sm">
            {[['/', 'Home'], ['/about', 'About Us'], ['/divisions', 'Our Business Divisions'], ['/products', 'Products'], ['/gallery', 'Gallery'], ['/contact', 'Contact Us']].map(([to, l]) => <li key={to}><Link className="hover:text-white" to={to}>{l}</Link></li>)}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider !text-white">Divisions</h3>
          <ul className="space-y-2 text-sm">{divisions.map((d) => <li key={d.to}><Link className="hover:text-white" to={d.to}>{d.label}</Link></li>)}</ul>
        </div>
        <div>
          <h3 className="mb-3 text-sm font-bold uppercase tracking-wider !text-white">Contact</h3>
          <ul className="space-y-2.5 text-sm">
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0" /><span><a className="hover:text-white" href={telLink(s.phone)}>{s.phone}</a>{s.phone_secondary && <><br /><a className="hover:text-white" href={telLink(s.phone_secondary)}>{s.phone_secondary}</a></>}</span></li>
            <li className="flex gap-2"><MessageCircle size={16} className="mt-0.5 shrink-0" /><a className="hover:text-white" href={waLink(s.whatsapp)} target="_blank" rel="noreferrer">Chat on WhatsApp</a></li>
            {s.email && <li><a className="hover:text-white" href={`mailto:${s.email}`}>{s.email}</a></li>}
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0" /><span>{s.address || 'Ghana'}</span></li>
          </ul>
          <div className="mt-4 flex gap-3">
            {socials.filter(([u]) => u).map(([u, n]) => <a key={n} href={u} target="_blank" rel="noreferrer" className="rounded-full bg-white/10 px-3 py-1.5 text-xs font-semibold hover:bg-white/20">{n}</a>)}
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs text-blue-200">
        © {new Date().getFullYear()} {s.company_name}. All rights reserved. · <Link to="/admin" className="hover:text-white">Staff login</Link>
      </div>
    </footer>
  )
}

export default function Layout() {
  const { settings: s } = useSettings()
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded focus:bg-white focus:px-3 focus:py-2">Skip to content</a>
      <Header />
      <main id="main" className="flex-1"><Outlet /></main>
      <Footer />
      <a href={waLink(s.whatsapp)} target="_blank" rel="noreferrer" aria-label="Chat with us on WhatsApp"
        className="fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-bold text-white shadow-lg transition hover:scale-105">
        <MessageCircle size={20} /><span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  )
}
