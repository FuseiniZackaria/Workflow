import { useState } from 'react'
import { Plus, Trash2 } from 'lucide-react'
import { newId, remove, upsert } from '../lib/db'
import { useTable } from '../lib/hooks'
import { DIVISION_LABEL } from '../lib/types'
import { Spinner } from '../components/ui'
import { Toolbar, useToast, ask } from './kit'

export default function CategoriesAdmin() {
  const { data, loading, reload } = useTable('categories', false)
  const [name, setName] = useState('')
  const [division, setDivision] = useState<'drugstores' | 'poultry'>('drugstores')
  const { toast, show } = useToast()
  async function add() {
    if (!name.trim()) return
    try { await upsert('categories', { id: newId(), division, name: name.trim(), country_code: 'GH' }); setName(''); reload(); show('Category added') } catch (x) { show((x as Error).message, 'err') }
  }
  async function del(id: string) {
    if (!(await ask('Delete this category? Products keep their current category label.'))) return
    try { await remove('categories', id); reload() } catch (x) { show((x as Error).message, 'err') }
  }
  if (loading) return <Spinner />
  return (
    <>
      <Toolbar title="Product categories" />
      <div className="card mb-6 flex flex-wrap items-end gap-3 p-5">
        <div><label className="label" htmlFor="c-div">Division</label><select id="c-div" className="input" value={division} onChange={(e) => setDivision(e.target.value as 'drugstores' | 'poultry')}><option value="drugstores">{DIVISION_LABEL.drugstores}</option><option value="poultry">{DIVISION_LABEL.poultry}</option></select></div>
        <div className="min-w-48 flex-1"><label className="label" htmlFor="c-name">Category name</label><input id="c-name" className="input" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} /></div>
        <button className="btn btn-primary" onClick={add}><Plus size={16} /> Add</button>
      </div>
      {(['drugstores', 'poultry'] as const).map((d) => (
        <div key={d} className="mb-6"><h2 className="mb-2 font-bold">{DIVISION_LABEL[d]}</h2>
          <div className="flex flex-wrap gap-2">{data.filter((c) => c.division === d).map((c) => <span key={c.id} className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm ring-1 ring-slate-200">{c.name}<button aria-label={`Delete ${c.name}`} onClick={() => del(c.id)} className="text-red-600"><Trash2 size={14} /></button></span>)}</div>
        </div>
      ))}
      {toast}
    </>
  )
}
