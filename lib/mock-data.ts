import type { Vehicle, Brand, Source } from './types'

export const brands: Brand[] = [
  { id: 'chevrolet', name: 'Chevrolet', logo: '/brands/chevrolet.svg', models: [
    { id: 'onix', name: 'Onix', brandId: 'chevrolet' },
    { id: 'tracker', name: 'Tracker', brandId: 'chevrolet' },
    { id: 'cruze', name: 'Cruze', brandId: 'chevrolet' },
    { id: 's10', name: 'S10', brandId: 'chevrolet' },
  ]},
  { id: 'volkswagen', name: 'Volkswagen', logo: '/brands/volkswagen.svg', models: [
    { id: 'polo', name: 'Polo', brandId: 'volkswagen' },
    { id: 't-cross', name: 'T-Cross', brandId: 'volkswagen' },
    { id: 'nivus', name: 'Nivus', brandId: 'volkswagen' },
    { id: 'jetta', name: 'Jetta', brandId: 'volkswagen' },
  ]},
  { id: 'fiat', name: 'Fiat', logo: '/brands/fiat.svg', models: [
    { id: 'argo', name: 'Argo', brandId: 'fiat' },
    { id: 'pulse', name: 'Pulse', brandId: 'fiat' },
    { id: 'strada', name: 'Strada', brandId: 'fiat' },
    { id: 'toro', name: 'Toro', brandId: 'fiat' },
  ]},
  { id: 'toyota', name: 'Toyota', logo: '/brands/toyota.svg', models: [
    { id: 'corolla', name: 'Corolla', brandId: 'toyota' },
    { id: 'corolla-cross', name: 'Corolla Cross', brandId: 'toyota' },
    { id: 'hilux', name: 'Hilux', brandId: 'toyota' },
    { id: 'yaris', name: 'Yaris', brandId: 'toyota' },
  ]},
  { id: 'honda', name: 'Honda', logo: '/brands/honda.svg', models: [
    { id: 'civic', name: 'Civic', brandId: 'honda' },
    { id: 'city', name: 'City', brandId: 'honda' },
    { id: 'hr-v', name: 'HR-V', brandId: 'honda' },
    { id: 'cr-v', name: 'CR-V', brandId: 'honda' },
  ]},
  { id: 'hyundai', name: 'Hyundai', logo: '/brands/hyundai.svg', models: [
    { id: 'hb20', name: 'HB20', brandId: 'hyundai' },
    { id: 'creta', name: 'Creta', brandId: 'hyundai' },
    { id: 'tucson', name: 'Tucson', brandId: 'hyundai' },
  ]},
  { id: 'jeep', name: 'Jeep', logo: '/brands/jeep.svg', models: [
    { id: 'renegade', name: 'Renegade', brandId: 'jeep' },
    { id: 'compass', name: 'Compass', brandId: 'jeep' },
    { id: 'commander', name: 'Commander', brandId: 'jeep' },
  ]},
  { id: 'renault', name: 'Renault', logo: '/brands/renault.svg', models: [
    { id: 'kwid', name: 'Kwid', brandId: 'renault' },
    { id: 'sandero', name: 'Sandero', brandId: 'renault' },
    { id: 'duster', name: 'Duster', brandId: 'renault' },
  ]},
]

export const sources: { id: Source; name: string; logo: string; color: string }[] = [
  { id: 'webmotors', name: 'Webmotors', logo: '/sources/webmotors.svg', color: '#E31937' },
  { id: 'icarros', name: 'iCarros', logo: '/sources/icarros.svg', color: '#00A859' },
  { id: 'mobiauto', name: 'Mobiauto', logo: '/sources/mobiauto.svg', color: '#FF6B00' },
  { id: 'olx', name: 'OLX', logo: '/sources/olx.svg', color: '#6E0AD6' },
  { id: 'mercadolivre', name: 'Mercado Livre', logo: '/sources/mercadolivre.svg', color: '#FFE600' },
]

// Imagens organizadas por tipo de veículo e cor
const vehicleImagesByType: Record<string, Record<string, string[]>> = {
  Hatch: {
    Branco: [
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&auto=format&fit=crop',
    ],
    Preto: [
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&auto=format&fit=crop',
    ],
    Prata: [
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&auto=format&fit=crop',
    ],
    Vermelho: [
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&auto=format&fit=crop',
    ],
    Azul: [
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&auto=format&fit=crop',
    ],
    Cinza: [
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=800&auto=format&fit=crop',
    ],
  },
  Sedan: {
    Branco: [
      'https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1616422285623-13ff0162193c?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&auto=format&fit=crop',
    ],
    Preto: [
      'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523983388277-336a66bf9bcd?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1514316454349-750a7fd3da3a?w=800&auto=format&fit=crop',
    ],
    Prata: [
      'https://images.unsplash.com/photo-1619682817481-e994891cd1f5?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1617814076367-b759c7d7e738?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1600712242805-5f78671b24da?w=800&auto=format&fit=crop',
    ],
    Vermelho: [
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&auto=format&fit=crop',
    ],
    Azul: [
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1493238792000-8113da705763?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&auto=format&fit=crop',
    ],
    Cinza: [
      'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542362567-b07e54358753?w=800&auto=format&fit=crop',
    ],
  },
  SUV: {
    Branco: [
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=800&auto=format&fit=crop',
    ],
    Preto: [
      'https://images.unsplash.com/photo-1606611013016-969c19ba27bb?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1494976388531-d1058494cdd8?w=800&auto=format&fit=crop',
    ],
    Prata: [
      'https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&auto=format&fit=crop',
    ],
    Vermelho: [
      'https://images.unsplash.com/photo-1502877338535-766e1452684a?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop',
    ],
    Azul: [
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1619767886558-efdc259cde1a?w=800&auto=format&fit=crop',
    ],
    Cinza: [
      'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1485291571150-772bcfc10da5?w=800&auto=format&fit=crop',
    ],
  },
  Picape: {
    Branco: [
      'https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1612825173281-9a193378527e?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1558383817-eb7a86f61185?w=800&auto=format&fit=crop',
    ],
    Preto: [
      'https://images.unsplash.com/photo-1605893477799-b99e3b8b93fe?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1565793298595-6a879b1d9492?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&auto=format&fit=crop',
    ],
    Prata: [
      'https://images.unsplash.com/photo-1590362891991-f776e747a588?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&auto=format&fit=crop',
    ],
    Vermelho: [
      'https://images.unsplash.com/photo-1612825173281-9a193378527e?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=800&auto=format&fit=crop',
    ],
    Azul: [
      'https://images.unsplash.com/photo-1558383817-eb7a86f61185?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1580273916550-e323be2ae537?w=800&auto=format&fit=crop',
    ],
    Cinza: [
      'https://images.unsplash.com/photo-1559416523-140ddc3d238c?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?w=800&auto=format&fit=crop',
    ],
  },
}

function getVehicleImages(bodyType: string, color: string, index: number): string[] {
  const typeImages = vehicleImagesByType[bodyType] || vehicleImagesByType['Hatch']
  const colorImages = typeImages[color] || typeImages['Branco']
  // Rotate images based on index to add variety
  const startIdx = index % colorImages.length
  const rotated = [...colorImages.slice(startIdx), ...colorImages.slice(0, startIdx)]
  return rotated
}

const cities = [
  { city: 'São Paulo', state: 'SP' },
  { city: 'Rio de Janeiro', state: 'RJ' },
  { city: 'Belo Horizonte', state: 'MG' },
  { city: 'Curitiba', state: 'PR' },
  { city: 'Porto Alegre', state: 'RS' },
  { city: 'Brasília', state: 'DF' },
  { city: 'Salvador', state: 'BA' },
  { city: 'Recife', state: 'PE' },
  { city: 'Fortaleza', state: 'CE' },
  { city: 'Campinas', state: 'SP' },
]

const features = [
  'Ar condicionado', 'Direção elétrica', 'Vidros elétricos', 'Travas elétricas',
  'Airbag', 'ABS', 'Alarme', 'Som', 'Sensor de estacionamento', 'Câmera de ré',
  'Central multimídia', 'Banco de couro', 'Teto solar', 'Rodas de liga leve',
  'Faróis de neblina', 'Piloto automático', 'Controle de tração', 'Start/Stop',
]

// Deterministic pseudo-random based on index (seeded random)
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9999) * 10000
  return x - Math.floor(x)
}

// Fixed base date for deterministic timestamps
const BASE_DATE = new Date('2025-03-01T12:00:00Z').getTime()

function generateVehicle(index: number): Vehicle {
  const brand = brands[index % brands.length]
  const model = brand.models[index % brand.models.length]
  const year = 2018 + (index % 7)
  const source = sources[index % sources.length]
  const location = cities[index % cities.length]
  const isNew = index % 10 === 0
  const basePrice = 50000 + (index * 3000) + (year - 2018) * 5000
  // Use deterministic "random" variation based on index
  const priceVariation = Math.floor(seededRandom(index) * 20000)
  
  return {
    id: `vehicle-${index + 1}`,
    title: `${brand.name} ${model.name} ${year}`,
    brand: brand.name,
    model: model.name,
    version: index % 2 === 0 ? '1.0 Turbo' : '1.8 16V',
    year: year,
    yearModel: year + (index % 2),
    price: basePrice + priceVariation,
    mileage: isNew ? 0 : 10000 + (index * 5000) % 150000,
    fuel: ['Flex', 'Gasolina', 'Diesel', 'Elétrico', 'Híbrido'][index % 5] as Vehicle['fuel'],
    transmission: index % 3 === 0 ? 'Manual' : 'Automático',
    bodyType: ['Hatch', 'Sedan', 'SUV', 'Picape'][index % 4] as Vehicle['bodyType'],
    color: ['Branco', 'Preto', 'Prata', 'Vermelho', 'Azul', 'Cinza'][index % 6],
    doors: index % 4 === 0 ? 2 : 4,
    engineSize: index % 2 === 0 ? '1.0' : '1.8',
    power: index % 2 === 0 ? '116 cv' : '139 cv',
    images: getVehicleImages(
      ['Hatch', 'Sedan', 'SUV', 'Picape'][index % 4],
      ['Branco', 'Preto', 'Prata', 'Vermelho', 'Azul', 'Cinza'][index % 6],
      index
    ),
    source: source.id,
    sourceUrl: `https://${source.id}.com.br/anuncio/${index}`,
    location: location,
    seller: {
      name: index % 3 === 0 ? 'João Silva' : `Auto ${brand.name} ${location.city}`,
      type: index % 3 === 0 ? 'particular' : 'loja',
      phone: '(11) 99999-9999',
      whatsapp: '5511999999999',
    },
    features: features.slice(0, 8 + (index % 10)),
    description: `Veículo em excelente estado de conservação. ${isNew ? 'Zero quilômetro!' : 'Único dono, sempre revisado em concessionária.'} Documentação em dia, IPVA ${year} pago. Aceito troca por veículo de menor valor.`,
    createdAt: new Date(BASE_DATE - index * 86400000).toISOString(),
    updatedAt: new Date(BASE_DATE - index * 43200000).toISOString(),
    isNew: isNew,
    hasIpvaPaid: index % 2 === 0,
    hasWarranty: index % 4 === 0,
    acceptsExchange: index % 3 !== 0,
    licensePlateEnding: index % 10,
  }
}

export const vehicles: Vehicle[] = Array.from({ length: 50 }, (_, i) => generateVehicle(i))

export const popularSearches = [
  { label: 'SUVs até R$ 100 mil', filters: { bodyType: ['SUV'], priceMax: 100000 } },
  { label: 'Carros automáticos', filters: { transmission: ['Automático'] } },
  { label: 'Híbridos e elétricos', filters: { fuel: ['Elétrico', 'Híbrido'] } },
  { label: 'Picapes 4x4', filters: { bodyType: ['Picape'] } },
  { label: 'Carros 0 km', filters: { isNew: true } },
  { label: 'Até 50 mil km', filters: { mileageMax: 50000 } },
]

export const states = [
  'AC', 'AL', 'AP', 'AM', 'BA', 'CE', 'DF', 'ES', 'GO', 'MA', 'MT', 'MS', 
  'MG', 'PA', 'PB', 'PR', 'PE', 'PI', 'RJ', 'RN', 'RS', 'RO', 'RR', 'SC', 
  'SP', 'SE', 'TO'
]
