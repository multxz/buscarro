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

interface VehicleCardProps {
  vehicle: Vehicle
  index?: number
}

export function VehicleCard({ vehicle, index = 0 }: VehicleCardProps) {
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
        <article className="bg-card rounded-2xl overflow-hidden border border-border shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
          {/* Image Container */}
          <div className="relative aspect-[16/10] overflow-hidden bg-muted">
            <Image
              src={vehicle.images[0]}
              alt={vehicle.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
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

            {/* Actions */}
            <div className="absolute top-3 right-3 flex items-center gap-2">
              <Button
                variant="secondary"
                size="icon"
                className={`
                  w-9 h-9 rounded-full bg-card/90 backdrop-blur-sm
                  ${inCompare ? 'text-accent bg-accent/10' : 'text-muted-foreground hover:text-foreground'}
                `}
                onClick={handleCompareClick}
                title={inCompare ? 'Remover da comparação' : 'Adicionar à comparação'}
              >
                <Scale className="w-4 h-4" />
              </Button>
              <Button
                variant="secondary"
                size="icon"
                className={`
                  w-9 h-9 rounded-full bg-card/90 backdrop-blur-sm
                  ${favorite ? 'text-red-500 bg-red-50' : 'text-muted-foreground hover:text-foreground'}
                `}
                onClick={handleFavoriteClick}
                title={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              >
                <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
              </Button>
            </div>

            {/* Tags */}
            <div className="absolute bottom-3 left-3 flex flex-wrap gap-1.5">
              {vehicle.isNew && (
                <Badge className="bg-accent text-accent-foreground font-semibold">
                  0 km
                </Badge>
              )}
              {vehicle.hasIpvaPaid && (
                <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm text-xs">
                  IPVA Pago
                </Badge>
              )}
              {vehicle.acceptsExchange && (
                <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm text-xs">
                  Aceita troca
                </Badge>
              )}
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            {/* Title & Price */}
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="min-w-0">
                <h3 className="font-bold text-foreground text-lg leading-tight line-clamp-1 group-hover:text-primary transition-colors">
                  {vehicle.brand} {vehicle.model}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {vehicle.version}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xl font-extrabold text-primary">
                  {formatPrice(vehicle.price)}
                </p>
              </div>
            </div>

            {/* Specs Grid */}
            <div className="grid grid-cols-2 gap-2 mb-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>{vehicle.year}/{vehicle.yearModel}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Gauge className="w-4 h-4" />
                <span>{formatMileage(vehicle.mileage)}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Fuel className="w-4 h-4" />
                <span>{vehicle.fuel}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="w-4 h-4" />
                <span>{vehicle.location.city}, {vehicle.location.state}</span>
              </div>
            </div>

            {/* CTA */}
            <div className="pt-3 border-t border-border flex items-center justify-between">
              <span className="text-xs text-muted-foreground">
                {vehicle.seller.type === 'loja' ? 'Loja' : 'Particular'}
              </span>
              <span className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all">
                Ver detalhes
                <ChevronRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </article>
      </Link>
    </motion.div>
  )
}
