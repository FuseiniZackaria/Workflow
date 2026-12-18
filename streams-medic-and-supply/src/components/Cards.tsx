import { Link } from 'react-router-dom'
import { Clock, MapPin, Phone } from 'lucide-react'
import type { Branch, Product } from '../lib/types'
import { AVAILABILITY_LABEL } from '../lib/types'

const tone: Record<string, string> = {
  available: 'bg-green-100 text-green-800', limited: 'bg-amber-100 text-amber-800',
  out_of_stock: 'bg-red-100 text-red-800', on_request: 'bg-blue-100 text-blue-800',
}

export function ProductCard({ p }: { p: Product }) {
  const interest = p.division === 'pharma' ? 'pharma_wholesale' : 'poultry_products'
  return (
    <article className="card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-[4/3] overflow-hidden bg-mist">
        {p.image_url ? <img loading="lazy" src={p.image_url} alt={p.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          : <div className="flex h-full items-center justify-center text-sm text-slate-400">Image to be added</div>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="eyebrow !text-[10px]">{p.category}</span>
          <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${tone[p.availability]}`}>{AVAILABILITY_LABEL[p.availability]}</span>
        </div>
        <h3 className="mt-2 text-lg font-bold">{p.name}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{p.description}</p>
        <Link to={`/contact?interest=${interest}&product=${encodeURIComponent(p.name)}`} className="btn btn-outline mt-4 w-full">Enquire about this product</Link>
      </div>
    </article>
  )
}

export function BranchCard({ b }: { b: Branch }) {
  return (
    <article className="card flex flex-col overflow-hidden transition hover:-translate-y-1 hover:shadow-lg">
      <div className="aspect-[16/9] bg-gradient-to-br from-navy to-navy-light">
        {b.image_url ? <img loading="lazy" src={b.image_url} alt={b.name} className="h-full w-full object-cover" />
          : <div className="flex h-full items-center justify-center text-sm text-blue-100">Branch photograph to be added</div>}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold">{b.name}</h3>
        <ul className="mt-3 flex-1 space-y-2 text-sm text-slate-600">
          <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0 text-brand-red" />{b.address}</li>
          {b.phone && <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0 text-brand-red" />{b.phone}</li>}
          <li className="flex gap-2"><Clock size={16} className="mt-0.5 shrink-0 text-brand-red" />{b.hours}</li>
        </ul>
        <Link to={`/drugstores/${b.id}`} className="btn btn-navy mt-4 w-full">View branch</Link>
      </div>
    </article>
  )
}

export function mapSrc(b: Branch) {
  const q = b.latitude != null && b.longitude != null ? `${b.latitude},${b.longitude}` : b.map_query || b.address
  return `https://www.google.com/maps?q=${encodeURIComponent(q)}&output=embed`
}
export function directionsUrl(b: Branch) {
  const q = b.latitude != null && b.longitude != null ? `${b.latitude},${b.longitude}` : b.map_query || b.address
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(q)}`
}
