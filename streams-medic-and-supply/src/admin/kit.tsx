import { useRef, useState, type ReactNode } from 'react'
import { ImagePlus, Loader2, X } from 'lucide-react'
import { uploadImage } from '../lib/db'

export function Modal({ title, onClose, children }: { title: string; onClose: () => void; children: ReactNode }) {
  return (
    <div role="dialog" aria-modal="true" aria-label={title} className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4">
      <div className="my-8 w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl">
        <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-bold">{title}</h2><button onClick={onClose} aria-label="Close" className="rounded p-1 hover:bg-slate-100"><X /></button></div>
        {children}
      </div>
    </div>
  )
}

export function F({ label, children, hint }: { label: string; children: ReactNode; hint?: string }) {
  return <label className="block"><span className="label">{label}</span>{children}{hint && <span className="mt-1 block text-xs text-slate-500">{hint}</span>}</label>
}

export function ImageField({ value, onChange, folder }: { value: string; onChange: (v: string) => void; folder: string }) {
  const ref = useRef<HTMLInputElement>(null)
  const [busy, setBusy] = useState(false)
  const [err, setErr] = useState('')
  async function pick(file?: File) {
    if (!file) return
    setBusy(true); setErr('')
    try { onChange(await uploadImage(file, folder)) } catch (e) { setErr((e as Error).message) } finally { setBusy(false); if (ref.current) ref.current.value = '' }
  }
  return (
    <div>
      <div className="flex items-center gap-4">
        <div className="flex h-20 w-28 items-center justify-center overflow-hidden rounded-lg border border-dashed border-slate-300 bg-mist">
          {value ? <img src={value} alt="" className="h-full w-full object-cover" /> : <ImagePlus className="text-slate-400" />}
        </div>
        <div className="flex flex-col gap-2">
          <input ref={ref} type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files?.[0])} />
          <button type="button" className="btn btn-outline btn-sm" onClick={() => ref.current?.click()} disabled={busy}>{busy ? <><Loader2 size={14} className="animate-spin" /> Uploading…</> : value ? 'Replace image' : 'Upload image'}</button>
          {value && <button type="button" className="text-left text-xs text-red-600 hover:underline" onClick={() => onChange('')}>Remove image</button>}
        </div>
      </div>
      {err && <p role="alert" className="mt-1 text-xs text-red-600">{err}</p>}
    </div>
  )
}

export function Toolbar({ title, count, action }: { title: string; count?: number; action?: ReactNode }) {
  return <div className="mb-6 flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-extrabold">{title}{count != null && <span className="ml-2 text-base font-medium text-slate-400">({count})</span>}</h1>{action}</div>
}

export function Toast({ msg, kind = 'ok' }: { msg: string; kind?: 'ok' | 'err' }) {
  if (!msg) return null
  return <div role="status" className={`fixed bottom-5 left-1/2 z-[60] -translate-x-1/2 rounded-lg px-5 py-3 text-sm font-semibold text-white shadow-lg ${kind === 'ok' ? 'bg-green-600' : 'bg-red-600'}`}>{msg}</div>
}

export function useToast() {
  const [t, setT] = useState<{ msg: string; kind: 'ok' | 'err' }>({ msg: '', kind: 'ok' })
  const show = (msg: string, kind: 'ok' | 'err' = 'ok') => { setT({ msg, kind }); setTimeout(() => setT({ msg: '', kind }), 3200) }
  return { toast: <Toast {...t} />, show }
}

/** In-page confirm dialog (native confirm() is blocked in some embedded/sandboxed contexts). */
export function ask(message: string): Promise<boolean> {
  return new Promise((resolve) => {
    const wrap = document.createElement('div')
    wrap.setAttribute('role', 'alertdialog'); wrap.setAttribute('aria-modal', 'true')
    wrap.className = 'fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4'
    const box = document.createElement('div')
    box.className = 'w-full max-w-sm rounded-2xl bg-white p-6 shadow-2xl'
    const p = document.createElement('p'); p.className = 'text-slate-800'; p.textContent = message
    const row = document.createElement('div'); row.className = 'mt-5 flex justify-end gap-3'
    const done = (v: boolean) => { wrap.remove(); resolve(v) }
    const no = document.createElement('button'); no.className = 'btn btn-outline'; no.textContent = 'Cancel'; no.onclick = () => done(false)
    const yes = document.createElement('button'); yes.className = 'btn btn-primary'; yes.textContent = 'Confirm'; yes.onclick = () => done(true)
    row.append(no, yes); box.append(p, row); wrap.append(box); document.body.append(wrap); yes.focus()
    wrap.addEventListener('keydown', (e) => { if (e.key === 'Escape') done(false) })
  })
}
