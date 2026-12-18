import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { getSettings, list } from './db'
import { DEFAULT_SETTINGS } from './defaults'
import type { Settings, TableMap, TableName } from './types'

const SettingsCtx = createContext<{ settings: Settings; reload: () => void }>({ settings: DEFAULT_SETTINGS, reload: () => {} })

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS)
  const reload = useCallback(() => { getSettings().then(setSettings).catch(() => {}) }, [])
  useEffect(reload, [reload])
  return <SettingsCtx.Provider value={{ settings, reload }}>{children}</SettingsCtx.Provider>
}
export const useSettings = () => useContext(SettingsCtx)

export function useTable<T extends TableName>(table: T, publishedOnly = true) {
  const [data, setData] = useState<TableMap[T][]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const reload = useCallback(() => {
    setLoading(true)
    list(table, { publishedOnly })
      .then((d) => { setData(d); setError('') })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false))
  }, [table, publishedOnly])
  useEffect(reload, [reload])
  return { data, loading, error, reload }
}

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = `${title} | Streams Medic and Supply`
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}

export const waLink = (digits: string, text = 'Hello Streams Medic and Supply, I would like to make an enquiry.') =>
  `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
export const telLink = (phone: string) => `tel:${phone.replace(/[^+\d]/g, '')}`
