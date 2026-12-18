import { useEffect, useState } from 'react'
import { Play, X } from 'lucide-react'
import { usePageMeta, useTable } from '../lib/hooks'
import { Empty, PageHero, Section, Spinner } from '../components/ui'
import type { GalleryItem } from '../lib/types'

export default function Gallery() {
  usePageMeta('Gallery', 'Photos and videos from Streams Medic and Supply, our poultry farm and our products.')
  const { data, loading } = useTable('gallery')
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState<GalleryItem | null>(null)
  const cats = ['All', ...new Set(data.map((g) => g.category))]
  const shown = data.filter((g) => cat === 'All' || g.category === cat)
  useEffect(() => { const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null); window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [])
  return (
    <>
      <PageHero eyebrow="Gallery" title="Photos and videos" intro="A look at our farm, our products and the people behind Streams Medic and Supply." />
      <Section>
        <div className="mb-8 flex flex-wrap gap-2">{cats.map((c) => <button key={c} onClick={() => setCat(c)} className={`rounded-full px-4 py-2 text-sm font-semibold ${cat === c ? 'bg-navy text-white' : 'bg-mist text-navy hover:bg-slate-200'}`}>{c}</button>)}</div>
        {loading ? <Spinner /> : shown.length ? (
          <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
            {shown.map((g) => (
              <button key={g.id} onClick={() => setOpen(g)} className="group relative block w-full overflow-hidden rounded-xl bg-mist text-left break-inside-avoid" aria-label={`Open ${g.caption}`}>
                <img loading="lazy" src={g.media_type === 'video' ? g.poster_url : g.url} alt={g.caption} className="w-full transition duration-500 group-hover:scale-105" />
                {g.media_type === 'video' && <span className="absolute inset-0 flex items-center justify-center bg-black/30"><span className="rounded-full bg-brand-red p-4 text-white"><Play fill="currentColor" size={22} /></span></span>}
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-xs font-medium text-white">{g.caption}</span>
              </button>
            ))}
          </div>
        ) : <Empty title="Nothing here yet" text="Photos and videos will appear here soon." />}
      </Section>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={open.caption} className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4" onClick={() => setOpen(null)}>
          <button className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20" aria-label="Close" onClick={() => setOpen(null)}><X /></button>
          <div className="max-h-full max-w-3xl" onClick={(e) => e.stopPropagation()}>
            {open.media_type === 'video'
              ? <video src={open.url} poster={open.poster_url} controls autoPlay playsInline className="max-h-[85vh] rounded-lg" />
              : <img src={open.url} alt={open.caption} className="max-h-[85vh] rounded-lg object-contain" />}
            <p className="mt-3 text-center text-sm text-white">{open.caption}</p>
          </div>
        </div>
      )}
    </>
  )
}
