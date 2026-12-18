import { Link } from 'react-router-dom'
import { useTable } from '../lib/hooks'
import { Spinner } from '../components/ui'
import { DIVISION_LABEL } from '../lib/types'
import { Toolbar } from './kit'

export default function Dashboard() {
  const enq = useTable('enquiries', false)
  const prod = useTable('products', false)
  const br = useTable('branches', false)
  const gal = useTable('gallery', false)
  if (enq.loading) return <Spinner />
  const stats = [
    ['New enquiries', enq.data.filter((e) => e.status === 'new').length, '/admin/enquiries'],
    ['Drugstore products', prod.data.filter((p) => p.division === 'drugstores').length, '/admin/drugstore-products'],
    ['Poultry products', prod.data.filter((p) => p.division === 'poultry').length, '/admin/poultry'],
    ['Drugstore branches', br.data.length, '/admin/branches'],
    ['Gallery items', gal.data.length, '/admin/gallery'],
  ] as const
  return (
    <>
      <Toolbar title="Dashboard" />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
        {stats.map(([l, n, to]) => <Link key={l} to={to} className="card p-5 transition hover:shadow-lg"><p className="text-3xl font-extrabold text-navy">{n}</p><p className="mt-1 text-sm text-slate-600">{l}</p></Link>)}
      </div>
      <div className="card mt-8 p-6">
        <h2 className="text-lg font-bold">Latest enquiries</h2>
        {enq.data.length === 0 ? <p className="mt-3 text-slate-500">No enquiries yet.</p> : (
          <ul className="mt-3 divide-y divide-slate-100">
            {enq.data.slice(0, 6).map((e) => <li key={e.id} className="flex flex-wrap items-center justify-between gap-2 py-3 text-sm"><span><strong>{e.name}</strong> · {e.interest}</span><span className="text-slate-500">{DIVISION_LABEL[e.division]} · {new Date(e.created_at).toLocaleDateString()}</span></li>)}
          </ul>
        )}
      </div>
    </>
  )
}
