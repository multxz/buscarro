export type FuelType = 'Flex' | 'Gasolina' | 'Etanol' | 'Diesel' | 'Elétrico' | 'Híbrido'
export type TransmissionType = 'Manual' | 'Automático' | 'CVT' | 'Automatizado'
export type BodyType = 'Sedan' | 'Hatch' | 'SUV' | 'Picape' | 'Coupé' | 'Conversível' | 'Van' | 'Minivan'

export type Source = 'webmotors' | 'icarros' | 'mobiauto' | 'olx' | 'mercadolivre'

export interface Vehicle {
  id: string
  title: string
  brand: string
  model: string
  version: string
  year: number
  yearModel: number
  price: number
  mileage: number
  fuel: FuelType
  transmission: TransmissionType
  bodyType: BodyType
  color: string
  doors: number
  engineSize: string
  power: string
  images: string[]
  source: Source
  sourceUrl: string
  location: {
    city: string
    state: string
  }
  seller: {
    name: string
    type: 'particular' | 'loja'
    phone?: string
    whatsapp?: string
  }
  features: string[]
  description: string
  createdAt: string
  updatedAt: string
  isNew: boolean
  hasIpvaPaid: boolean
  hasWarranty: boolean
  acceptsExchange: boolean
  licensePlateEnding?: number
}

export interface SearchFilters {
  query?: string
  brand?: string
  model?: string
  yearMin?: number
  yearMax?: number
  priceMin?: number
  priceMax?: number
  mileageMax?: number
  fuel?: FuelType[]
  transmission?: TransmissionType[]
  bodyType?: BodyType[]
  state?: string
  city?: string
  sources?: Source[]
  isNew?: boolean
  hasIpvaPaid?: boolean
  hasWarranty?: boolean
  acceptsExchange?: boolean
  sortBy?: 'price_asc' | 'price_desc' | 'year_desc' | 'mileage_asc' | 'recent'
}

export interface PriceHistory {
  date: string
  price: number
}

export interface Brand {
  id: string
  name: string
  logo: string
  models: Model[]
}

export interface Model {
  id: string
  name: string
  brandId: string
}

export interface SearchSuggestion {
  type: 'brand' | 'model' | 'query'
  value: string
  label: string
  count?: number
}
