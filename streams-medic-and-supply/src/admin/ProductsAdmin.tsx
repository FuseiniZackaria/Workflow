import { useState, type FormEvent } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { newId, remove, upsert } from '../lib/db'
import { useTable } from '../lib/hooks'
import { AVAILABILITY_LABEL, type Availability, type Product } from '../lib/types'
import { Spinner } from '../components/ui'
import { F, ImageField, Modal, Toolbar, useToast, ask } from './kit'

export default function ProductsAdmin({ division }: { division: 'drugstores' | 'poultry' }) {
  const { data, loading, reload } = useTable('products', false)
  const cats = useTable('categories', false)
  const [edit, setEdit] = useState<Product | null>(null)
  const { toast, show } = useToast()
  const rows = data.filter((p) => p.division === division)
  const catNames = cats.data.filter((c) => c.division === division).map((c) => c.name)
  const blank = (): Product => ({ id: newId(), division, category: catNames[0] ?? '', name: '', description: '', image_url: '', availability: 'on_request', published: true, country_code: 'GH', sort_order: rows.length + 1 })

  async function save(e: FormEvent) {
    e.preventDefault()
    if (!edit) return
    try { await upsert('products', edit); setEdit(null); reload(); show('Product saved') } catch (x) { show((x as Error).message, 'err') }
  }
  async function del(p: Product) {
    if (!(await ask(`Delete "${p.name}"?`))) return
    try { await remove('products', p.id); reload(); show('Product deleted') } catch (x) { show((x as Error).message, 'err') }
  }
  if (loading) return <Spinner />
  return (
    <>
      <Toolbar title={division === 'drugstores' ? 'Drugstore products' : 'Poultry products'} count={rows.length} action={<button className="btn btn-primary" onClick={() => setEdit(blank())}><Plus size={16} /> Add product</button>} />
      {division === 'drugstores' && <p className="mb-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Only list products you have confirmed. Do not add prices or availability you cannot guarantee. Prescription-only medicines must not be offered for online sale.</p>}
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-slate-200 bg-mist text-xs uppercase tracking-wider text-slate-500"><tr><th className="p-3">Product</th><th>Category</th><th>Availability</th><th>Status</th><th /></tr></thead>
          <tbody>
            {rows.map((p) => (
              <tr key={p.id} className="border-b border-slate-100">
                <td className="flex items-center gap-3 p-3">{p.image_url ? <img src={p.image_url} alt="" className="h-10 w-10 rounded object-cover" /> : <span className="h-10 w-10 rounded bg-mist" />}<span className="font-semibold">{p.name}</span></td>
                <td>{p.category}</td><td>{AVAILABILITY_LABEL[p.availability]}</td>
                <td><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${p.published ? 'bg-green-100 text-green-800' : 'bg-slate-200 text-slate-600'}`}>{p.published ? 'Published' : 'Hidden'}</span></td>
                <td className="whitespace-nowrap p-3 text-right"><button aria-label={`Edit ${p.name}`} className="rounded p-2 hover:bg-mist" onClick={() => setEdit(p)}><Pencil size={16} /></button><button aria-label={`Delete ${p.name}`} className="rounded p-2 text-red-600 hover:bg-red-50" onClick={() => del(p)}><Trash2 size={16} /></button></td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={5} className="p-8 text-center text-slate-500">No products yet. Click “Add product”.</td></tr>}
          </tbody>
        </table>
      </div>
      {edit && (
        <Modal title={rows.some((r) => r.id === edit.id) ? 'Edit product' : 'Add product'} onClose={() => setEdit(null)}>
          <form onSubmit={save} className="space-y-4">
            <F label="Product name"><input required className="input" value={edit.name} onChange={(e) => setEdit({ ...edit, name: e.target.value })} /></F>
            <div className="grid gap-4 md:grid-cols-2">
              <F label="Category" hint="Manage the list under Categories.">
                <select className="input" value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value })}>{[...new Set([...catNames, edit.category].filter(Boolean))].map((c) => <option key={c}>{c}</option>)}</select>
              </F>
              <F label="Availability"><select className="input" value={edit.availability} onChange={(e) => setEdit({ ...edit, availability: e.target.value as Availability })}>{Object.entries(AVAILABILITY_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></F>
            </div>
            <F label="Description"><textarea rows={4} className="input" value={edit.description} onChange={(e) => setEdit({ ...edit, description: e.target.value })} /></F>
            <F label="Product image"><ImageField folder="products" value={edit.image_url} onChange={(v) => setEdit({ ...edit, image_url: v })} /></F>
            <div className="grid gap-4 md:grid-cols-3">
              <F label="Country code"><input className="input" maxLength={2} value={edit.country_code} onChange={(e) => setEdit({ ...edit, country_code: e.target.value.toUpperCase() })} /></F>
              <F label="Display order"><input type="number" className="input" value={edit.sort_order} onChange={(e) => setEdit({ ...edit, sort_order: Number(e.target.value) })} /></F>
              <label className="flex items-end gap-2 pb-2.5 text-sm font-medium"><input type="checkbox" checked={edit.published} onChange={(e) => setEdit({ ...edit, published: e.target.checked })} /> Published on website</label>
            </div>
            <div className="flex justify-end gap-3"><button type="button" className="btn btn-outline" onClick={() => setEdit(null)}>Cancel</button><button className="btn btn-primary">Save product</button></div>
          </form>
        </Modal>
      )}
      {toast}
    </>
  )
}
