import { useState } from 'react'
import { Download, Trash2 } from 'lucide-react'
import { remove, upsert } from '../lib/db'
import { useAuth } from '../lib/auth'
import { useTable } from '../lib/hooks'
import { DIVISION_LABEL, type Division, type Enquiry, type EnquiryStatus } from '../lib/types'
import { Spinner } from '../components/ui'
import { Toolbar, useToast, ask } from './kit'

const STATUSES: EnquiryStatus[] = ['new', 'in_progress', 'resolved', 'closed']
const label = (s: string) => s.replace('_', ' ').replace(/^\w/, (c) => c.toUpperCase())

export default function EnquiriesAdmin() {
  const { data, loading, reload } = useTable('enquiries', false)
  const { role } = useAuth()
  const [div, setDiv] = useState<'all' | Division>('all')
  const [st, setSt] = useState<'all' | EnquiryStatus>('all')
  const [open, setOpen] = useState<string | null>(null)
  const { toast, show } = useToast()
  const rows = data.filter((e) => (div === 'all' || e.division === div) && (st === 'all' || e.status === st))

  async function patch(e: Enquiry, p: Partial<Enquiry>) {
    try { await upsert('enquiries', { ...e, ...p }); reload() } catch (x) { show((x as Error).message, 'err') }
  }
  async function del(e: Enquiry) {
    if (!(await ask(`Delete the enquiry from ${e.name}?`))) return
    try { await remove('enquiries', e.id); reload(); show('Deleted') } catch (x) { show((x as Error).message, 'err') }
  }
  function exportCsv() {
    const q = (v: string) => `"${v.replace(/"/g, '""')}"`
    const csv = ['Date,Name,Email,Phone,Organisation,Area,Division,Status,Message', ...rows.map((e) => [e.created_at, e.name, e.email, e.phone, e.organisation, e.interest, DIVISION_LABEL[e.division], e.status, e.message].map((v) => q(String(v))).join(','))].join('\n')
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv' })); a.download = 'enquiries.csv'; a.click()
  }
  if (loading) return <Spinner />
  return (
    <>
      <Toolbar title="Enquiries" count={rows.length} action={<button className="btn btn-outline btn-sm" onClick={exportCsv} disabled={!rows.length}><Download size={15} /> Export CSV</button>} />
      <div className="mb-4 flex flex-wrap gap-3">
        <select aria-label="Filter by division" className="input !w-auto" value={div} onChange={(e) => setDiv(e.target.value as 'all' | Division)}><option value="all">All divisions</option>{(Object.keys(DIVISION_LABEL) as Division[]).map((d) => <option key={d} value={d}>{DIVISION_LABEL[d]}</option>)}</select>
        <select aria-label="Filter by status" className="input !w-auto" value={st} onChange={(e) => setSt(e.target.value as 'all' | EnquiryStatus)}><option value="all">All statuses</option>{STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}</select>
      </div>
      <div className="space-y-3">
        {rows.map((e) => (
          <div key={e.id} className="card p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button className="min-w-0 flex-1 text-left" onClick={() => setOpen(open === e.id ? null : e.id)} aria-expanded={open === e.id}>
                <p className="font-bold">{e.name} <span className="font-normal text-slate-500">· {e.interest}</span></p>
                <p className="text-xs text-slate-500">{DIVISION_LABEL[e.division]} · {new Date(e.created_at).toLocaleString()}</p>
              </button>
              <select aria-label={`Status for ${e.name}`} className="input !w-auto !py-1.5" value={e.status} onChange={(ev) => patch(e, { status: ev.target.value as EnquiryStatus })}>{STATUSES.map((s) => <option key={s} value={s}>{label(s)}</option>)}</select>
              {role === 'admin' && <button aria-label="Delete enquiry" className="rounded p-2 text-red-600 hover:bg-red-50" onClick={() => del(e)}><Trash2 size={16} /></button>}
            </div>
            {open === e.id && (
              <div className="mt-4 space-y-3 border-t border-slate-100 pt-4 text-sm">
                <p className="whitespace-pre-wrap">{e.message}</p>
                <p className="text-slate-600"><a className="text-navy underline" href={`mailto:${e.email}`}>{e.email}</a>{e.phone && <> · <a className="text-navy underline" href={`tel:${e.phone}`}>{e.phone}</a></>}{e.organisation && <> · {e.organisation}</>}</p>
                <label className="block"><span className="label">Internal notes</span><textarea rows={2} className="input" defaultValue={e.notes} onBlur={(ev) => ev.target.value !== e.notes && patch(e, { notes: ev.target.value })} /></label>
              </div>
            )}
          </div>
        ))}
        {!rows.length && <p className="card p-8 text-center text-slate-500">No enquiries match.</p>}
      </div>
      {toast}
    </>
  )
}
