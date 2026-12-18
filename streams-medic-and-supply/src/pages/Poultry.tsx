import { Link } from 'react-router-dom'
import { Egg, Wheat, Drumstick, Bird } from 'lucide-react'
import { usePageMeta, useSettings, useTable } from '../lib/hooks'
import { Empty, Heading, PageHero, Section, Spinner } from '../components/ui'
import { ProductCard } from '../components/Cards'
import EnquiryForm from '../components/EnquiryForm'

const blocks = [
  { icon: Drumstick, id: 'broiler', title: 'Broiler production', img: '/media/house-2.webp', cat: 'Dressed chicken', interest: 'poultry_products', text: 'Broiler farming and meat chicken production, prepared fresh from the farm, frozen and packaged under strictly hygienic conditions.' },
  { icon: Bird, id: 'layer', title: 'Layer production', img: '/media/layers.webp', cat: '', interest: 'poultry_products', text: 'Layer poultry farming and day-to-day poultry farm operations.' },
  { icon: Egg, id: 'egg', title: 'Egg production', img: '', cat: 'Eggs', interest: 'egg_supply', text: 'Egg supply and product information, with enquiries welcome for both retail and bulk quantities where applicable.' },
  { icon: Wheat, id: 'feed', title: 'Poultry feed', img: '', cat: 'Poultry feed', interest: 'poultry_feed', text: 'Poultry feed information, feed categories and product enquiries.' },
]

export default function Poultry() {
  usePageMeta('Poultry and Agriculture', 'Broiler and layer poultry farming, eggs, dressed chicken and poultry feed from Streams Poultry and Agriculture, Ghana.')
  const { settings: s } = useSettings()
  const { data, loading } = useTable('products')
  const items = data.filter((p) => p.division === 'poultry')
  return (
    <>
      <PageHero eyebrow="Division 3" title="Streams Poultry and Agriculture" intro="Broiler and layer poultry farming, egg production, hygienically packaged chicken and poultry feed, from farm to customer." image="/media/house-1.webp">
        <Link to="/contact?interest=poultry_products" className="btn btn-primary">Poultry enquiry</Link>
        <Link to="/contact?interest=egg_supply" className="btn btn-ghost-light">Egg supply</Link>
      </PageHero>
      <Section>
        <Heading eyebrow="What we produce" title="From the farm" />
        <div className="space-y-10">
          {blocks.map((b, i) => {
            const list = b.cat ? items.filter((p) => p.category === b.cat) : []
            return (
              <div key={b.id} id={b.id} className={`grid items-center gap-8 md:grid-cols-2 ${i % 2 ? 'md:[&>*:first-child]:order-2' : ''}`}>
                {b.img ? <img loading="lazy" src={b.img} alt={b.title} className="h-80 w-full rounded-2xl object-cover shadow-lg" />
                  : <div className="flex h-80 items-center justify-center rounded-2xl bg-gradient-to-br from-navy to-navy-light text-white"><b.icon size={72} strokeWidth={1.2} /></div>}
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand-red text-white"><b.icon size={22} /></div>
                  <h3 className="mt-4 text-2xl font-extrabold">{b.title}</h3>
                  <p className="mt-3 text-lg text-slate-600">{b.text}</p>
                  {b.cat && !loading && !list.length && <p className="mt-3 rounded-lg bg-mist px-4 py-3 text-sm text-slate-600">Product information is being added. Please enquire for current availability.</p>}
                  <Link to={`/contact?interest=${b.interest}`} className="btn btn-navy mt-5">Enquire</Link>
                </div>
              </div>
            )
          })}
        </div>
      </Section>
      <Section tone="mist">
        <Heading eyebrow="Poultry products" title="Stream’s Farms products" intro="Freshly prepared from the farm and frozen for consumption. Packaged under strictly hygienic condition." />
        {loading ? <Spinner /> : items.length ? <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
          : <Empty title="Products being added" text="Please contact us for current poultry products." />}
        <p className="mt-6 text-sm text-slate-600">Orders and enquiries: <a className="font-semibold text-navy" href={`tel:${s.phone.replace(/[^+\d]/g, '')}`}>{s.phone}</a>{s.phone_secondary && <> · <a className="font-semibold text-navy" href={`tel:${s.phone_secondary.replace(/[^+\d]/g, '')}`}>{s.phone_secondary}</a></>}</p>
      </Section>
      <Section>
        <Heading eyebrow="On the farm" title="See our operation" />
        <div className="mb-6 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {['house-1', 'house-2', 'house-3', 'house-4', 'chicks-1', 'chicks-2'].map((n) => <img key={n} loading="lazy" src={`/media/${n}.webp`} alt={n.startsWith('chicks') ? 'Young chicks on the farm' : 'Birds in the poultry house'} className="h-48 w-full rounded-2xl object-cover shadow md:h-64" />)}
        </div>
        <div className="grid gap-5 sm:grid-cols-3 lg:grid-cols-5">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n} className="overflow-hidden rounded-2xl bg-black shadow">
              <video controls preload="none" playsInline poster={`/media/farm-${n}.jpg`} className="aspect-[9/16] w-full bg-black object-contain"><source src={`/media/farm-${n}.mp4`} type="video/mp4" /></video>
            </div>
          ))}
        </div>
      </Section>
      <Section tone="mist"><div className="mx-auto max-w-3xl"><Heading center eyebrow="Enquiries" title="Poultry, eggs and feed" /><EnquiryForm defaultInterest="poultry_products" /></div></Section>
    </>
  )
}
