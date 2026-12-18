import { useState, type FormEvent } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { newId, remove, upsert } from '../lib/db'
import { useTable } from '../lib/hooks'
import type { Branch } from '../lib/types'
import { Spinner } from '../components/ui'
import { F, ImageField, Modal, Toolbar, useToast, ask } from './kit'

export default function BranchesAdmin() {
  const { data, loading, reload } = useTable('branches', false)
  const [edit, setEdit] = useState<Branch | null>(null)
  const [services, setServices] = useState('')
  const { toast, show } = useToast()
  const open = (b: Branch) => { setEdit(b); setServices(b.services.join('\n')) }
  const blank = (): Branch => ({ id: newId(), name: '', address: '', phone: '', hours: 'Mon–Sat: 8:00 am – 8:00 pm', services: [], image_url: '', map_query: '', latitude: null, longitude: null, is_placeholder: false, published: true, country_code: 'GH', sort_order: data.length + 1 })
  async function save(e: FormEvent) {
    e.preventDefault(); if (!edit) return
    const row = { ...edit, services: services.split('\n').map((s) => s.trim()).filter(Boolean) }
    try { await upsert('branches', row); setEdit(null); reload(); show('Branch saved') } catch (x) { show((x as Error).message, 'err') }
  }
  async function del(b: Branch) {
    if (!(await ask(`Remove branch "${b.name}"?`))) return
    try { await remove('branches', b.id); reload(); show('Branch removed') } catch (x) { show((x as Error).message, 'err') }
  }
  const num = (v: string) => (v === '' ? null : Number(v))
  if (loading) return <Spinner />
  return (
    <>
      <Toolbar title="Drugstore branches" count={data.length} action={<button className="btn btn-primary" onClick={() => open(blank())}><Plus size={16} /> Add branch</button>} />
      <div className="grid gap-4 md:grid-cols-2">
        {data.map((b) => (
          <div key={b.id} className="card flex gap-4 p-4">
            {b.image_url ? <img src={b.image_url} alt="" className="h-24 w-24 rounded-lg object-cover" /> : <div className="h-24 w-24 shrink-0 rounded-lg bg-mist" />}
            <div className="min-w-0 flex-1"><p className="truncate font-bold">{b.name}</p><p className="truncate text-sm text-slate-600">{b.address}</p><p className="text-xs text-slate-500">{b.published ? 'Published' : 'Hidden'}{b.is_placeholder && ' · Placeholder'}</p></div>
            <div className="flex flex-col"><button aria-label={`Edit ${b.name}`} className="rounded p-2 hover:bg-mist" onClick={() => open(b)}><Pencil size={16} /></button><button aria-label={`Delete ${b.name}`} className="rounded p-2 text-red-600 hover:bg-red-50" onClick={() => del(b)}><Trash2 size={16} /></button></div>
          </div>
        ))}
        {!data.length && <p className="text-slate-500">No branches yet.</p>}
      </div>
      {edit && (
        <Modal title="Branch details" onClose={() => setEdit(null)}>
          <form onSubmit={save} className="space-y-4">
            <F label="Branch name"><input required className="input" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value, is_placeholder: false })} /></F>
            <F label="Address"><input required className="input" value={edit.address} onChange={(e) => setEdit({ ...edit, address: e.target.value, is_placeholder: false })} /></F>
            <div className="grid gap-4 md:grid-cols-2">
              <F label="Phone number"><input className="input" value={edit.phone} onChange={(e) => setEdit({ ...edit, phone: e.target.value })} /></F>
              <F label="Country code"><input className="input" maxLength={2} value={edit.country_code} onChange={(e) => setEdit({ ...edit, country_code: e.target.value.toUpperCase() })} /></F>
            </div>
            <F label="Opening hours" hint="Use a new line for different days."><textarea rows={3} className="input" value={edit.hours} onChange={(e) => setEdit({ ...edit, hours: e.target.value })} /></F>
            <F label="Services available" hint="One per line."><textarea rows={4} className="input" value={services} onChange={(e) => setServices(e.target.value)} /></F>
            <F label="Map location" hint="A searchable place or address for Google Maps (optional if you give coordinates)."><input className="input" value={edit.map_query} onChange={(e) => setEdit({ ...edit, map_query: e.target.value })} /></F>
            <div className="grid gap-4 md:grid-cols-2">
              <F label="Latitude (optional)"><input type="number" step="any" className="input" value={edit.latitude ?? ''} onChange={(e) => setEdit({ ...edit, latitude: num(e.target.value) })} /></F>
              <F label="Longitude (optional)"><input type="number" step="any" className="input" value={edit.longitude ?? ''} onChange={(e) => setEdit({ ...edit, longitude: num(e.target.value) })} /></F>
            </div>
            <F label="Branch photograph"><ImageField folder="branches" value={edit.image_url} onChange={(v) => setEdit({ ...edit, image_url: v })} /></F>
            <label className="flex items-center gap-2 text-sm font-medium"><input type="checkbox" checked={edit.published} onChange={(e) => setEdit({ ...edit, published: e.target.checked })} /> Published on website</label>
            <div className="flex justify-end gap-3"><button type="button" className="btn btn-outline" onClick={() => setEdit(null)}>Cancel</button><button className="btn btn-primary">Save branch</button></div>
          </form>
        </Modal>
      )}
      {toast}
    </>
  )
}
