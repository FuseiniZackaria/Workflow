export type Division = 'pharma' | 'drugstores' | 'poultry' | 'general'
export type Availability = 'available' | 'limited' | 'out_of_stock' | 'on_request'
export type EnquiryStatus = 'new' | 'in_progress' | 'resolved' | 'closed'

export interface Settings {
  company_name: string
  tagline: string
  description: string
  mission: string
  vision: string
  values: string[]
  objectives: string[]
  phone: string
  phone_secondary: string
  whatsapp: string // international digits only, e.g. 233542581576
  email: string
  address: string
  registration_note: string
  founder_name: string
  founder_title: string
  founder_bio: string
  founder_photo: string
  facebook: string
  instagram: string
  linkedin: string
  x: string
  tiktok: string
  default_country: string
}

export interface Category { id: string; division: Division; name: string; country_code: string }

export interface Product {
  id: string
  division: 'pharma' | 'poultry'
  category: string
  name: string
  description: string
  image_url: string
  availability: Availability
  published: boolean
  country_code: string
  sort_order: number
}

export interface Branch {
  id: string
  name: string
  address: string
  phone: string
  hours: string
  services: string[]
  image_url: string
  map_query: string // address or "lat,lng" used for Google Maps
  latitude: number | null
  longitude: number | null
  is_placeholder: boolean
  published: boolean
  country_code: string
  sort_order: number
}

export interface GalleryItem {
  id: string
  category: string
  caption: string
  media_type: 'image' | 'video'
  url: string
  poster_url: string
  published: boolean
  sort_order: number
}

export interface Enquiry {
  id: string
  created_at: string
  name: string
  email: string
  phone: string
  organisation: string
  interest: string
  division: Division
  message: string
  status: EnquiryStatus
  notes: string
}

export interface TableMap {
  products: Product
  branches: Branch
  gallery: GalleryItem
  categories: Category
  enquiries: Enquiry
}
export type TableName = keyof TableMap

export const INTEREST_OPTIONS: { value: string; label: string; division: Division }[] = [
  { value: 'pharma_wholesale', label: 'Pharmaceutical wholesale', division: 'pharma' },
  { value: 'medical_supplies', label: 'Medical supplies', division: 'pharma' },
  { value: 'drugstore', label: 'Drugstore enquiries', division: 'drugstores' },
  { value: 'poultry_products', label: 'Poultry products', division: 'poultry' },
  { value: 'egg_supply', label: 'Egg supply', division: 'poultry' },
  { value: 'poultry_feed', label: 'Poultry feed', division: 'poultry' },
  { value: 'general', label: 'General business enquiry', division: 'general' },
]

export const DIVISION_LABEL: Record<Division, string> = {
  pharma: 'Pharmaceuticals & Medical Supplies',
  drugstores: 'Streams Drugstores',
  poultry: 'Poultry & Agriculture',
  general: 'General',
}

export const AVAILABILITY_LABEL: Record<Availability, string> = {
  available: 'Available',
  limited: 'Limited stock',
  out_of_stock: 'Out of stock',
  on_request: 'Available on request',
}
