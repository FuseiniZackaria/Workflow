import { Link } from 'react-router-dom'
import { ArrowRight, Egg, Pill, Store } from 'lucide-react'
import { useSettings } from '../lib/hooks'
import { Heading, Section } from '../components/ui'

export const DIVISIONS = [
  {
    key: 'pharma', to: '/pharmaceuticals', icon: Pill, name: 'Pharmaceuticals & Medical Supplies', short: 'Streams Pharmaceuticals and Medical Supplies',
    text: 'Pharmaceutical wholesale and retail, medical supplies and consumables, and supply to hospitals, clinics, pharmacies and other healthcare businesses.',
    image: '',
  },
  {
    key: 'drugstores', to: '/drugstores', icon: Store, name: 'Streams Drugstores', short: 'Streams Drugstores',
    text: 'A network of retail drugstore branches serving local communities, with a branch directory, opening hours and directions to every location.',
    image: '',
  },
  {
    key: 'poultry', to: '/poultry', icon: Egg, name: 'Poultry & Agriculture', short: 'Streams Poultry and Agriculture',
    text: 'Broiler and layer poultry farming, egg production, hygienically packaged dressed chicken and poultry feed.',
    image: '/media/broilers.webp',
  },
] as const

export function DivisionCards() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {DIVISIONS.map((d, i) => (
        <Link key={d.key} to={d.to} style={{ animationDelay: `${i * 90}ms` }} className="reveal card group flex flex-col overflow-hidden transition hover:-translate-y-1.5 hover:shadow-xl">
          <div className="relative h-44 overflow-hidden bg-gradient-to-br from-navy to-navy-light">
            {d.image && <img loading="lazy" src={d.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105" />}
            <div className="absolute inset-0 bg-gradient-to-t from-navy/80 to-transparent" />
            <div className="absolute bottom-4 left-5 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red text-white shadow-lg"><d.icon size={24} /></div>
            <span className="absolute right-4 top-4 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white backdrop-blur">Division {i + 1}</span>
          </div>
          <div className="flex flex-1 flex-col p-6">
            <h3 className="text-xl font-bold">{d.name}</h3>
            <p className="mt-2 flex-1 text-slate-600">{d.text}</p>
            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-brand-red">Explore division <ArrowRight size={16} className="transition group-hover:translate-x-1" /></span>
          </div>
        </Link>
      ))}
    </div>
  )
}

export function Founder({ full = false }: { full?: boolean }) {
  const { settings: s } = useSettings()
  return (
    <Section tone="mist">
      <div className="grid items-center gap-10 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-3 rounded-3xl bg-brand-red/10" />
            {s.founder_photo ? (
              <img loading="lazy" src={s.founder_photo} alt={s.founder_name} className="relative aspect-[3/4] w-full rounded-2xl object-cover shadow-xl" />
            ) : (
              <div className="relative flex aspect-[3/4] w-full flex-col items-center justify-center rounded-2xl bg-gradient-to-br from-navy to-navy-light text-white shadow-xl">
                <span className="font-display text-6xl font-extrabold">{s.founder_name.split(' ').map((n) => n[0]).slice(0, 2).join('')}</span>
                <span className="mt-3 text-xs uppercase tracking-widest text-blue-200">[Approved portrait to be added]</span>
              </div>
            )}
          </div>
        </div>
        <div className="md:col-span-3">
          <Heading eyebrow="Meet our founder" title={s.founder_name} />
          <p className="-mt-8 mb-5 font-semibold text-brand-red">{s.founder_title}</p>
          <p className="text-lg leading-relaxed text-slate-600">{s.founder_bio}</p>
          {full && <p className="mt-4 leading-relaxed text-slate-600">Streams Medic and Supply is a privately owned, owner-led business. Under his leadership the company is organised as a parent company with three divisions: pharmaceuticals and medical supplies, retail drugstores, and poultry agriculture.</p>}
          {!full && <Link to="/about" className="btn btn-navy mt-6">About the company <ArrowRight size={16} /></Link>}
        </div>
      </div>
    </Section>
  )
}

export function ContactCta({ title = 'Let’s work together', text = 'Hospitals, clinics, pharmacies, retailers and partners are welcome to get in touch about supply, products or partnerships.' }: { title?: string; text?: string }) {
  return (
    <Section tone="navy">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="max-w-2xl"><h2 className="text-3xl font-extrabold !text-white md:text-4xl">{title}</h2><p className="mt-3 text-lg text-blue-100">{text}</p></div>
        <div className="flex flex-wrap gap-3"><Link to="/contact" className="btn btn-primary">Make an enquiry</Link><Link to="/contact#whatsapp" className="btn btn-ghost-light">Contact us</Link></div>
      </div>
    </Section>
  )
}
