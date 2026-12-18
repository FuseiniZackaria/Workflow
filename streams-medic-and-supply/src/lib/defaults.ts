import type { Branch, Category, GalleryItem, Product, Settings } from './types'

export const DEFAULT_SETTINGS: Settings = {
  company_name: 'Streams Medic and Supply',
  tagline: 'Quality Healthcare. Reliable Supplies. Sustainable Agriculture.',
  description:
    'Streams Medic and Supply is a privately owned Ghanaian business group operating in pharmaceutical distribution, medical supplies, retail drugstores and poultry agriculture, organised as one parent company with three business divisions.',
  mission:
    'To provide reliable pharmaceutical products, quality medical supplies and sustainable agricultural products through efficient operations and customer-focused services.',
  vision: 'To become a trusted diversified business group in Ghana and international markets.',
  values: ['Integrity', 'Quality', 'Reliability', 'Professionalism', 'Customer satisfaction', 'Innovation', 'Sustainable growth'],
  objectives: [
    'Supply healthcare businesses and the public with dependable pharmaceutical and medical products.',
    'Build a well-run network of Streams Drugstores.',
    'Produce and supply hygienically prepared poultry products from our own farm.',
    'Grow steadily, with the structure in place to expand beyond Ghana in future.',
  ],
  phone: '+233 54 258 1576',
  phone_secondary: '+233 59 337 0955',
  whatsapp: '233542581576',
  email: '',
  address: '',
  registration_note: '',
  founder_name: 'Frank Dumenu Senyo',
  founder_title: 'Founder and Chief Executive Officer',
  founder_bio:
    'Frank Dumenu Senyo founded and leads Streams Medic and Supply. As Chief Executive Officer he oversees the direction of the company across healthcare, pharmaceutical distribution, retail pharmacy and agricultural activities.',
  founder_photo: '/media/founder.webp',
  facebook: '',
  instagram: '',
  linkedin: '',
  x: '',
  tiktok: '',
  default_country: 'GH',
}

const id = (p: string, n: number) => `${p}-${n}`

export const DEFAULT_CATEGORIES: Category[] = [
  { id: id('cat', 1), division: 'pharma', name: 'Pharmaceuticals', country_code: 'GH' },
  { id: id('cat', 2), division: 'pharma', name: 'Medical consumables', country_code: 'GH' },
  { id: id('cat', 3), division: 'pharma', name: 'Medical equipment', country_code: 'GH' },
  { id: id('cat', 4), division: 'poultry', name: 'Dressed chicken', country_code: 'GH' },
  { id: id('cat', 5), division: 'poultry', name: 'Eggs', country_code: 'GH' },
  { id: id('cat', 6), division: 'poultry', name: 'Poultry feed', country_code: 'GH' },
]

export const DEFAULT_PRODUCTS: Product[] = [
  {
    id: id('prod', 1), division: 'poultry', category: 'Dressed chicken', name: "Stream's Farms SOFT",
    description: 'Freshly prepared from the farm and frozen for consumption. Packaged under strictly hygienic condition.',
    image_url: '/media/label-soft.webp', availability: 'on_request', published: true, country_code: 'GH', sort_order: 1,
  },
  {
    id: id('prod', 2), division: 'poultry', category: 'Dressed chicken', name: "Stream's Farms HARD",
    description: 'Freshly prepared from the farm and frozen for consumption. Packaged under strictly hygienic condition.',
    image_url: '/media/label-hard.webp', availability: 'on_request', published: true, country_code: 'GH', sort_order: 2,
  },
]

export const DEFAULT_BRANCHES: Branch[] = [
  {
    id: id('branch', 1), name: '[Branch name – to be added]', address: '[Branch address – to be added]',
    phone: '', hours: '[Opening hours – to be added]',
    services: ['[Services – to be added]'], image_url: '', map_query: '', latitude: null, longitude: null,
    is_placeholder: true, published: true, country_code: 'GH', sort_order: 1,
  },
]

export const DEFAULT_GALLERY: GalleryItem[] = [
  { id: id('g', 1), category: 'Poultry farm', caption: 'Layer hens feeding on the farm', media_type: 'image', url: '/media/layers.webp', poster_url: '', published: true, sort_order: 1 },
  { id: id('g', 2), category: 'Poultry farm', caption: 'Broilers in the grow-out house', media_type: 'image', url: '/media/broilers.webp', poster_url: '', published: true, sort_order: 2 },
  { id: id('g', 3), category: 'Poultry farm', caption: 'Farm video: young birds', media_type: 'video', url: '/media/farm-1.mp4', poster_url: '/media/farm-1.jpg', published: true, sort_order: 3 },
  { id: id('g', 4), category: 'Poultry farm', caption: 'Farm video: broilers', media_type: 'video', url: '/media/farm-2.mp4', poster_url: '/media/farm-2.jpg', published: true, sort_order: 4 },
  { id: id('g', 5), category: 'Poultry farm', caption: 'Farm video: layer house', media_type: 'video', url: '/media/farm-3.mp4', poster_url: '/media/farm-3.jpg', published: true, sort_order: 5 },
  { id: id('g', 6), category: 'Products & packaging', caption: "Stream's Farms SOFT label", media_type: 'image', url: '/media/label-soft.webp', poster_url: '', published: true, sort_order: 6 },
  { id: id('g', 7), category: 'Products & packaging', caption: "Stream's Farms HARD label", media_type: 'image', url: '/media/label-hard.webp', poster_url: '', published: true, sort_order: 7 },
  { id: id('g', 8), category: 'People', caption: 'Streams Medic and Supply', media_type: 'image', url: '/media/people-3.webp', poster_url: '', published: true, sort_order: 8 },
  { id: id('g', 9), category: 'People', caption: 'Streams Medic and Supply', media_type: 'image', url: '/media/people-4.webp', poster_url: '', published: true, sort_order: 9 },
  { id: id('g', 10), category: 'People', caption: 'Frank Dumenu Senyo, Founder and CEO, in the pharmacy', media_type: 'image', url: '/media/people-2.webp', poster_url: '', published: true, sort_order: 10 },
  { id: id('g', 11), category: 'People', caption: 'Frank Dumenu Senyo, Founder and CEO', media_type: 'image', url: '/media/people-1.webp', poster_url: '', published: true, sort_order: 11 },
  { id: id('g', 12), category: 'Poultry farm', caption: 'Broiler house: birds feeding', media_type: 'image', url: '/media/house-1.webp', poster_url: '', published: true, sort_order: 12 },
  { id: id('g', 13), category: 'Poultry farm', caption: 'Broiler house: feeders and drinkers', media_type: 'image', url: '/media/house-2.webp', poster_url: '', published: true, sort_order: 13 },
  { id: id('g', 14), category: 'Poultry farm', caption: 'Broiler house: grow-out pen', media_type: 'image', url: '/media/house-3.webp', poster_url: '', published: true, sort_order: 14 },
  { id: id('g', 15), category: 'Poultry farm', caption: 'Farm video: broiler house', media_type: 'video', url: '/media/farm-4.mp4', poster_url: '/media/farm-4.jpg', published: true, sort_order: 15 },
  { id: id('g', 16), category: 'Poultry farm', caption: 'Farm video: feeding time', media_type: 'video', url: '/media/farm-5.mp4', poster_url: '/media/farm-5.jpg', published: true, sort_order: 16 },
  { id: id('g', 17), category: 'People', caption: 'Frank Dumenu Senyo, Founder and CEO', media_type: 'image', url: '/media/founder-2.webp', poster_url: '', published: true, sort_order: 17 },
  { id: id('g', 18), category: 'Poultry farm', caption: 'Broiler house: feeding lines', media_type: 'image', url: '/media/house-4.webp', poster_url: '', published: true, sort_order: 18 },
  { id: id('g', 19), category: 'Poultry farm', caption: 'Young chicks on the farm', media_type: 'image', url: '/media/chicks-1.webp', poster_url: '', published: true, sort_order: 19 },
  { id: id('g', 20), category: 'Poultry farm', caption: 'Young chicks feeding and drinking', media_type: 'image', url: '/media/chicks-2.webp', poster_url: '', published: true, sort_order: 20 },
]
