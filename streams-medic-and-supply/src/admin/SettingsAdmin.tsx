import { useEffect, useState, type ReactNode } from 'react'
import { saveSettings } from '../lib/db'
import { useSettings } from '../lib/hooks'
import { useTable } from '../lib/hooks'
import type { Settings } from '../lib/types'
import { ImageField, F, Toolbar, useToast } from './kit'

const Sec = ({ title, children }: { title: string; children: ReactNode }) => <section className="card space-y-4 p-6"><h2 className="text-lg font-bold">{title}</h2>{children}</section>
const lines = (s: string) => s.split('\n').map((x) => x.trim()).filter(Boolean)

export default function SettingsAdmin() {
  const { settings, reload } = useSettings()
  const gallery = useTable('gallery', false)
  const [s, setS] = useState<Settings>(settings)
  const [busy, setBusy] = useState(false)
  const { toast, show } = useToast()
  useEffect(() => setS(settings), [settings])
  const t = (k: keyof Settings) => ({ className: 'input', value: s[k] as string, onChange: (e: { target: { value: string } }) => setS({ ...s, [k]: e.target.value }) })
  async function save() {
    setBusy(true)
    try { await saveSettings(s); reload(); show('Saved. The website now shows your changes.') } catch (e) { show((e as Error).message, 'err') } finally { setBusy(false) }
  }
  const portraits = gallery.data.filter((g) => g.media_type === 'image' && g.category.toLowerCase() === 'people')
  return (
    <>
      <Toolbar title="Company & content" action={<button className="btn btn-primary" onClick={save} disabled={busy}>{busy ? 'Saving…' : 'Save all changes'}</button>} />
      <div className="max-w-3xl space-y-6">
        <Sec title="Company">
          <F label="Company name"><input {...t('company_name')} /></F>
          <F label="Tagline"><input {...t('tagline')} /></F>
          <F label="Company description"><textarea rows={4} {...t('description')} /></F>
          <F label="Mission"><textarea rows={3} {...t('mission')} /></F>
          <F label="Vision"><textarea rows={2} {...t('vision')} /></F>
          <F label="Core values" hint="One per line."><textarea rows={7} className="input" value={s.values.join('\n')} onChange={(e) => setS({ ...s, values: lines(e.target.value) })} /></F>
          <F label="Business objectives" hint="One per line."><textarea rows={5} className="input" value={s.objectives.join('\n')} onChange={(e) => setS({ ...s, objectives: lines(e.target.value) })} /></F>
          <F label="Registration / licence note" hint="Shown in the footer. Leave empty until you have confirmed details to publish."><input {...t('registration_note')} /></F>
        </Sec>
        <Sec title="Contact details">
          <div className="grid gap-4 md:grid-cols-2">
            <F label="Main phone"><input {...t('phone')} /></F>
            <F label="Second phone"><input {...t('phone_secondary')} /></F>
            <F label="WhatsApp number" hint="Digits only with country code, e.g. 233542581576"><input {...t('whatsapp')} /></F>
            <F label="Email"><input type="email" {...t('email')} /></F>
          </div>
          <F label="Head office address"><input {...t('address')} /></F>
          <div className="grid gap-4 md:grid-cols-2">
            {(['facebook', 'instagram', 'linkedin', 'x', 'tiktok'] as const).map((k) => <F key={k} label={`${k[0].toUpperCase()}${k.slice(1)} URL`}><input placeholder="https://…" {...t(k)} /></F>)}
          </div>
        </Sec>
        <Sec title="Founder profile">
          <F label="Name"><input {...t('founder_name')} /></F>
          <F label="Position"><input {...t('founder_title')} /></F>
          <F label="Biography" hint="Only include details you have confirmed."><textarea rows={4} {...t('founder_bio')} /></F>
          <F label="Portrait"><ImageField value={s.founder_photo} onChange={(v) => setS({ ...s, founder_photo: v })} folder="founder" /></F>
          {portraits.length > 0 && (
            <div><p className="label">Or choose from photos already in the gallery</p>
              <div className="flex flex-wrap gap-2">{portraits.map((g) => <button type="button" key={g.id} onClick={() => setS({ ...s, founder_photo: g.url })} className={`h-20 w-16 overflow-hidden rounded-lg ring-2 ${s.founder_photo === g.url ? 'ring-brand-red' : 'ring-transparent hover:ring-slate-300'}`}><img src={g.url} alt="" className="h-full w-full object-cover" /></button>)}</div>
            </div>)}
        </Sec>
      </div>
      {toast}
    </>
  )
}
