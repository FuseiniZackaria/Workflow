import { Compass, Eye, Target } from 'lucide-react'
import { usePageMeta, useSettings } from '../lib/hooks'
import { Heading, PageHero, Section } from '../components/ui'
import { ContactCta, DIVISIONS, Founder } from './shared'
import { Link } from 'react-router-dom'

export default function About() {
  const { settings: s } = useSettings()
  usePageMeta('About Us', 'About Streams Medic and Supply: our mission, vision, values and three business divisions.')
  return (
    <>
      <PageHero eyebrow="About Us" title="A diversified Ghanaian business built for the long term" intro={s.description} image="/media/layers.webp" />
      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {[[Target, 'Our mission', s.mission], [Eye, 'Our vision', s.vision]].map(([Icon, t, body]) => { const I = Icon as typeof Target; return (
            <div key={t as string} className="card p-8"><div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-red text-white"><I size={24} /></div><h2 className="mt-4 text-2xl font-extrabold">{t as string}</h2><p className="mt-3 text-lg leading-relaxed text-slate-600">{body as string}</p></div>) })}
        </div>
      </Section>
      <Section tone="mist">
        <Heading eyebrow="What we do" title="One parent company, three divisions" />
        <div className="grid gap-6 md:grid-cols-3">
          {DIVISIONS.map((d) => (
            <Link key={d.key} to={d.to} className="card p-6 transition hover:-translate-y-1 hover:shadow-lg"><d.icon className="text-brand-red" size={30} /><h3 className="mt-3 text-lg font-bold">{d.name}</h3><p className="mt-2 text-sm text-slate-600">{d.text}</p></Link>
          ))}
        </div>
      </Section>
      <Section>
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <Heading eyebrow="Core values" title="What we stand for" />
            <ul className="-mt-4 flex flex-wrap gap-2.5">{s.values.map((v) => <li key={v} className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white">{v}</li>)}</ul>
          </div>
          <div>
            <Heading eyebrow="Business objectives" title="Where we are heading" />
            <ul className="-mt-4 space-y-3">{s.objectives.map((o) => <li key={o} className="flex gap-3 text-slate-700"><Compass className="mt-0.5 shrink-0 text-brand-red" size={20} />{o}</li>)}</ul>
          </div>
        </div>
      </Section>
      <Founder full />
      <Section>
        <Heading eyebrow="Growth ambitions" title="Rooted in Ghana, built to grow" intro="Streams Medic and Supply currently operates in Ghana. Our long-term ambition is to become a trusted diversified business group in Ghana and, in time, in international markets. The company’s systems are designed so that new regions, branches and product catalogues can be added as the business grows." />
      </Section>
      <ContactCta />
    </>
  )
}
