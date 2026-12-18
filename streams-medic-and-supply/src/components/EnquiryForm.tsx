import { useState, type FormEvent } from 'react'
import { CheckCircle2, MessageCircle } from 'lucide-react'
import { submitEnquiry } from '../lib/db'
import { useSettings, waLink } from '../lib/hooks'
import { INTEREST_OPTIONS } from '../lib/types'
import { ErrorNote } from './ui'

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'interest' | 'message', string>>

export default function EnquiryForm({ defaultInterest = '', heading }: { defaultInterest?: string; heading?: string }) {
  const { settings } = useSettings()
  const [f, setF] = useState({ name: '', email: '', phone: '', organisation: '', interest: defaultInterest, message: '', website: '' })
  const [errors, setErrors] = useState<Errors>({})
  const [busy, setBusy] = useState(false)
  const [sent, setSent] = useState(false)
  const [fail, setFail] = useState('')
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value })

  function validate(): Errors {
    const e: Errors = {}
    if (f.name.trim().length < 2) e.name = 'Please enter your name.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
    if (f.phone && !/^[+\d][\d\s()-]{6,}$/.test(f.phone.trim())) e.phone = 'Please enter a valid phone number.'
    if (!f.interest) e.interest = 'Please choose an area of interest.'
    if (f.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).'
    return e
  }

  async function onSubmit(ev: FormEvent) {
    ev.preventDefault()
    setFail('')
    if (f.website) { setSent(true); return } // honeypot: bots fill hidden field
    const e = validate(); setErrors(e)
    if (Object.keys(e).length) return
    setBusy(true)
    try {
      const opt = INTEREST_OPTIONS.find((o) => o.value === f.interest)!
      await submitEnquiry({ name: f.name.trim(), email: f.email.trim(), phone: f.phone.trim(), organisation: f.organisation.trim(), interest: opt.label, division: opt.division, message: f.message.trim() })
      setSent(true)
    } catch (err) { setFail((err as Error).message) } finally { setBusy(false) }
  }

  if (sent) {
    return (
      <div className="card p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto text-green-600" size={44} />
        <h3 className="mt-3 text-xl font-bold">Thank you, your enquiry has been sent.</h3>
        <p className="mt-2 text-slate-600">Our team will get back to you as soon as possible. For a faster response you can also message us on WhatsApp.</p>
        <a className="btn mt-5 bg-[#25D366] text-white hover:opacity-90" target="_blank" rel="noreferrer" href={waLink(settings.whatsapp, `Hello, I just sent an enquiry on your website about: ${INTEREST_OPTIONS.find((o) => o.value === f.interest)?.label ?? 'your services'}.`)}><MessageCircle size={18} /> Continue on WhatsApp</a>
      </div>
    )
  }

  const Field = ({ id, label, err, children }: { id: string; label: string; err?: string; children: React.ReactNode }) => (
    <div><label htmlFor={id} className="label">{label}</label>{children}{err && <p id={`${id}-err`} className="mt-1 text-xs text-red-600">{err}</p>}</div>
  )
  return (
    <form onSubmit={onSubmit} noValidate className="card space-y-4 p-6 md:p-8">
      {heading && <h3 className="text-xl font-bold">{heading}</h3>}
      <div className="grid gap-4 md:grid-cols-2">
        <Field id="e-name" label="Full name *" err={errors.name}><input id="e-name" className="input" autoComplete="name" value={f.name} onChange={set('name')} aria-invalid={!!errors.name} /></Field>
        <Field id="e-email" label="Email address *" err={errors.email}><input id="e-email" type="email" className="input" autoComplete="email" value={f.email} onChange={set('email')} aria-invalid={!!errors.email} /></Field>
        <Field id="e-phone" label="Phone number" err={errors.phone}><input id="e-phone" type="tel" className="input" autoComplete="tel" placeholder="+233 …" value={f.phone} onChange={set('phone')} aria-invalid={!!errors.phone} /></Field>
        <Field id="e-org" label="Business or organisation"><input id="e-org" className="input" autoComplete="organization" value={f.organisation} onChange={set('organisation')} /></Field>
      </div>
      <Field id="e-interest" label="Area of interest *" err={errors.interest}>
        <select id="e-interest" className="input" value={f.interest} onChange={set('interest')} aria-invalid={!!errors.interest}>
          <option value="">Select an option…</option>
          {INTEREST_OPTIONS.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </Field>
      <Field id="e-msg" label="Your enquiry *" err={errors.message}><textarea id="e-msg" rows={5} className="input" value={f.message} onChange={set('message')} aria-invalid={!!errors.message} /></Field>
      <div className="hidden" aria-hidden="true"><label>Website<input tabIndex={-1} autoComplete="off" value={f.website} onChange={set('website')} /></label></div>
      {fail && <ErrorNote message={fail} />}
      <button className="btn btn-primary w-full md:w-auto" disabled={busy}>{busy ? 'Sending…' : 'Send enquiry'}</button>
      <p className="text-xs text-slate-500">We use your details only to respond to your enquiry.</p>
    </form>
  )
}
