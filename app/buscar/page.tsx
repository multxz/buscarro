'use client'

import { useState, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Grid3X3, List, ArrowUpDown } from 'lucide-react'
import { Header } from '@/components/layout/header'
import { Footer } from '@/components/layout/footer'
import { SearchBar } from '@/components/search/search-bar'
import { SearchFilters } from '@/components/search/search-filters'
import { VehicleCard } from '@/components/vehicle/vehicle-card'
import { VehicleCardCompact } from '@/components/vehicle/vehicle-card-compact'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { vehicles } from '@/lib/mock-data'
import type { SearchFilters as SearchFiltersType } from '@/lib/types'

function SearchPageContent() {
  const searchParams = useSearchParams()
  const initialQuery = searchParams.get('q') || ''
  const initialBrand = searchParams.get('brand') || undefined

  const [filters, setFilters] = useState<SearchFiltersType>({
    query: initialQuery,
    brand: initialBrand,
    sortBy: 'recent',
  })
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const filteredVehicles = useMemo(() => {
    let result = [...vehicles]

    // Filter by query
    if (filters.query) {
      const query = filters.query.toLowerCase()
      result = result.filter(
        (v) =>
          v.title.toLowerCase().includes(query) ||
          v.brand.toLowerCase().includes(query) ||
          v.model.toLowerCase().includes(query)
      )
    }

    // Filter by brand
    if (filters.brand) {
      result = result.filter((v) => v.brand === filters.brand)
    }

    // Filter by price
    if (filters.priceMin) {
      result = result.filter((v) => v.price >= filters.priceMin!)
    }
    if (filters.priceMax) {
      result = result.filter((v) => v.price <= filters.priceMax!)
    }

    // Filter by year
    if (filters.yearMin) {
      result = result.filter((v) => v.year >= filters.yearMin!)
    }
    if (filters.yearMax) {
      result = result.filter((v) => v.year <= filters.yearMax!)
    }

    // Filter by mileage
    if (filters.mileageMax) {
      result = result.filter((v) => v.mileage <= filters.mileageMax!)
    }

    // Filter by fuel
    if (filters.fuel && filters.fuel.length > 0) {
      result = result.filter((v) => filters.fuel!.includes(v.fuel))
    }

    // Filter by transmission
    if (filters.transmission && filters.transmission.length > 0) {
      result = result.filter((v) => filters.transmission!.includes(v.transmission))
    }

    // Filter by body type
    if (filters.bodyType && filters.bodyType.length > 0) {
      result = result.filter((v) => filters.bodyType!.includes(v.bodyType))
    }

    // Filter by state
    if (filters.state) {
      result = result.filter((v) => v.location.state === filters.state)
    }

    // Filter by sources
    if (filters.sources && filters.sources.length > 0) {
      result = result.filter((v) => filters.sources!.includes(v.source))
    }

    // Filter by extras
    if (filters.isNew) {
      result = result.filter((v) => v.isNew)
    }
    if (filters.hasIpvaPaid) {
      result = result.filter((v) => v.hasIpvaPaid)
    }
    if (filters.hasWarranty) {
      result = result.filter((v) => v.hasWarranty)
    }
    if (filters.acceptsExchange) {
      result = result.filter((v) => v.acceptsExchange)
    }

    // Sort
    switch (filters.sortBy) {
      case 'price_asc':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price_desc':
        result.sort((a, b) => b.price - a.price)
        break
      case 'year_desc':
        result.sort((a, b) => b.year - a.year)
        break
      case 'mileage_asc':
        result.sort((a, b) => a.mileage - b.mileage)
        break
      case 'recent':
      default:
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
    }

    return result
  }, [filters])

  const handleSearch = (query: string) => {
    setFilters((prev) => ({ ...prev, query }))
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Search Header */}
        <div className="bg-card border-b border-border py-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SearchBar variant="compact" onSearch={handleSearch} />
          </div>
        </div>

        {/* Results Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex gap-8">
            {/* Filters Sidebar */}
            <SearchFilters
              filters={filters}
              onFiltersChange={setFilters}
              totalResults={filteredVehicles.length}
            />

            {/* Results */}
            <div className="flex-1 min-w-0">
              {/* Results Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h1 className="text-2xl font-bold text-foreground">
                    {filters.query || filters.brand
                      ? `Resultados para "${filters.query || filters.brand}"`
                      : 'Todos os veículos'}
                  </h1>
                  <p className="text-muted-foreground">
                    {filteredVehicles.length} veículos encontrados
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  {/* Sort */}
                  <Select
                    value={filters.sortBy || 'recent'}
                    onValueChange={(value) =>
                      setFilters((prev) => ({
                        ...prev,
                        sortBy: value as SearchFiltersType['sortBy'],
                      }))
                    }
                  >
                    <SelectTrigger className="w-48">
                      <ArrowUpDown className="w-4 h-4 mr-2" />
                      <SelectValue placeholder="Ordenar por" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="recent">Mais recentes</SelectItem>
                      <SelectItem value="price_asc">Menor preço</SelectItem>
                      <SelectItem value="price_desc">Maior preço</SelectItem>
                      <SelectItem value="year_desc">Mais novos</SelectItem>
                      <SelectItem value="mileage_asc">Menor km</SelectItem>
                    </SelectContent>
                  </Select>

                  {/* View Mode */}
                  <div className="hidden md:flex items-center border border-border rounded-lg overflow-hidden">
                    <Button
                      variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                      size="icon"
                      className="rounded-none"
                      onClick={() => setViewMode('grid')}
                    >
                      <Grid3X3 className="w-4 h-4" />
                    </Button>
                    <Button
                      variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                      size="icon"
                      className="rounded-none"
                      onClick={() => setViewMode('list')}
                    >
                      <List className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>

              {/* Results Grid/List */}
              {filteredVehicles.length > 0 ? (
                <motion.div
                  key={viewMode}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                  className={
                    viewMode === 'grid'
                      ? 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6'
                      : 'flex flex-col gap-4'
                  }
                >
                  {filteredVehicles.map((vehicle, index) =>
                    viewMode === 'grid' ? (
                      <VehicleCard
                        key={vehicle.id}
                        vehicle={vehicle}
                        index={index}
                      />
                    ) : (
                      <VehicleCardCompact
                        key={vehicle.id}
                        vehicle={vehicle}
                        index={index}
                      />
                    )
                  )}
                </motion.div>
              ) : (
                <div className="text-center py-16">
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
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <h2 className="text-xl font-bold text-foreground mb-2">
                    Nenhum veículo encontrado
                  </h2>
                  <p className="text-muted-foreground mb-6">
                    Tente ajustar os filtros ou buscar por outro termo.
                  </p>
                  <Button
                    variant="outline"
                    onClick={() =>
                      setFilters({ query: '', sortBy: 'recent' })
                    }
                  >
                    Limpar filtros
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <SearchPageContent />
    </Suspense>
  )
}
