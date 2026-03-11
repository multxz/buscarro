'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { brands } from '@/lib/mock-data'
import { ChevronRight } from 'lucide-react'

// Brand icon components
function BrandIcon({ brand }: { brand: string }) {
  const iconClass = "w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors"
  
  // Simple placeholder icons for each brand
  return (
    <div className={iconClass}>
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
        <text x="50%" y="50%" dominantBaseline="middle" textAnchor="middle" fontSize="10" fontWeight="bold">
          {brand.charAt(0)}
        </text>
      </svg>
    </div>
  )
}

export function BrandsSection() {
  return (
    <section className="py-16 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Busque por marca
          </h2>
          <p className="text-muted-foreground">
            Encontre veículos das principais montadoras do mercado
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4"
        >
          {brands.map((brand, index) => (
            <motion.div
              key={brand.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Link
                href={`/buscar?brand=${encodeURIComponent(brand.name)}`}
                className="group flex flex-col items-center gap-3 p-4 rounded-2xl bg-card border border-border hover:border-primary hover:shadow-lg transition-all duration-200"
              >
                <div className="w-16 h-16 rounded-xl bg-muted flex items-center justify-center group-hover:bg-primary-light transition-colors">
                  <BrandIcon brand={brand.name} />
                </div>
                <span className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                  {brand.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-8"
        >
          <Link
            href="/buscar"
            className="inline-flex items-center gap-1 text-primary font-medium hover:underline"
          >
            Ver todas as marcas
            <ChevronRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
