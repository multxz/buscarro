'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown, X, Filter } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { brands, sources, states } from '@/lib/mock-data'
import { formatPrice, getYearRange } from '@/lib/format'
import type { SearchFilters as SearchFiltersType, FuelType, TransmissionType, BodyType } from '@/lib/types'

interface SearchFiltersProps {
  filters: SearchFiltersType
  onFiltersChange: (filters: SearchFiltersType) => void
  totalResults: number
}

const fuelTypes: FuelType[] = ['Flex', 'Gasolina', 'Diesel', 'Elétrico', 'Híbrido']
const transmissionTypes: TransmissionType[] = ['Manual', 'Automático', 'CVT', 'Automatizado']
const bodyTypes: BodyType[] = ['Sedan', 'Hatch', 'SUV', 'Picape', 'Coupé', 'Conversível']

export function SearchFilters({ filters, onFiltersChange, totalResults }: SearchFiltersProps) {
  const [expandedSections, setExpandedSections] = useState<string[]>(['brand', 'price'])
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false)

  const years = getYearRange()

  const toggleSection = (section: string) => {
    setExpandedSections((prev) =>
      prev.includes(section)
        ? prev.filter((s) => s !== section)
        : [...prev, section]
    )
  }

  const updateFilter = <K extends keyof SearchFiltersType>(
    key: K,
    value: SearchFiltersType[K]
  ) => {
    onFiltersChange({ ...filters, [key]: value })
  }

  const toggleArrayFilter = <K extends keyof SearchFiltersType>(
    key: K,
    value: string
  ) => {
    const currentArray = (filters[key] as string[] | undefined) || []
    const newArray = currentArray.includes(value)
      ? currentArray.filter((v) => v !== value)
      : [...currentArray, value]
    onFiltersChange({ ...filters, [key]: newArray.length > 0 ? newArray : undefined })
  }

  const clearFilters = () => {
    onFiltersChange({})
  }

  const activeFiltersCount = Object.values(filters).filter(
    (v) => v !== undefined && (Array.isArray(v) ? v.length > 0 : true)
  ).length

  const FilterSection = ({
    id,
    title,
    children,
  }: {
    id: string
    title: string
    children: React.ReactNode
  }) => {
    const isExpanded = expandedSections.includes(id)
    return (
      <div className="border-b border-border last:border-0">
        <button
          onClick={() => toggleSection(id)}
          className="w-full flex items-center justify-between py-4 text-left"
        >
          <span className="font-semibold text-foreground">{title}</span>
          <ChevronDown
            className={`w-5 h-5 text-muted-foreground transition-transform ${
              isExpanded ? 'rotate-180' : ''
            }`}
          />
        </button>
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="pb-4">{children}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    )
  }

  const FiltersContent = () => (
    <div className="flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-primary" />
          <span className="font-bold text-lg">Filtros</span>
          {activeFiltersCount > 0 && (
            <Badge variant="secondary" className="bg-primary text-primary-foreground">
              {activeFiltersCount}
            </Badge>
          )}
        </div>
        {activeFiltersCount > 0 && (
          <Button variant="ghost" size="sm" onClick={clearFilters}>
            Limpar tudo
          </Button>
        )}
      </div>

      {/* Marca */}
      <FilterSection id="brand" title="Marca">
        <div className="grid grid-cols-2 gap-2">
          {brands.map((brand) => (
            <label
              key={brand.id}
              className="flex items-center gap-2 cursor-pointer"
            >
              <Checkbox
                checked={filters.brand === brand.name}
                onCheckedChange={(checked) =>
                  updateFilter('brand', checked ? brand.name : undefined)
                }
              />
              <span className="text-sm">{brand.name}</span>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Preço */}
      <FilterSection id="price" title="Preço">
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm">
            <span>{formatPrice(filters.priceMin || 0)}</span>
            <span>{formatPrice(filters.priceMax || 500000)}</span>
          </div>
          <Slider
            value={[filters.priceMin || 0, filters.priceMax || 500000]}
            min={0}
            max={500000}
            step={5000}
            onValueChange={([min, max]) => {
              onFiltersChange({
                ...filters,
                priceMin: min > 0 ? min : undefined,
                priceMax: max < 500000 ? max : undefined,
              })
            }}
          />
        </div>
      </FilterSection>

      {/* Ano */}
      <FilterSection id="year" title="Ano">
        <div className="flex items-center gap-2">
          <Select
            value={filters.yearMin?.toString() || ''}
            onValueChange={(v) => updateFilter('yearMin', v ? parseInt(v) : undefined)}
          >
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="De" />
            </SelectTrigger>
            <SelectContent>
              {years.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <span className="text-muted-foreground">até</span>
          <Select
            value={filters.yearMax?.toString() || ''}
            onValueChange={(v) => updateFilter('yearMax', v ? parseInt(v) : undefined)}
          >
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="Até" />
            </SelectTrigger>
            <SelectContent>
              {years.map((year) => (
                <SelectItem key={year} value={year.toString()}>
                  {year}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </FilterSection>

      {/* Quilometragem */}
      <FilterSection id="mileage" title="Quilometragem máxima">
        <div className="space-y-4">
          <div className="text-sm text-right">
            {filters.mileageMax
              ? `Até ${filters.mileageMax.toLocaleString('pt-BR')} km`
              : 'Sem limite'}
          </div>
          <Slider
            value={[filters.mileageMax || 200000]}
            min={0}
            max={200000}
            step={10000}
            onValueChange={([value]) =>
              updateFilter('mileageMax', value < 200000 ? value : undefined)
            }
          />
        </div>
      </FilterSection>

      {/* Combustível */}
      <FilterSection id="fuel" title="Combustível">
        <div className="flex flex-wrap gap-2">
          {fuelTypes.map((fuel) => (
            <button
              key={fuel}
              onClick={() => toggleArrayFilter('fuel', fuel)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                filters.fuel?.includes(fuel)
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card border-border hover:border-primary'
              }`}
            >
              {fuel}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Câmbio */}
      <FilterSection id="transmission" title="Câmbio">
        <div className="flex flex-wrap gap-2">
          {transmissionTypes.map((trans) => (
            <button
              key={trans}
              onClick={() => toggleArrayFilter('transmission', trans)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                filters.transmission?.includes(trans)
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card border-border hover:border-primary'
              }`}
            >
              {trans}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Carroceria */}
      <FilterSection id="bodyType" title="Carroceria">
        <div className="flex flex-wrap gap-2">
          {bodyTypes.map((body) => (
            <button
              key={body}
              onClick={() => toggleArrayFilter('bodyType', body)}
              className={`px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
                filters.bodyType?.includes(body)
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-card border-border hover:border-primary'
              }`}
            >
              {body}
            </button>
          ))}
        </div>
      </FilterSection>

      {/* Localização */}
      <FilterSection id="location" title="Localização">
        <Select
          value={filters.state || ''}
          onValueChange={(v) => updateFilter('state', v || undefined)}
        >
          <SelectTrigger>
            <SelectValue placeholder="Selecione o estado" />
          </SelectTrigger>
          <SelectContent>
            {states.map((state) => (
              <SelectItem key={state} value={state}>
                {state}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </FilterSection>

      {/* Plataformas */}
      <FilterSection id="sources" title="Plataformas">
        <div className="space-y-2">
          {sources.map((source) => (
            <label
              key={source.id}
              className="flex items-center gap-3 cursor-pointer"
            >
              <Checkbox
                checked={filters.sources?.includes(source.id)}
                onCheckedChange={() => toggleArrayFilter('sources', source.id)}
              />
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: source.color }}
                />
                <span className="text-sm">{source.name}</span>
              </div>
            </label>
          ))}
        </div>
      </FilterSection>

      {/* Extras */}
      <FilterSection id="extras" title="Diferenciais">
        <div className="space-y-2">
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={filters.isNew}
              onCheckedChange={(checked) =>
                updateFilter('isNew', checked ? true : undefined)
              }
            />
            <span className="text-sm">Apenas 0 km</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={filters.hasIpvaPaid}
              onCheckedChange={(checked) =>
                updateFilter('hasIpvaPaid', checked ? true : undefined)
              }
            />
            <span className="text-sm">IPVA pago</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={filters.hasWarranty}
              onCheckedChange={(checked) =>
                updateFilter('hasWarranty', checked ? true : undefined)
              }
            />
            <span className="text-sm">Com garantia</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <Checkbox
              checked={filters.acceptsExchange}
              onCheckedChange={(checked) =>
                updateFilter('acceptsExchange', checked ? true : undefined)
              }
            />
            <span className="text-sm">Aceita troca</span>
          </label>
        </div>
      </FilterSection>
    </div>
  )

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden fixed bottom-4 left-4 right-4 z-40">
        <Button
          onClick={() => setMobileFiltersOpen(true)}
          className="w-full rounded-full bg-primary shadow-lg"
        >
          <Filter className="w-4 h-4 mr-2" />
          Filtros
          {activeFiltersCount > 0 && (
            <Badge variant="secondary" className="ml-2 bg-white text-primary">
              {activeFiltersCount}
            </Badge>
          )}
        </Button>
      </div>

      {/* Mobile Filters Modal */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 lg:hidden"
          >
            <div
              className="absolute inset-0 bg-black/50"
              onClick={() => setMobileFiltersOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="absolute left-0 top-0 bottom-0 w-full max-w-sm bg-card overflow-y-auto"
            >
              <div className="sticky top-0 bg-card z-10 p-4 border-b border-border flex items-center justify-between">
                <span className="font-bold text-lg">Filtros</span>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setMobileFiltersOpen(false)}
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
              <div className="p-4">
                <FiltersContent />
              </div>
              <div className="sticky bottom-0 bg-card border-t border-border p-4">
                <Button
                  className="w-full rounded-full"
                  onClick={() => setMobileFiltersOpen(false)}
                >
                  Ver {totalResults} resultados
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Desktop Filters */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-20 bg-card rounded-2xl border border-border p-4 shadow-sm">
          <FiltersContent />
        </div>
      </aside>
    </>
  )
}
