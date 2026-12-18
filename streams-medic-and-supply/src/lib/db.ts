import { supabase, hasSupabase } from './supabase'
import {
  DEFAULT_BRANCHES, DEFAULT_CATEGORIES, DEFAULT_GALLERY, DEFAULT_PRODUCTS, DEFAULT_SETTINGS,
} from './defaults'
import type { Enquiry, Settings, TableMap, TableName } from './types'

/**
 * Data layer. With Supabase env vars set it talks to Postgres (RLS-protected).
 * Without them it runs in DEMO mode, storing everything in this browser's localStorage,
 * so the site can be previewed and the admin explored before a backend exists.
 */
export const isDemo = !hasSupabase

const LS = 'streams_demo_v1'
type DemoStore = { [K in TableName]: TableMap[K][] } & { settings: Settings }

function seed(): DemoStore {
  return {
    products: DEFAULT_PRODUCTS, branches: DEFAULT_BRANCHES, gallery: DEFAULT_GALLERY,
    categories: DEFAULT_CATEGORIES, enquiries: [], settings: DEFAULT_SETTINGS,
  }
}
let mem: DemoStore | null = null // fallback when browser storage is unavailable (e.g. sandboxed preview)
function readStore(): DemoStore {
  if (mem) return mem
  try {
    const raw = localStorage.getItem(LS)
    if (raw) return { ...seed(), ...JSON.parse(raw) }
  } catch { /* storage unavailable */ }
  return seed()
}
function writeStore(s: DemoStore) {
  mem = s
  try { localStorage.setItem(LS, JSON.stringify(s)) } catch { /* kept in memory for this session */ }
}

export const newId = () =>
  (typeof crypto !== 'undefined' && 'randomUUID' in crypto) ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)

const ORDER: Record<TableName, { col: string; asc: boolean }> = {
  products: { col: 'sort_order', asc: true },
  branches: { col: 'sort_order', asc: true },
  gallery: { col: 'sort_order', asc: true },
  categories: { col: 'name', asc: true },
  enquiries: { col: 'created_at', asc: false },
}

export async function list<T extends TableName>(table: T, opts: { publishedOnly?: boolean } = {}): Promise<TableMap[T][]> {
  const o = ORDER[table]
  const hasPublished = table === 'products' || table === 'branches' || table === 'gallery'
  if (supabase) {
    let q = supabase.from(table).select('*').order(o.col, { ascending: o.asc })
    if (opts.publishedOnly && hasPublished) q = q.eq('published', true)
    const { data, error } = await q
    if (error) throw new Error(error.message)
    return (data ?? []) as TableMap[T][]
  }
  const rows = [...(readStore()[table] as unknown as Record<string, unknown>[])]
  const filtered = opts.publishedOnly && hasPublished ? rows.filter((r) => r.published) : rows
  filtered.sort((a, b) => {
    const x = a[o.col] as string | number, y = b[o.col] as string | number
    return (x > y ? 1 : x < y ? -1 : 0) * (o.asc ? 1 : -1)
  })
  return filtered as unknown as TableMap[T][]
}

export async function upsert<T extends TableName>(table: T, row: TableMap[T]): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from(table).upsert(row as never)
    if (error) throw new Error(error.message)
    return
  }
  const s = readStore()
  const rows = s[table] as unknown as { id: string }[]
  const i = rows.findIndex((r) => r.id === (row as { id: string }).id)
  if (i >= 0) rows[i] = row as never; else rows.push(row as never)
  writeStore(s)
}

export async function remove(table: TableName, id: string): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from(table).delete().eq('id', id)
    if (error) throw new Error(error.message)
    return
  }
  const s = readStore()
  ;(s as unknown as Record<string, { id: string }[]>)[table] = (s[table] as unknown as { id: string }[]).filter((r) => r.id !== id)
  writeStore(s)
}

export async function getSettings(): Promise<Settings> {
  if (supabase) {
    const { data } = await supabase.from('site_settings').select('data').eq('id', 'company').maybeSingle()
    return { ...DEFAULT_SETTINGS, ...((data?.data as Partial<Settings>) ?? {}) }
  }
  return { ...DEFAULT_SETTINGS, ...readStore().settings }
}

export async function saveSettings(settings: Settings): Promise<void> {
  if (supabase) {
    const { error } = await supabase.from('site_settings').upsert({ id: 'company', data: settings })
    if (error) throw new Error(error.message)
    return
  }
  const s = readStore(); s.settings = settings; writeStore(s)
}

export type NewEnquiry = Pick<Enquiry, 'name' | 'email' | 'phone' | 'organisation' | 'interest' | 'division' | 'message'>

export async function submitEnquiry(e: NewEnquiry): Promise<void> {
  const row = { ...e, id: newId(), created_at: new Date().toISOString(), status: 'new' as const, notes: '' }
  if (supabase) {
    // Anonymous visitors may INSERT enquiries but never read them (see supabase/schema.sql).
    const { error } = await supabase.from('enquiries').insert(row)
    if (error) throw new Error('We could not send your enquiry. Please try again or contact us on WhatsApp.')
    return
  }
  const s = readStore(); s.enquiries.push(row); writeStore(s)
}

/** Resize in the browser so uploads stay light, then store in Supabase Storage (or as a data URL in demo mode). */
async function shrink(file: File, maxDim = 1600): Promise<Blob> {
  if (!file.type.startsWith('image/')) return file
  const bmp = await createImageBitmap(file)
  const scale = Math.min(1, maxDim / Math.max(bmp.width, bmp.height))
  const c = document.createElement('canvas')
  c.width = Math.round(bmp.width * scale); c.height = Math.round(bmp.height * scale)
  c.getContext('2d')!.drawImage(bmp, 0, 0, c.width, c.height)
  return await new Promise((res) => c.toBlob((b) => res(b ?? file), 'image/webp', 0.82))
}

export async function uploadImage(file: File, folder: string): Promise<string> {
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file.')
  if (file.size > 15 * 1024 * 1024) throw new Error('Image is too large (max 15 MB).')
  if (supabase) {
    const blob = await shrink(file)
    const path = `${folder}/${newId()}.webp`
    const { error } = await supabase.storage.from('media').upload(path, blob, { contentType: 'image/webp', cacheControl: '31536000' })
    if (error) throw new Error(error.message)
    return supabase.storage.from('media').getPublicUrl(path).data.publicUrl
  }
  const blob = await shrink(file, 900)
  return await new Promise((res, rej) => {
    const r = new FileReader(); r.onload = () => res(String(r.result)); r.onerror = () => rej(new Error('Could not read file')); r.readAsDataURL(blob)
  })
}

export function resetDemoData() { mem = null; try { localStorage.removeItem(LS) } catch { /* ignore */ } }
