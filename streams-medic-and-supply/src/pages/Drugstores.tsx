import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Clock, MapPin, Navigation, Phone, ShieldAlert } from 'lucide-react'
import { telLink, usePageMeta, useTable } from '../lib/hooks'
import { Empty, Heading, PageHero, Section, Spinner } from '../components/ui'
import { BranchCard, directionsUrl, mapSrc, ProductCard } from '../components/Cards'
import EnquiryForm from '../components/EnquiryForm'

export default function Drugstores() {
  usePageMeta('Streams Drugstores', 'Find a Streams Drugstore branch: addresses, phone numbers, opening hours and directions.')
  const { data, loading } = useTable('branches')
  const prods = useTable('products')
  const items = prods.data.filter((p) => p.division === 'drugstores')
  return (
    <>
      <PageHero eyebrow="Division 1" title="Streams Drugstores" intro="A growing network of retail drugstore branches, bringing dependable pharmaceutical retail closer to our customers." >
        <a href="#branches" className="btn btn-primary">Find a branch</a>
        <a href="#products" className="btn btn-ghost-light">Our products</a>
      </PageHero>
      <Section>
        <div className="grid gap-10 md:grid-cols-3">
          {[['Professional retail', 'Every branch carries the Streams standard of quality, hygiene and customer care.'], ['Easy to find', 'Each branch has its own page with address, hours, phone number and a map.'], ['Products you can ask about', 'Browse our drugstore product catalogue and enquire about availability.']].map(([t, d]) => <div key={t}><h3 className="text-lg font-bold">{t}</h3><p className="mt-2 text-slate-600">{d}</p></div>)}
        </div>
      </Section>
      <Section tone="mist" id="branches">
        <Heading eyebrow="Branch directory" title="Our branches" />
        {loading ? <Spinner /> : data.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.map((b) => <BranchCard key={b.id} b={b} />)}</div>
        ) : <Empty title="Branches coming soon" text="Branch details will appear here shortly." />}
      </Section>
      <Section id="products">
        <Heading eyebrow="Product catalogue" title="Drugstore products" intro="Availability is confirmed by our team on enquiry. Prices are not published online." />
        {prods.loading ? <Spinner /> : items.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        ) : <Empty title="Catalogue being prepared" text="Our drugstore product catalogue is being updated. Contact us for current availability." cta={{ to: '/contact?interest=drugstore', label: 'Ask about availability' }} />}
      </Section>
      <Section tone="mist">
        <div className="flex gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <ShieldAlert className="mt-1 shrink-0 text-amber-700" size={26} />
          <div>
            <h3 className="text-lg font-bold !text-amber-900">Regulatory notice</h3>
            <p className="mt-2 text-amber-900/90">Pharmaceutical products are regulated in Ghana by the Food and Drugs Authority (FDA) and the Pharmacy Council. This website does not sell medicines online. Prescription-only medicines are supplied only in line with applicable law. Enquiries submitted here are requests for information, not orders.</p>
          </div>
        </div>
        <div className="mx-auto mt-12 max-w-3xl"><Heading center eyebrow="Get in touch" title="Drugstore enquiries" /><EnquiryForm defaultInterest="drugstore" /></div>
      </Section>
    </>
  )
}

export function BranchDetail() {
  const { id } = useParams()
  const { data, loading } = useTable('branches')
  const b = data.find((x) => x.id === id)
  usePageMeta(b?.name ?? 'Branch')
  if (loading) return <Spinner />
  if (!b) return <Section><Empty title="Branch not found" text="This branch may have been moved or removed." cta={{ to: '/drugstores', label: 'See all branches' }} /></Section>
  const hasLocation = !b.is_placeholder && (b.map_query || b.latitude != null || b.address)
  return (
    <>
      <PageHero eyebrow="Streams Drugstores" title={b.name} intro={b.address} image={b.image_url || undefined} />
      <Section>
        <Link to="/drugstores" className="mb-6 inline-flex items-center gap-2 text-sm font-semibold text-navy hover:text-brand-red"><ArrowLeft size={16} /> All branches</Link>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-6 lg:col-span-2">
            <div className="card space-y-4 p-6">
              <p className="flex gap-3"><MapPin className="mt-0.5 shrink-0 text-brand-red" size={20} /><span>{b.address}</span></p>
              {b.phone && <p className="flex gap-3"><Phone className="shrink-0 text-brand-red" size={20} /><a className="font-semibold text-navy" href={telLink(b.phone)}>{b.phone}</a></p>}
              <p className="flex gap-3"><Clock className="mt-0.5 shrink-0 text-brand-red" size={20} /><span className="whitespace-pre-line">{b.hours}</span></p>
              {hasLocation && <a href={directionsUrl(b)} target="_blank" rel="noreferrer" className="btn btn-primary w-full"><Navigation size={16} /> Get directions</a>}
            </div>
            <div className="card p-6"><h3 className="font-bold">Services available</h3><ul className="mt-3 list-disc space-y-1.5 pl-5 text-slate-600">{b.services.map((s) => <li key={s}>{s}</li>)}</ul></div>
            {b.image_url && <img src={b.image_url} alt={b.name} className="w-full rounded-2xl object-cover shadow" />}
          </div>
          <div className="lg:col-span-3">
            {hasLocation ? <iframe title={`Map of ${b.name}`} src={mapSrc(b)} loading="lazy" className="h-[26rem] w-full rounded-2xl border border-slate-200 lg:h-full lg:min-h-[32rem]" referrerPolicy="no-referrer-when-downgrade" />
              : <div className="flex h-72 items-center justify-center rounded-2xl bg-mist p-6 text-center text-slate-500">Map will appear once the branch address is added.</div>}
          </div>
        </div>
      </Section>
    </>
  )
}
