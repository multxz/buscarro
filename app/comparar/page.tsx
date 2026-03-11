'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import {
  X,
  Plus,
  Heart,
  ExternalLink,
  Calendar,
  Gauge,
  Fuel,
  Settings,
  Palette,
  Car,
  Zap,
  MapPin,
  Check,
  Minus,
} from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { vehicles, sources } from '@/lib/mock-data'
import { useCompareStore, useFavoritesStore } from '@/lib/store'
import { formatPrice, formatMileage } from '@/lib/format'

export default function ComparePage() {
  const { compareList, removeFromCompare, clearCompare } = useCompareStore()
  const { isFavorite, toggleFavorite } = useFavoritesStore()

  const compareVehicles = useMemo(() => {
    return compareList
      .map((id) => vehicles.find((v) => v.id === id))
      .filter(Boolean) as typeof vehicles
  }, [compareList])

  const specs = [
    { key: 'price', label: 'Preço', icon: null, format: (v: typeof vehicles[0]) => formatPrice(v.price) },
    { key: 'year', label: 'Ano', icon: Calendar, format: (v: typeof vehicles[0]) => `${v.year}/${v.yearModel}` },
    { key: 'mileage', label: 'Quilometragem', icon: Gauge, format: (v: typeof vehicles[0]) => formatMileage(v.mileage) },
    { key: 'fuel', label: 'Combustível', icon: Fuel, format: (v: typeof vehicles[0]) => v.fuel },
    { key: 'transmission', label: 'Câmbio', icon: Settings, format: (v: typeof vehicles[0]) => v.transmission },
    { key: 'bodyType', label: 'Carroceria', icon: Car, format: (v: typeof vehicles[0]) => v.bodyType },
    { key: 'color', label: 'Cor', icon: Palette, format: (v: typeof vehicles[0]) => v.color },
    { key: 'power', label: 'Potência', icon: Zap, format: (v: typeof vehicles[0]) => v.power },
    { key: 'engineSize', label: 'Motor', icon: Settings, format: (v: typeof vehicles[0]) => v.engineSize },
    { key: 'doors', label: 'Portas', icon: Car, format: (v: typeof vehicles[0]) => `${v.doors} portas` },
    { key: 'location', label: 'Localização', icon: MapPin, format: (v: typeof vehicles[0]) => `${v.location.city}, ${v.location.state}` },
  ]

  const extras = [
    { key: 'isNew', label: '0 km' },
    { key: 'hasIpvaPaid', label: 'IPVA Pago' },
    { key: 'hasWarranty', label: 'Garantia' },
    { key: 'acceptsExchange', label: 'Aceita troca' },
  ]

  // Get all unique features
  const allFeatures = useMemo(() => {
    const features = new Set<string>()
    compareVehicles.forEach((v) => v.features.forEach((f) => features.add(f)))
    return Array.from(features).sort()
  }, [compareVehicles])

  // Find the best value for numeric comparisons
  const getBestValue = (key: string) => {
    if (compareVehicles.length < 2) return null
    
    const values = compareVehicles.map((v) => {
      switch (key) {
        case 'price':
          return v.price
        case 'mileage':
          return v.mileage
        case 'year':
          return v.year
        default:
          return null
      }
    })

    if (values.some((v) => v === null)) return null

    switch (key) {
      case 'price':
      case 'mileage':
        return Math.min(...(values as number[]))
      case 'year':
        return Math.max(...(values as number[]))
      default:
        return null
    }
  }

  const isBestValue = (vehicle: typeof vehicles[0], key: string) => {
    const best = getBestValue(key)
    if (best === null) return false

    switch (key) {
      case 'price':
        return vehicle.price === best
      case 'mileage':
        return vehicle.mileage === best
      case 'year':
        return vehicle.year === best
      default:
        return false
    }
  }

  if (compareList.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center px-4">
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <svg
                className="w-12 h-12 text-muted-foreground"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Nenhum veículo para comparar
            </h1>
            <p className="text-muted-foreground mb-6 max-w-md">
              Adicione até 4 veículos para comparar especificações, preços e recursos lado a lado.
            </p>
            <Button asChild>
              <Link href="/buscar">Buscar veículos</Link>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                Comparar veículos
              </h1>
              <p className="text-muted-foreground">
                {compareVehicles.length} de 4 veículos selecionados
              </p>
            </div>
            {compareVehicles.length > 0 && (
              <Button variant="outline" onClick={clearCompare}>
                Limpar todos
              </Button>
            )}
          </div>

          {/* Comparison Table */}
          <div className="overflow-x-auto pb-4">
            <div className="min-w-[768px]">
              {/* Vehicle Cards Row */}
              <div className="grid gap-4 mb-6" style={{ gridTemplateColumns: `repeat(${Math.min(compareVehicles.length + 1, 5)}, minmax(200px, 1fr))` }}>
                {/* Empty first cell */}
                <div />
                
                {/* Vehicle Cards */}
                {compareVehicles.map((vehicle, index) => {
                  const source = sources.find((s) => s.id === vehicle.source)
                  const favorite = isFavorite(vehicle.id)

                  return (
                    <motion.div
                      key={vehicle.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="bg-card rounded-2xl border border-border overflow-hidden shadow-sm"
                    >
                      {/* Image */}
                      <div className="relative aspect-[16/10] bg-muted">
                        <Image
                          src={vehicle.images[0]}
                          alt={vehicle.title}
                          fill
                          className="object-cover"
                          sizes="250px"
                        />
                        {/* Remove button */}
                        <button
                          onClick={() => removeFromCompare(vehicle.id)}
                          className="absolute top-2 right-2 w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        {/* Source */}
                        <div className="absolute bottom-2 left-2">
                          <Badge variant="secondary" className="bg-card/90 backdrop-blur-sm text-xs">
                            {source?.name}
                          </Badge>
                        </div>
                      </div>

                      {/* Info */}
                      <div className="p-4">
                        <Link href={`/veiculo/${vehicle.id}`} className="hover:text-primary transition-colors">
                          <h3 className="font-bold text-lg line-clamp-1">
                            {vehicle.brand} {vehicle.model}
                          </h3>
                        </Link>
                        <p className="text-sm text-muted-foreground line-clamp-1">
                          {vehicle.version}
                        </p>
                        <p className="text-xl font-extrabold text-primary mt-2">
                          {formatPrice(vehicle.price)}
                        </p>

                        {/* Actions */}
                        <div className="flex gap-2 mt-4">
                          <Button
                            variant="outline"
                            size="sm"
                            className={`flex-1 ${favorite ? 'text-red-500 border-red-200' : ''}`}
                            onClick={() => toggleFavorite(vehicle.id)}
                          >
                            <Heart className={`w-4 h-4 ${favorite ? 'fill-current' : ''}`} />
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1" asChild>
                            <a href={vehicle.sourceUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4" />
                            </a>
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}

                {/* Add Vehicle Card */}
                {compareVehicles.length < 4 && (
                  <Link
                    href="/buscar"
                    className="bg-muted/50 rounded-2xl border-2 border-dashed border-border hover:border-primary hover:bg-muted transition-colors flex flex-col items-center justify-center min-h-[280px]"
                  >
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mb-3">
                      <Plus className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <p className="font-medium text-muted-foreground">Adicionar veículo</p>
                  </Link>
                )}
              </div>

              {/* Specs Table */}
              <div className="bg-card rounded-2xl border border-border overflow-hidden">
                <table className="w-full">
                  <tbody>
                    {/* Specs */}
                    {specs.map((spec, index) => (
                      <tr
                        key={spec.key}
                        className={index % 2 === 0 ? 'bg-muted/30' : ''}
                      >
                        <td className="px-4 py-3 font-medium text-muted-foreground whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            {spec.icon && <spec.icon className="w-4 h-4" />}
                            {spec.label}
                          </div>
                        </td>
                        {compareVehicles.map((vehicle) => (
                          <td key={vehicle.id} className="px-4 py-3 text-center">
                            <span
                              className={
                                isBestValue(vehicle, spec.key)
                                  ? 'text-accent font-semibold'
                                  : ''
                              }
                            >
                              {spec.format(vehicle)}
                              {isBestValue(vehicle, spec.key) && (
                                <Check className="w-4 h-4 inline ml-1" />
                              )}
                            </span>
                          </td>
                        ))}
                        {compareVehicles.length < 4 && <td />}
                      </tr>
                    ))}

                    {/* Extras */}
                    <tr>
                      <td
                        colSpan={compareVehicles.length + 2}
                        className="px-4 py-3 bg-muted font-semibold"
                      >
                        Diferenciais
                      </td>
                    </tr>
                    {extras.map((extra, index) => (
                      <tr
                        key={extra.key}
                        className={index % 2 === 0 ? 'bg-muted/30' : ''}
                      >
                        <td className="px-4 py-3 font-medium text-muted-foreground">
                          {extra.label}
                        </td>
                        {compareVehicles.map((vehicle) => (
                          <td key={vehicle.id} className="px-4 py-3 text-center">
                            {vehicle[extra.key as keyof typeof vehicle] ? (
                              <Check className="w-5 h-5 text-accent mx-auto" />
                            ) : (
                              <Minus className="w-5 h-5 text-muted-foreground/30 mx-auto" />
                            )}
                          </td>
                        ))}
                        {compareVehicles.length < 4 && <td />}
                      </tr>
                    ))}

                    {/* Features */}
                    <tr>
                      <td
                        colSpan={compareVehicles.length + 2}
                        className="px-4 py-3 bg-muted font-semibold"
                      >
                        Opcionais
                      </td>
                    </tr>
                    {allFeatures.slice(0, 15).map((feature, index) => (
                      <tr
                        key={feature}
                        className={index % 2 === 0 ? 'bg-muted/30' : ''}
                      >
                        <td className="px-4 py-3 font-medium text-muted-foreground">
                          {feature}
                        </td>
                        {compareVehicles.map((vehicle) => (
                          <td key={vehicle.id} className="px-4 py-3 text-center">
                            {vehicle.features.includes(feature) ? (
                              <Check className="w-5 h-5 text-accent mx-auto" />
                            ) : (
                              <Minus className="w-5 h-5 text-muted-foreground/30 mx-auto" />
                            )}
                          </td>
                        ))}
                        {compareVehicles.length < 4 && <td />}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
