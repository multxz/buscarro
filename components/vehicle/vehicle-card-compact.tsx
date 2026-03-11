'use client'

import Link from 'next/link'
import Image from 'next/image'
import { Heart, Scale, MapPin, Fuel, Calendar, Gauge, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { motion } from 'framer-motion'
import { useFavoritesStore, useCompareStore, useStoreHydration } from '@/lib/store'
import { formatPrice, formatMileage } from '@/lib/format'
import { sources } from '@/lib/mock-data'
import type { Vehicle } from '@/lib/types'

interface VehicleCardCompactProps {
  vehicle: Vehicle
  index?: number
}

export function VehicleCardCompact({ vehicle, index = 0 }: VehicleCardCompactProps) {
  const hydrated = useStoreHydration()
  const { isFavorite, toggleFavorite } = useFavoritesStore()
  const { isInCompare, addToCompare, removeFromCompare, compareList } = useCompareStore()
  
  // Only check store state after hydration to avoid mismatch
  const favorite = hydrated ? isFavorite(vehicle.id) : false
  const inCompare = hydrated ? isInCompare(vehicle.id) : false
  const source = sources.find(s => s.id === vehicle.source)

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    toggleFavorite(vehicle.id)
  }

  const handleCompareClick = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (inCompare) {
      removeFromCompare(vehicle.id)
    } else if (compareList.length < 4) {
      addToCompare(vehicle.id)
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
    >
      <Link href={`/veiculo/${vehicle.id}`} className="block group">
        <article className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-all duration-300 flex">
          {/* Image Container */}
          <div className="relative w-72 shrink-0 overflow-hidden bg-muted">
            <Image
              src={vehicle.images[0]}
              alt={vehicle.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="288px"
            />
            
            {/* Source Badge */}
            <div className="absolute top-3 left-3">
              <Badge 
                variant="secondary" 
                className="bg-card/90 backdrop-blur-sm text-foreground font-medium"
              >
                {source?.name || vehicle.source}
              </Badge>
            </div>

            {/* Tags */}
            <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
              {vehicle.isNew && (
                <Badge className="bg-accent text-accent-foreground font-semibold">
                  0 km
                </Badge>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 p-5 flex flex-col">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-3">
              <div className="min-w-0">
                <h3 className="font-bold text-foreground text-lg leading-tight line-clamp-1 group-hover:text-primary transition-colors">
                  {vehicle.brand} {vehicle.model}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {vehicle.version}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-2xl font-extrabold text-primary">
                  {formatPrice(vehicle.price)}
                </p>
              </div>
            </div>

            {/* Specs */}
            <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                <span>{vehicle.year}/{vehicle.yearModel}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Gauge className="w-4 h-4" />
                <span>{formatMileage(vehicle.mileage)}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Fuel className="w-4 h-4" />
                <span>{vehicle.fuel}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4" />
                <span>{vehicle.location.city}, {vehicle.location.state}</span>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-4">
              {vehicle.hasIpvaPaid && (
                <Badge variant="secondary" className="text-xs">
                  IPVA Pago
                </Badge>
              )}
              {vehicle.hasWarranty && (
                <Badge variant="secondary" className="text-xs">
                  Garantia
                </Badge>
              )}
              {vehicle.acceptsExchange && (
                <Badge variant="secondary" className="text-xs">
                  Aceita troca
                </Badge>
              )}
              <Badge variant="secondary" className="text-xs">
                {vehicle.transmission}
              </Badge>
            </div>

            {/* Footer */}
            <div className="mt-auto pt-4 border-t border-border flex items-center justify-between">
              <span className="text-sm text-muted-foreground">
                {vehicle.seller.type === 'loja' ? vehicle.seller.name : 'Particular'}
              </span>
              
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="icon"
                  className={`w-9 h-9 rounded-full ${
                    inCompare ? 'text-accent bg-accent/10' : 'text-muted-foreground hover:text-foreground'
                  }`}
                  onClick={handleCompareClick}
                  title={inCompare ? 'Remover da comparação' : 'Adicionar à comparação'}
                >
                  <Scale className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className={`w-9 h-9 rounded-full ${
                    favorite ? 'text-red-500 bg-red-50' : 'text-muted-foreground hover:text-foreground'
                  }`}
                  onClick={handleFavoriteClick}
                  title={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
                >
                  <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
                </Button>
                <span className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                  Ver detalhes
                  <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  )
}
