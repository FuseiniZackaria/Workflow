import { useState, type FormEvent } from 'react'
import { Pencil, Plus, Trash2 } from 'lucide-react'
import { newId, remove, upsert } from '../lib/db'
import { useTable } from '../lib/hooks'
import type { GalleryItem } from '../lib/types'
import { Spinner } from '../components/ui'
import { F, ImageField, Modal, Toolbar, useToast, ask } from './kit'

export default function GalleryAdmin() {
  const { data, loading, reload } = useTable('gallery', false)
  const [edit, setEdit] = useState<GalleryItem | null>(null)
  const { toast, show } = useToast()
  const cats = [...new Set(data.map((g) => g.category))]
  const blank = (): GalleryItem => ({ id: newId(), category: cats[0] ?? 'General', caption: '', media_type: 'image', url: '', poster_url: '', published: true, sort_order: data.length + 1 })
  async function save(e: FormEvent) {
    e.preventDefault(); if (!edit) return
    if (!edit.url) { show('Please upload an image first.', 'err'); return }
    try { await upsert('gallery', edit); setEdit(null); reload(); show('Gallery item saved') } catch (x) { show((x as Error).message, 'err') }
  }
  async function del(g: GalleryItem) {
    if (!(await ask('Remove this item from the gallery?'))) return
    try { await remove('gallery', g.id); reload(); show('Removed') } catch (x) { show((x as Error).message, 'err') }
  }
  if (loading) return <Spinner />
  return (
    <>
      <Toolbar title="Gallery" count={data.length} action={<button className="btn btn-primary" onClick={() => setEdit(blank())}><Plus size={16} /> Add image</button>} />
      <p className="mb-4 text-sm text-slate-600">Categories are created simply by typing a new category name on an image. Videos already on the site can be edited here; new videos are added by the developer (they need hosting).</p>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4 xl:grid-cols-6">
        {data.map((g) => (
          <div key={g.id} className="card overflow-hidden">
            <img src={g.media_type === 'video' ? g.poster_url : g.url} alt={g.caption} className="aspect-square w-full object-cover" />
            <div className="p-2.5"><p className="truncate text-xs font-semibold">{g.caption || '(no caption)'}</p><p className="truncate text-[11px] text-slate-500">{g.category}{g.media_type === 'video' && ' · video'}{!g.published && ' · hidden'}</p>
              <div className="mt-1 flex justify-end"><button aria-label="Edit" className="rounded p-1.5 hover:bg-mist" onClick={() => setEdit(g)}><Pencil size={14} /></button><button aria-label="Delete" className="rounded p-1.5 text-red-600 hover:bg-red-50" onClick={() => del(g)}><Trash2 size={14} /></button></div></div>
          </div>
        ))}
      </div>
      {edit && (
        <Modal title="Gallery item" onClose={() => setEdit(null)}>
          <form onSubmit={save} className="space-y-4">
            <F label={edit.media_type === 'video' ? 'Video poster image' : 'Image'}>
              <ImageField folder="gallery" value={edit.media_type === 'video' ? edit.poster_url : edit.url} onChange={(v) => setEdit(edit.media_type === 'video' ? { ...edit, poster_url: v } : { ...edit, url: v })} />
            </F>
            <F label="Caption"><input className="input" value={edit.caption} onChange={(e) => setEdit({ ...edit, caption: e.target.value })} /></F>
            <F label="Category" hint="Pick an existing one or type a new name to create a category.">
              <input list="gal-cats" className="input" value={edit.category} onChange={(e) => setEdit({ ...edit, category: e.target.value })} required /><datalist id="gal-cats">{cats.map((c) => <option key={c} value={c} />)}</datalist>
            </F>
            <div className="grid gap-4 md:grid-cols-2">
              <F label="Display order"><input type="number" className="input" value={edit.sort_order} onChange={(e) => setEdit({ ...edit, sort_order: Number(e.target.value) })} /></F>
              <label className="flex items-end gap-2 pb-2.5 text-sm font-medium"><input type="checkbox" checked={edit.published} onChange={(e) => setEdit({ ...edit, published: e.target.checked })} /> Published on website</label>
            </div>
            <div className="flex justify-end gap-3"><button type="button" className="btn btn-outline" onClick={() => setEdit(null)}>Cancel</button><button className="btn btn-primary">Save</button></div>
          </form>
        </Modal>
      )}
      {toast}
    </>
  )
}
