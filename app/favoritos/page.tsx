'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Heart, Trash2 } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { VehicleCard } from '@/components/vehicle/vehicle-card'
import { Button } from '@/components/ui/button'
import { vehicles } from '@/lib/mock-data'
import { useFavoritesStore } from '@/lib/store'

export default function FavoritesPage() {
  const { favorites, removeFavorite } = useFavoritesStore()

  const favoriteVehicles = useMemo(() => {
    return favorites
      .map((id) => vehicles.find((v) => v.id === id))
      .filter(Boolean) as typeof vehicles
  }, [favorites])

  const handleClearAll = () => {
    favorites.forEach((id) => removeFavorite(id))
  }

  if (favorites.length === 0) {
    return (
      <div className="min-h-screen flex flex-col bg-background">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center px-4"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
              <Heart className="w-12 h-12 text-muted-foreground" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2">
              Nenhum favorito ainda
            </h1>
            <p className="text-muted-foreground mb-6 max-w-md">
              Salve os veículos que você mais gostou para acessá-los facilmente depois.
            </p>
            <Button asChild>
              <Link href="/buscar">Buscar veículos</Link>
            </Button>
          </motion.div>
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
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-8"
          >
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                Meus favoritos
              </h1>
              <p className="text-muted-foreground">
                {favoriteVehicles.length} veículo{favoriteVehicles.length !== 1 ? 's' : ''} salvo{favoriteVehicles.length !== 1 ? 's' : ''}
              </p>
            </div>
            <Button variant="outline" onClick={handleClearAll}>
              <Trash2 className="w-4 h-4 mr-2" />
              Limpar todos
            </Button>
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteVehicles.map((vehicle, index) => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-12 text-center"
          >
            <p className="text-muted-foreground mb-4">
              Continue explorando para encontrar mais opções
            </p>
            <Button asChild variant="outline">
              <Link href="/buscar">Ver mais veículos</Link>
            </Button>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
