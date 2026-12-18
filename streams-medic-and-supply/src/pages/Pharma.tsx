import { Link } from 'react-router-dom'
import { Building2, ClipboardList, Handshake, Package, ShieldAlert, ShoppingBag, Stethoscope } from 'lucide-react'
import { usePageMeta, useTable } from '../lib/hooks'
import { Empty, Heading, PageHero, Section, Spinner } from '../components/ui'
import { ProductCard } from '../components/Cards'
import EnquiryForm from '../components/EnquiryForm'

const offers = [
  [Building2, 'Pharmaceutical wholesale', 'Bulk supply of pharmaceutical products to pharmacies, clinics and healthcare businesses.'],
  [ShoppingBag, 'Pharmaceutical retail', 'Retail pharmaceutical products through our drugstore network.'],
  [Package, 'Medical supplies and consumables', 'Dependable supply of medical consumables and supplies.'],
  [Stethoscope, 'Hospitals, clinics and pharmacies', 'Supply enquiries from hospitals, clinics, pharmacies and other healthcare businesses.'],
  [Handshake, 'Partnerships', 'Business-to-business partnership enquiries are welcome.'],
  [ClipboardList, 'Product catalogue', 'Browse the catalogue and send an enquiry on any product.'],
] as const

export default function Pharma() {
  usePageMeta('Pharmaceuticals and Medical Supplies', 'Pharmaceutical wholesale and retail, medical supplies and consumables from Streams Medic and Supply, Ghana.')
  const { data, loading } = useTable('products')
  const items = data.filter((p) => p.division === 'pharma')
  return (
    <>
      <PageHero eyebrow="Division 1" title="Streams Pharmaceuticals and Medical Supplies" intro="Pharmaceutical distribution, wholesale and retail operations, and medical supplies for healthcare businesses and the public." >
        <Link to="/contact?interest=pharma_wholesale" className="btn btn-primary">Wholesale enquiry</Link>
        <Link to="/contact?interest=medical_supplies" className="btn btn-ghost-light">Medical supplies enquiry</Link>
      </PageHero>
      <Section>
        <Heading eyebrow="What this division does" title="Supplying healthcare, reliably" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {offers.map(([I, t, d]) => <div key={t} className="card p-6 transition hover:-translate-y-1 hover:shadow-lg"><div className="flex h-11 w-11 items-center justify-center rounded-lg bg-navy text-white"><I size={22} /></div><h3 className="mt-4 font-bold">{t}</h3><p className="mt-2 text-sm text-slate-600">{d}</p></div>)}
        </div>
      </Section>
      <Section tone="mist">
        <Heading eyebrow="Product catalogue" title="Pharmaceutical and medical products" intro="Availability is confirmed by our team on enquiry. Prices are not published online." />
        {loading ? <Spinner /> : items.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <ProductCard key={p.id} p={p} />)}</div>
        ) : <Empty title="Catalogue being prepared" text="Our pharmaceutical and medical supplies catalogue is being updated. Contact us for current availability and wholesale or retail supply." cta={{ to: '/contact?interest=pharma_wholesale', label: 'Ask about availability' }} />}
      </Section>
      <Section>
        <div className="flex gap-4 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <ShieldAlert className="mt-1 shrink-0 text-amber-700" size={26} />
          <div>
            <h3 className="text-lg font-bold !text-amber-900">Regulatory notice</h3>
            <p className="mt-2 text-amber-900/90">Pharmaceutical products are regulated in Ghana by the Food and Drugs Authority (FDA) and the Pharmacy Council. This website does not sell medicines online. Prescription-only medicines are supplied only in line with applicable law, and trade supply is subject to verification of the buyer’s authorisation. Enquiries submitted here are requests for information, not orders.</p>
          </div>
        </div>
      </Section>
      <Section tone="mist">
        <div className="mx-auto max-w-3xl"><Heading center eyebrow="Get in touch" title="Wholesale, retail and supply enquiries" /><EnquiryForm defaultInterest="pharma_wholesale" /></div>
      </Section>
    </>
  )
}
