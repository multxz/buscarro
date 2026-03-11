'use client'

import { motion } from 'framer-motion'
import { SearchBar } from '@/components/search/search-bar'
import { sources, popularSearches } from '@/lib/mock-data'
import Link from 'next/link'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary-light to-background py-16 md:py-24">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headlines */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground mb-4 text-balance">
            Todos os carros,{' '}
            <span className="text-primary">em um só lugar</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
            Buscamos em Webmotors, iCarros, Mobiauto, OLX e muito mais — ao mesmo tempo.
            Compare preços e encontre seu carro ideal.
          </p>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="max-w-4xl mx-auto mb-8"
        >
          <SearchBar variant="hero" />
        </motion.div>

        {/* Popular Searches */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          <span className="text-sm text-muted-foreground">Buscas populares:</span>
          {popularSearches.slice(0, 4).map((search, index) => (
            <Link
              key={index}
              href={`/buscar?q=${encodeURIComponent(search.label)}`}
              className="text-sm px-3 py-1.5 rounded-full bg-card border border-border hover:border-primary hover:text-primary transition-colors"
            >
              {search.label}
            </Link>
          ))}
        </motion.div>

        {/* Source Logos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mb-4">Buscamos em:</p>
          <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
            {sources.map((source) => (
              <div
                key={source.id}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <div 
                  className="w-3 h-3 rounded-full" 
                  style={{ backgroundColor: source.color }}
                />
                <span className="text-sm font-medium">{source.name}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {[
            { value: '500mil+', label: 'Anúncios ativos' },
            { value: '50+', label: 'Marcas' },
            { value: '5', label: 'Plataformas' },
            { value: '27', label: 'Estados' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <p className="text-2xl md:text-3xl font-extrabold text-primary">{stat.value}</p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
