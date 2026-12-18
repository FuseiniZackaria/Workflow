import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Section({ children, className = '', tone = 'white', id }: { children: ReactNode; className?: string; tone?: 'white' | 'mist' | 'navy'; id?: string }) {
  const bg = tone === 'mist' ? 'bg-mist' : tone === 'navy' ? 'bg-navy text-white' : 'bg-white'
  return <section id={id} className={`${bg} py-16 md:py-24 ${className}`}><div className="mx-auto max-w-7xl px-5 md:px-8">{children}</div></section>
}

export function Heading({ eyebrow, title, intro, center, light }: { eyebrow?: string; title: string; intro?: string; center?: boolean; light?: boolean }) {
  return (
    <div className={`mb-10 md:mb-14 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className={`eyebrow ${light ? '!text-red-300' : ''}`}>{eyebrow}</p>}
      <h2 className={`mt-2 text-3xl font-extrabold md:text-4xl ${light ? '!text-white' : ''}`}>{title}</h2>
      {intro && <p className={`mt-4 text-lg leading-relaxed ${light ? 'text-blue-100' : 'text-slate-600'}`}>{intro}</p>}
    </div>
  )
}

export function PageHero({ eyebrow, title, intro, children, image }: { eyebrow: string; title: string; intro?: string; children?: ReactNode; image?: string }) {
  return (
    <header className="relative overflow-hidden bg-navy text-white">
      {image && <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-25" />}
      <div className="absolute inset-0 bg-gradient-to-r from-navy-dark via-navy/90 to-navy/60" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-24">
        <p className="eyebrow !text-red-300">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold !text-white md:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-blue-100">{intro}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </div>
    </header>
  )
}

export function Spinner({ label = 'Loading…' }: { label?: string }) {
  return <div role="status" className="flex items-center justify-center gap-3 py-16 text-slate-500"><span className="h-5 w-5 animate-spin rounded-full border-2 border-navy border-t-transparent" />{label}</div>
}

export function Empty({ title, text, cta }: { title: string; text: string; cta?: { to: string; label: string } }) {
  return (
    <div className="card mx-auto max-w-xl p-8 text-center">
      <h3 className="text-lg font-bold">{title}</h3>
      <p className="mt-2 text-slate-600">{text}</p>
      {cta && <Link to={cta.to} className="btn btn-navy mt-5">{cta.label}</Link>}
    </div>
  )
}

export function ErrorNote({ message }: { message: string }) {
  return <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{message}</div>
}
