'use client'

import Link from 'next/link'
import { Heart, Scale, Menu, X, Search } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useFavoritesStore } from '@/lib/store'
import { useCompareStore } from '@/lib/store'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ThemeToggle } from '@/components/theme-toggle'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const favorites = useFavoritesStore((state) => state.favorites)
  const compareList = useCompareStore((state) => state.compareList)

  return (
    <header className="sticky top-0 z-50 bg-card/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="w-6 h-6 text-primary-foreground"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.5 2.8C1.4 11.3 1 12.1 1 13v3c0 .6.4 1 1 1h2" />
                <circle cx="7" cy="17" r="2" />
                <circle cx="17" cy="17" r="2" />
              </svg>
            </div>
            <span className="text-xl font-bold text-foreground">
              Busc<span className="text-primary">arro</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link 
              href="/buscar" 
              className="text-muted-foreground hover:text-foreground transition-colors font-medium"
            >
              Buscar
            </Link>
            <Link 
              href="/favoritos" 
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-medium"
            >
              <Heart className="w-4 h-4" />
              Favoritos
              {favorites.length > 0 && (
                <Badge variant="secondary" className="bg-primary text-primary-foreground text-xs px-2 py-0.5">
                  {favorites.length}
                </Badge>
              )}
            </Link>
            <Link 
              href="/comparar" 
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors font-medium"
            >
              <Scale className="w-4 h-4" />
              Comparar
              {compareList.length > 0 && (
                <Badge variant="secondary" className="bg-accent text-accent-foreground text-xs px-2 py-0.5">
                  {compareList.length}
                </Badge>
              )}
            </Link>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Button asChild variant="ghost" size="sm">
              <Link href="/buscar">
                <Search className="w-4 h-4 mr-2" />
                Busca avançada
              </Link>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <button
              className="p-2 rounded-lg hover:bg-muted transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-border bg-card"
          >
            <nav className="px-4 py-4 flex flex-col gap-2">
              <Link 
                href="/buscar" 
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Search className="w-5 h-5 text-primary" />
                <span className="font-medium">Buscar</span>
              </Link>
              <Link 
                href="/favoritos" 
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Heart className="w-5 h-5 text-primary" />
                <span className="font-medium">Favoritos</span>
                {favorites.length > 0 && (
                  <Badge variant="secondary" className="bg-primary text-primary-foreground ml-auto">
                    {favorites.length}
                  </Badge>
                )}
              </Link>
              <Link 
                href="/comparar" 
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-muted transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                <Scale className="w-5 h-5 text-primary" />
                <span className="font-medium">Comparar</span>
                {compareList.length > 0 && (
                  <Badge variant="secondary" className="bg-accent text-accent-foreground ml-auto">
                    {compareList.length}
                  </Badge>
                )}
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
