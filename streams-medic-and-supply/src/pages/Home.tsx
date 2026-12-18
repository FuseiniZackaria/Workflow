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
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(229,9,20,0.25),transparent_45%),radial-gradient(circle_at_10%_90%,rgba(26,74,163,0.7),transparent_50%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-2">
          <div className="reveal">
            <p className="eyebrow !text-red-300">A diversified Ghanaian business</p>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.1] !text-white sm:text-5xl lg:text-6xl">Connecting Healthcare, Supply and Agriculture.</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-blue-100">Streams Medic and Supply brings together pharmaceutical distribution, retail drugstores, medical supplies and poultry production under one trusted Ghanaian business.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/divisions" className="btn btn-primary">Explore our divisions</Link>
              <Link to="/contact" className="btn btn-ghost-light">Make an enquiry</Link>
            </div>
            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-white/20 pt-6 text-center">
              {[['1', 'Parent company'], ['3', 'Business divisions'], ['GH', 'Based in Ghana']].map(([n, l]) => (
                <div key={l}><dt className="font-display text-3xl font-extrabold">{n}</dt><dd className="text-xs uppercase tracking-wider text-blue-200">{l}</dd></div>
              ))}
            </dl>
          </div>
          <div className="reveal relative hidden lg:block" style={{ animationDelay: '150ms' }}>
            <div className="grid grid-cols-5 gap-4">
              <img src="/media/broilers.webp" alt="Broiler chickens on the Streams farm" className="col-span-3 h-[26rem] w-full rounded-2xl object-cover shadow-2xl" />
              <div className="col-span-2 flex flex-col gap-4">
                <img src="/media/layers.webp" alt="Layer hens feeding" className="h-52 w-full rounded-2xl object-cover shadow-2xl" />
                <div className="flex flex-1 flex-col justify-end rounded-2xl bg-white p-4 text-navy shadow-2xl">
                  <img src="/media/logo.webp" alt="" className="mb-2 h-10 w-auto self-start" />
                  <p className="text-xs font-semibold leading-snug">Pharmaceuticals · Drugstores · Poultry</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Section>
        <Heading center eyebrow="One company. Three divisions." title="A parent company with three distinct businesses" intro="Each division has its own focus and customers, supported by one standard of quality, reliability and professionalism." />
        <DivisionCards />
      </Section>

      <Section tone="mist">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <Heading eyebrow="Company overview" title="Who we are" />
            <p className="-mt-6 text-lg leading-relaxed text-slate-600">{s.description}</p>
            <ul className="mt-6 space-y-3 text-slate-700">
              {['Pharmaceutical wholesale and retail', 'Medical supplies and distribution', 'Multiple retail drugstore branches', 'Broiler and layer poultry, eggs and poultry feed'].map((t) => (
                <li key={t} className="flex items-start gap-3"><BadgeCheck className="mt-0.5 shrink-0 text-brand-red" size={20} />{t}</li>
              ))}
            </ul>
            <Link to="/about" className="btn btn-navy mt-8">Read our story</Link>
          </div>
          <div className="overflow-hidden rounded-2xl bg-black shadow-xl">
            <video controls preload="none" poster="/media/farm-3.jpg" className="mx-auto max-h-[34rem] w-full bg-black" playsInline aria-label="Video of the Streams poultry farm">
              <source src="/media/farm-3.mp4" type="video/mp4" />
            </video>
            <p className="bg-navy px-4 py-2.5 text-sm text-blue-100">From our poultry farm: layers in the grow-out house</p>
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
