import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { usePageMeta, useTable } from '../lib/hooks'
import { Empty, ErrorNote, PageHero, Section, Spinner } from '../components/ui'
import { ProductCard } from '../components/Cards'

export default function Products() {
  usePageMeta('Products', 'Browse pharmaceutical, medical supply and poultry products from Streams Medic and Supply.')
  const { data, loading, error } = useTable('products')
  const cats = useTable('categories', false)
  const [div, setDiv] = useState<'all' | 'pharma' | 'poultry'>('all')
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')
  const categoryNames = useMemo(() => [...new Set(cats.data.filter((c) => div === 'all' || c.division === div).map((c) => c.name))], [cats.data, div])
  const shown = data.filter((p) => (div === 'all' || p.division === div) && (cat === 'all' || p.category === cat) && (!q || `${p.name} ${p.description}`.toLowerCase().includes(q.toLowerCase())))
  const tab = (on: boolean) => `rounded-full px-4 py-2 text-sm font-semibold transition ${on ? 'bg-navy text-white' : 'bg-white text-navy ring-1 ring-slate-300 hover:bg-mist'}`
  return (
    <>
      <PageHero eyebrow="Products" title="Product catalogue" intro="Browse our pharmaceutical, medical supply and poultry products. Send an enquiry on any product and our team will confirm availability." />
      <Section tone="mist">
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Division">
            {([['all', 'All'], ['pharma', 'Pharmaceuticals & Medical Supplies'], ['poultry', 'Poultry & Agriculture']] as const).map(([k, l]) => <button key={k} role="tab" aria-selected={div === k} className={tab(div === k)} onClick={() => { setDiv(k); setCat('all') }}>{l}</button>)}
          </div>
          <div className="flex gap-3">
            <select aria-label="Category" className="input !w-48" value={cat} onChange={(e) => setCat(e.target.value)}><option value="all">All categories</option>{categoryNames.map((c) => <option key={c}>{c}</option>)}</select>
            <div className="relative"><Search size={16} className="absolute left-3 top-3 text-slate-400" /><input aria-label="Search products" className="input !w-48 !pl-9" placeholder="Search…" value={q} onChange={(e) => setQ(e.target.value)} /></div>
          </div>
        </div>
        {error && <ErrorNote message={error} />}
        {loading ? <Spinner /> : shown.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">{shown.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          : <Empty title="No products to show yet" text="Our catalogue is being updated. Please contact us for current availability." cta={{ to: '/contact', label: 'Contact us' }} />}
      </Section>
    </>
  )
}
