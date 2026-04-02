import { create } from 'zustand'

import type { WeatherLocation } from '../../weather/types'

const STORAGE_KEY = 'weather-dashboard:favorites:v1'

export interface FavoriteCity {
  id: string
  query: string
  name: string
  country: string | null
}

interface PersistedFavoritesState {
  favorites: FavoriteCity[]
  selectedCityQuery: string
}

interface FavoritesStoreState extends PersistedFavoritesState {
  addFavoriteFromLocation: (location: WeatherLocation) => void
  removeFavorite: (favoriteId: string) => void
  selectCity: (query: string) => void
  isFavorite: (location: WeatherLocation) => boolean
}

const initialState = loadPersistedState()

export const useFavoritesStore = create<FavoritesStoreState>((set, get) => ({
  ...initialState,
  addFavoriteFromLocation: (location) => {
    const favorite = mapLocationToFavorite(location)

    set((state) => {
      const alreadyExists = state.favorites.some((entry) => entry.id === favorite.id)
      if (alreadyExists) {
        return state
      }

      const nextState: PersistedFavoritesState = {
        ...state,
        favorites: [favorite, ...state.favorites],
      }
      persistState(nextState)
      return nextState
    })
  },
  removeFavorite: (favoriteId) => {
    set((state) => {
      const nextFavorites = state.favorites.filter((entry) => entry.id !== favoriteId)
      const selectedCityQuery =
        state.selectedCityQuery.trim().toLowerCase() === favoriteId ? '' : state.selectedCityQuery

      const nextState: PersistedFavoritesState = {
        favorites: nextFavorites,
        selectedCityQuery,
      }

      persistState(nextState)
      return nextState
    })
  },
  selectCity: (query) => {
    const normalizedQuery = query.trim()

    set((state) => {
      const nextState: PersistedFavoritesState = {
        ...state,
        selectedCityQuery: normalizedQuery,
      }

      persistState(nextState)
      return nextState
    })
  },
  isFavorite: (location) => {
    const favoriteId = toFavoriteId(location.query)
    return get().favorites.some((entry) => entry.id === favoriteId)
  },
}))

export function resetFavoritesStoreForTests(): void {
  useFavoritesStore.setState({
    favorites: [],
    selectedCityQuery: '',
  })

  persistState({
    favorites: [],
    selectedCityQuery: '',
  })
}

function loadPersistedState(): PersistedFavoritesState {
  if (typeof window === 'undefined') {
    return {
      favorites: [],
      selectedCityQuery: '',
    }
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) {
      return {
        favorites: [],
        selectedCityQuery: '',
      }
    }

    const parsed = JSON.parse(raw) as unknown
    return sanitizePersistedState(parsed)
  } catch {
    return {
      favorites: [],
      selectedCityQuery: '',
    }
  }
}

function sanitizePersistedState(value: unknown): PersistedFavoritesState {
  if (!isRecord(value)) {
    return {
      favorites: [],
      selectedCityQuery: '',
    }
  }

  const favorites = Array.isArray(value.favorites)
    ? value.favorites.filter(isFavoriteCity)
    : []

  return {
    favorites,
    selectedCityQuery: typeof value.selectedCityQuery === 'string' ? value.selectedCityQuery : '',
  }
}

function isFavoriteCity(value: unknown): value is FavoriteCity {
  if (!isRecord(value)) {
    return false
  }

  return (
    typeof value.id === 'string' &&
    typeof value.query === 'string' &&
    typeof value.name === 'string' &&
    (typeof value.country === 'string' || value.country === null)
  )
}

function mapLocationToFavorite(location: WeatherLocation): FavoriteCity {
  const query = location.query.trim()

  return {
    id: toFavoriteId(query),
    query,
    name: location.name,
    country: location.country,
  }
}

function toFavoriteId(value: string): string {
  return value.trim().toLowerCase()
}

function persistState(state: PersistedFavoritesState): void {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch {
    // localStorage can fail in private mode or restricted environments.
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}
