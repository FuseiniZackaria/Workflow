import { Link } from 'react-router-dom'
import { Award, BadgeCheck, HeartHandshake, Lightbulb, ShieldCheck, Sprout, Users } from 'lucide-react'
import { usePageMeta, useSettings } from '../lib/hooks'
import { Heading, Section } from '../components/ui'
import { ContactCta, DivisionCards, Founder } from './shared'

const valueIcons = [ShieldCheck, Award, BadgeCheck, Users, HeartHandshake, Lightbulb, Sprout]

export default function Home() {
  const { settings: s } = useSettings()
  usePageMeta('Connecting Healthcare, Supply and Agriculture', s.description)
  return (
    <>
      <section className="relative isolate overflow-hidden bg-navy text-white">
        <video autoPlay muted loop playsInline preload="auto" poster="/media/farm-3.jpg" aria-hidden="true" className="absolute inset-0 -z-20 h-full w-full object-cover motion-reduce:hidden">
          <source src="/media/farm-3.mp4" type="video/mp4" />
        </video>
        <img src="/media/farm-3.jpg" alt="" aria-hidden="true" className="absolute inset-0 -z-20 hidden h-full w-full object-cover motion-reduce:block" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-dark/95 via-navy/85 to-navy/60" />
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_85%_15%,rgba(229,9,20,0.22),transparent_45%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-8 md:py-32 lg:grid-cols-5">
          <div className="reveal lg:col-span-3">
            <p className="eyebrow !text-red-300">A diversified Ghanaian business</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] !text-white sm:text-5xl lg:text-6xl">Connecting Healthcare, Supply and Agriculture.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-100">Streams Medic and Supply brings together retail drugstores and poultry production under one trusted Ghanaian business.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/divisions" className="btn btn-primary">Explore our divisions</Link>
              <Link to="/contact" className="btn btn-ghost-light">Make an enquiry</Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/20 pt-6 text-center">
              {[['1', 'Parent company'], ['2', 'Business divisions'], ['GH', 'Based in Ghana']].map(([n, l]) => (
                <div key={l}><dt className="font-display text-3xl font-extrabold">{n}</dt><dd className="text-xs uppercase tracking-wider text-blue-200">{l}</dd></div>
              ))}
            </dl>
          </div>
          <div className="reveal hidden lg:col-span-2 lg:block" style={{ animationDelay: '150ms' }}>
            <div className="mx-auto w-fit overflow-hidden rounded-2xl border-4 border-white/30 shadow-2xl">
              <video autoPlay muted loop playsInline preload="auto" poster="/media/farm-3.jpg" aria-label="Video of the Streams poultry farm" className="block h-[30rem] w-auto bg-black">
                <source src="/media/farm-3.mp4" type="video/mp4" />
              </video>
            </div>
            <p className="mt-3 text-center text-xs uppercase tracking-widest text-blue-200">Live from our poultry farm</p>
          </div>
        </div>
      </section>

      <Section>
        <Heading center eyebrow="One company. Two divisions." title="A parent company with two distinct businesses" intro="Each division has its own focus and customers, supported by one standard of quality, reliability and professionalism." />
        <DivisionCards />
      </Section>

      <Section tone="mist">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Heading eyebrow="Company overview" title="Who we are" />
            <p className="-mt-6 text-lg leading-relaxed text-slate-600">{s.description}</p>
            <ul className="mt-6 space-y-3 text-slate-700">
              {['Pharmaceutical and healthcare products through our drugstores', 'Multiple retail drugstore branches', 'Broiler and layer poultry, eggs and poultry feed'].map((t) => (
                <li key={t} className="flex items-start gap-3"><BadgeCheck className="mt-0.5 shrink-0 text-brand-red" size={20} />{t}</li>
              ))}
            </ul>
            <Link to="/about" className="btn btn-navy mt-8">Read our story</Link>
          </div>
          <div className="overflow-hidden rounded-2xl bg-black shadow-xl">
            <video controls preload="none" poster="/media/farm-4.jpg" className="mx-auto max-h-[34rem] w-full bg-black" playsInline aria-label="Video of the Streams poultry farm">
              <source src="/media/farm-4.mp4" type="video/mp4" />
            </video>
            <p className="bg-navy px-4 py-2.5 text-sm text-blue-100">From our poultry farm: the broiler house</p>
          </div>
        </div>
      </Section>

      <Founder />

      <Section>
        <Heading center eyebrow="What guides us" title="Our core values" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {s.values.map((v, i) => { const Icon = valueIcons[i % valueIcons.length]; return (
            <div key={v} className="card p-6 transition hover:-translate-y-1 hover:shadow-lg">
              <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-white"><Icon size={22} /></div>
              <h3 className="mt-4 font-bold">{v}</h3>
            </div>) })}
        </div>
      </Section>

      <ContactCta />
    </>
  )
}
