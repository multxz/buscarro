'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { VehicleCard } from '@/components/vehicle/vehicle-card'
import { vehicles } from '@/lib/mock-data'

export function FeaturedSection() {
  const featuredVehicles = vehicles.slice(0, 6)

  return (
    <section className="py-16 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-8"
        >
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Destaques do momento
            </h2>
            <p className="text-muted-foreground">
              Confira os anúncios mais populares da semana
            </p>
          </div>
          <Link
            href="/buscar"
            className="hidden md:inline-flex items-center gap-1 text-primary font-medium hover:underline"
          >
            Ver todos
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredVehicles.map((vehicle, index) => (
            <VehicleCard key={vehicle.id} vehicle={vehicle} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-8 md:hidden"
        >
          <Link
            href="/buscar"
            className="inline-flex items-center gap-1 text-primary font-medium hover:underline"
          >
            Ver todos os anúncios
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
