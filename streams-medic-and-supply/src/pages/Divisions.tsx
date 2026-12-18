import { usePageMeta } from '../lib/hooks'
import { Heading, PageHero, Section } from '../components/ui'
import { ContactCta, DivisionCards } from './shared'

export default function Divisions() {
  usePageMeta('Our Business Divisions', 'Streams Pharmaceuticals and Medical Supplies, Streams Drugstores, and Streams Poultry and Agriculture.')
  return (
    <>
      <PageHero eyebrow="Our Business Divisions" title="Three divisions. One trusted Ghanaian business." intro="Streams Medic and Supply is the parent company. Each division operates with its own focus, while sharing common standards of quality and reliability." />
      <Section>
        <Heading eyebrow="Choose a division" title="Where can we help you?" />
        <DivisionCards />
      </Section>
      <ContactCta />
    </>
  )
}
