'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Search, MapPin, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { motion, AnimatePresence } from 'framer-motion'
import { brands } from '@/lib/mock-data'
import { useSearchStore } from '@/lib/store'

interface SearchBarProps {
  variant?: 'hero' | 'compact'
  onSearch?: (query: string) => void
}

export function SearchBar({ variant = 'hero', onSearch }: SearchBarProps) {
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [location, setLocation] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [focusedInput, setFocusedInput] = useState<'query' | 'location' | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const { recentSearches, addRecentSearch } = useSearchStore()

  const suggestions = query.length > 0
    ? brands
        .flatMap(brand => [
          { type: 'brand' as const, value: brand.name, label: brand.name },
          ...brand.models.map(model => ({
            type: 'model' as const,
            value: `${brand.name} ${model.name}`,
            label: `${brand.name} ${model.name}`,
          }))
        ])
        .filter(s => s.label.toLowerCase().includes(query.toLowerCase()))
        .slice(0, 6)
    : recentSearches.map(s => ({ type: 'query' as const, value: s, label: s }))

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false)
        setFocusedInput(null)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearch = () => {
    if (query.trim()) {
      addRecentSearch(query.trim())
    }
    const params = new URLSearchParams()
    if (query.trim()) params.set('q', query.trim())
    if (location.trim()) params.set('location', location.trim())
    
    if (onSearch) {
      onSearch(query)
    } else {
      router.push(`/buscar?${params.toString()}`)
    }
  }

  const handleSuggestionClick = (suggestion: { value: string }) => {
    setQuery(suggestion.value)
    setShowSuggestions(false)
    addRecentSearch(suggestion.value)
    const params = new URLSearchParams()
    params.set('q', suggestion.value)
    if (location.trim()) params.set('location', location.trim())
    router.push(`/buscar?${params.toString()}`)
  }

  const isHero = variant === 'hero'

  return (
    <div ref={containerRef} className="relative w-full">
      <div 
        className={`
          flex items-center bg-card rounded-full shadow-lg border border-border
          ${isHero ? 'p-2' : 'p-1'}
          transition-shadow duration-200
          ${focusedInput ? 'shadow-xl ring-2 ring-primary/20' : ''}
        `}
      >
        {/* Search Input */}
        <div className={`flex-1 flex items-center gap-2 ${isHero ? 'px-4' : 'px-3'}`}>
          <Search className={`text-muted-foreground ${isHero ? 'w-5 h-5' : 'w-4 h-4'}`} />
          <Input
            type="text"
            placeholder="Marca, modelo ou palavra-chave"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => {
              setFocusedInput('query')
              setShowSuggestions(true)
            }}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            className={`
              border-0 bg-transparent shadow-none focus-visible:ring-0 
              ${isHero ? 'text-base py-3' : 'text-sm py-2'}
              placeholder:text-muted-foreground
            `}
          />
          {query && (
            <button 
              onClick={() => setQuery('')}
              className="p-1 hover:bg-muted rounded-full transition-colors"
            >
              <X className="w-4 h-4 text-muted-foreground" />
            </button>
          )}
        </div>

        {/* Divider */}
        {isHero && (
          <>
            <div className="w-px h-8 bg-border" />
            
            {/* Location Input */}
            <div className="flex-1 flex items-center gap-2 px-4">
              <MapPin className="w-5 h-5 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Cidade ou estado"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                onFocus={() => setFocusedInput('location')}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                className="border-0 bg-transparent shadow-none focus-visible:ring-0 text-base py-3 placeholder:text-muted-foreground"
              />
              {location && (
                <button 
                  onClick={() => setLocation('')}
                  className="p-1 hover:bg-muted rounded-full transition-colors"
                >
                  <X className="w-4 h-4 text-muted-foreground" />
                </button>
              )}
            </div>
          </>
        )}

        {/* Search Button */}
        <Button 
          onClick={handleSearch}
          size={isHero ? 'lg' : 'default'}
          className={`
            rounded-full bg-primary hover:bg-primary-dark text-primary-foreground font-semibold
            ${isHero ? 'px-8' : 'px-4'}
          `}
        >
          Buscar
        </Button>
      </div>

      {/* Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && focusedInput === 'query' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-card rounded-2xl shadow-xl border border-border overflow-hidden z-50"
          >
            <div className="p-2">
              {query.length === 0 && recentSearches.length > 0 && (
                <p className="px-3 py-2 text-xs font-medium text-muted-foreground uppercase tracking-wide">
                  Buscas recentes
                </p>
              )}
              {suggestions.map((suggestion, index) => (
                <button
                  key={`${suggestion.type}-${suggestion.value}-${index}`}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-muted transition-colors text-left"
                >
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <span className="flex-1">{suggestion.label}</span>
                  {suggestion.type === 'brand' && (
                    <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                      Marca
                    </span>
                  )}
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
