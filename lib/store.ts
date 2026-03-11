import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { useState, useEffect } from 'react'
import type { SearchFilters } from './types'

// Hook to handle hydration mismatch for persisted stores
export function useStoreHydration() {
  const [hydrated, setHydrated] = useState(false)
  
  useEffect(() => {
    setHydrated(true)
  }, [])
  
  return hydrated
}

interface FavoritesState {
  favorites: string[]
  addFavorite: (id: string) => void
  removeFavorite: (id: string) => void
  toggleFavorite: (id: string) => void
  isFavorite: (id: string) => boolean
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],
      addFavorite: (id) => set((state) => ({ 
        favorites: [...state.favorites, id] 
      })),
      removeFavorite: (id) => set((state) => ({ 
        favorites: state.favorites.filter((fav) => fav !== id) 
      })),
      toggleFavorite: (id) => {
        const { favorites } = get()
        if (favorites.includes(id)) {
          set({ favorites: favorites.filter((fav) => fav !== id) })
        } else {
          set({ favorites: [...favorites, id] })
        }
      },
      isFavorite: (id) => get().favorites.includes(id),
    }),
    {
      name: 'buscarro-favorites',
    }
  )
)

interface CompareState {
  compareList: string[]
  addToCompare: (id: string) => void
  removeFromCompare: (id: string) => void
  clearCompare: () => void
  isInCompare: (id: string) => boolean
}

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      compareList: [],
      addToCompare: (id) => set((state) => {
        if (state.compareList.length >= 4) return state
        if (state.compareList.includes(id)) return state
        return { compareList: [...state.compareList, id] }
      }),
      removeFromCompare: (id) => set((state) => ({
        compareList: state.compareList.filter((item) => item !== id)
      })),
      clearCompare: () => set({ compareList: [] }),
      isInCompare: (id) => get().compareList.includes(id),
    }),
    {
      name: 'buscarro-compare',
    }
  )
)

interface SearchState {
  filters: SearchFilters
  recentSearches: string[]
  setFilters: (filters: SearchFilters) => void
  updateFilter: <K extends keyof SearchFilters>(key: K, value: SearchFilters[K]) => void
  clearFilters: () => void
  addRecentSearch: (query: string) => void
}

export const useSearchStore = create<SearchState>()(
  persist(
    (set, get) => ({
      filters: {},
      recentSearches: [],
      setFilters: (filters) => set({ filters }),
      updateFilter: (key, value) => set((state) => ({
        filters: { ...state.filters, [key]: value }
      })),
      clearFilters: () => set({ filters: {} }),
      addRecentSearch: (query) => set((state) => {
        const searches = [query, ...state.recentSearches.filter(s => s !== query)].slice(0, 5)
        return { recentSearches: searches }
      }),
    }),
    {
      name: 'buscarro-search',
    }
  )
)

interface RecentlyViewedState {
  recentlyViewed: string[]
  addToRecentlyViewed: (id: string) => void
}

export const useRecentlyViewedStore = create<RecentlyViewedState>()(
  persist(
    (set, get) => ({
      recentlyViewed: [],
      addToRecentlyViewed: (id) => set((state) => {
        const viewed = [id, ...state.recentlyViewed.filter(v => v !== id)].slice(0, 10)
        return { recentlyViewed: viewed }
      }),
    }),
    {
      name: 'buscarro-recently-viewed',
    }
  )
)
