import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Clock, MapPin, Navigation, Phone } from 'lucide-react'
import { telLink, usePageMeta, useTable } from '../lib/hooks'
import { Empty, Heading, PageHero, Section, Spinner } from '../components/ui'
import { BranchCard, directionsUrl, mapSrc } from '../components/Cards'
import { ContactCta } from './shared'

export default function Drugstores() {
  usePageMeta('Streams Drugstores', 'Find a Streams Drugstore branch: addresses, phone numbers, opening hours and directions.')
  const { data, loading } = useTable('branches')
  return (
    <>
      <PageHero eyebrow="Division 2" title="Streams Drugstores" intro="A growing network of retail drugstore branches, bringing dependable pharmaceutical retail closer to our customers." >
        <a href="#branches" className="btn btn-primary">Find a branch</a>
        <Link to="/contact?interest=drugstore" className="btn btn-ghost-light">Drugstore enquiry</Link>
      </PageHero>
      <Section>
        <div className="grid gap-10 md:grid-cols-3">
          {[['Professional retail', 'Every branch carries the Streams standard of quality, hygiene and customer care.'], ['Easy to find', 'Each branch has its own page with address, hours, phone number and a map.'], ['Supplied by Streams', 'Our drugstores are supported by the group’s own pharmaceutical distribution division.']].map(([t, d]) => <div key={t}><h3 className="text-lg font-bold">{t}</h3><p className="mt-2 text-slate-600">{d}</p></div>)}
        </div>
      </Section>
      <Section tone="mist" id="branches">
        <Heading eyebrow="Branch directory" title="Our branches" />
        {loading ? <Spinner /> : data.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{data.map((b) => <BranchCard key={b.id} b={b} />)}</div>
        ) : <Empty title="Branches coming soon" text="Branch details will appear here shortly." />}
      </Section>
      <ContactCta title="Questions about a branch?" text="Contact us and we’ll point you to the right Streams Drugstore." />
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
