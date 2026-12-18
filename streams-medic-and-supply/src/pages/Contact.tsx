import { useSearchParams } from 'react-router-dom'
import { MapPin, MessageCircle, Phone, Mail } from 'lucide-react'
import { telLink, usePageMeta, useSettings, waLink } from '../lib/hooks'
import { PageHero, Section } from '../components/ui'
import EnquiryForm from '../components/EnquiryForm'

export default function Contact() {
  usePageMeta('Contact Us', 'Contact Streams Medic and Supply by phone, WhatsApp or enquiry form.')
  const { settings: s } = useSettings()
  const [sp] = useSearchParams()
  const interest = sp.get('interest') ?? ''
  const product = sp.get('product')
  return (
    <>
      <PageHero eyebrow="Contact Us" title="We’d love to hear from you" intro="Choose the enquiry type that fits and our team will respond." />
      <Section>
        <div className="grid gap-10 lg:grid-cols-5">
          <div className="space-y-5 lg:col-span-2" id="whatsapp">
            <a href={waLink(s.whatsapp)} target="_blank" rel="noreferrer" className="card flex items-center gap-4 p-5 transition hover:shadow-lg">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white"><MessageCircle /></span>
              <span><span className="block font-bold text-navy">Chat on WhatsApp</span><span className="text-sm text-slate-600">{s.phone}</span></span>
            </a>
            <div className="card space-y-4 p-6">
              <p className="flex gap-3"><Phone className="mt-0.5 text-brand-red" size={20} /><span><a className="font-semibold text-navy" href={telLink(s.phone)}>{s.phone}</a>{s.phone_secondary && <><br /><a className="font-semibold text-navy" href={telLink(s.phone_secondary)}>{s.phone_secondary}</a></>}</span></p>
              {s.email && <p className="flex gap-3"><Mail className="text-brand-red" size={20} /><a className="font-semibold text-navy" href={`mailto:${s.email}`}>{s.email}</a></p>}
              <p className="flex gap-3"><MapPin className="mt-0.5 text-brand-red" size={20} /><span>{s.address || 'Ghana. Head office address to be added.'}</span></p>
            </div>
            <div className="card p-6"><h3 className="font-bold">Enquiry areas</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600"><li>Pharmaceutical wholesale</li><li>Medical supplies</li><li>Drugstore enquiries</li><li>Poultry products, egg supply and poultry feed</li><li>General business enquiries</li></ul></div>
          </div>
          <div className="lg:col-span-3">
            {product && <p className="mb-4 rounded-lg bg-blue-50 px-4 py-3 text-sm text-navy">Enquiring about: <strong>{product}</strong>. Mention it in your message so we can help faster.</p>}
            <EnquiryForm key={interest} defaultInterest={interest} heading="Send us an enquiry" />
          </div>
        </div>
      </Section>
    </>
  )
}
