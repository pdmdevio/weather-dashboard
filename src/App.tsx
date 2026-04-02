import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'

import styles from './App.module.css'
import { FavoritesList } from './features/favorites/components/FavoritesList'
import { useFavoritesStore } from './features/favorites/store/useFavoritesStore'
import { CitySearchForm } from './features/weather/components/CitySearchForm'
import { CurrentWeatherCard } from './features/weather/components/CurrentWeatherCard'
import { ThreeDayForecast } from './features/weather/components/ThreeDayForecast'
import { toUserFacingWeatherErrorMessage } from './features/weather/errors/toUserFacingWeatherErrorMessage'
import { useWeatherSnapshotQuery, weatherQueryKeys } from './features/weather/query/useWeatherSnapshotQuery'

export function App() {
  const queryClient = useQueryClient()
  const selectedCityQuery = useFavoritesStore((state) => state.selectedCityQuery)
  const favorites = useFavoritesStore((state) => state.favorites)
  const addFavoriteFromLocation = useFavoritesStore((state) => state.addFavoriteFromLocation)
  const removeFavorite = useFavoritesStore((state) => state.removeFavorite)
  const selectCity = useFavoritesStore((state) => state.selectCity)
  const isFavorite = useFavoritesStore((state) => state.isFavorite)

  const [hasAttemptedSearch, setHasAttemptedSearch] = useState(false)

  const weatherQuery = useWeatherSnapshotQuery(selectedCityQuery)

  function handleSearch(nextCity: string) {
    selectCity(nextCity)
    setHasAttemptedSearch(true)
  }

  function handleFavoriteSelect(query: string) {
    handleSearch(query)
    void queryClient.invalidateQueries({
      queryKey: weatherQueryKeys.snapshot(query),
    })
  }

  const canAddCurrentCity = weatherQuery.data ? !isFavorite(weatherQuery.data.location) : false

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <header className={styles.header}>
          <h1 className={styles.title}>Weather Dashboard</h1>
          <p className={styles.subtitle}>Search by city to view current weather and 3-day forecast.</p>
        </header>

        <CitySearchForm
          defaultCity={selectedCityQuery}
          onSubmit={handleSearch}
          isLoading={weatherQuery.isLoading || weatherQuery.isFetching}
        />

        <FavoritesList
          favorites={favorites}
          selectedCityQuery={selectedCityQuery}
          onSelect={handleFavoriteSelect}
          onRemove={removeFavorite}
        />

        <section className={styles.resultArea} aria-live="polite">
          {!hasAttemptedSearch && <p className={styles.hint}>Enter a city and press search to load weather data.</p>}

          {hasAttemptedSearch && weatherQuery.isLoading && <p className={styles.hint}>Loading weather data...</p>}

          {hasAttemptedSearch && weatherQuery.isError && (
            <div className={styles.errorBlock} role="alert">
              <p className={styles.error}>{toUserFacingWeatherErrorMessage(weatherQuery.error)}</p>
              <button type="button" className={styles.retryButton} onClick={() => void weatherQuery.refetch()}>
                Retry
              </button>
            </div>
          )}

          {hasAttemptedSearch && !weatherQuery.isLoading && !weatherQuery.isError && !weatherQuery.data && (
            <p className={styles.hint}>No weather and forecast data available for that city yet.</p>
          )}

          {weatherQuery.data && (
            <>
              <CurrentWeatherCard snapshot={weatherQuery.data} />
              <div className={styles.actionsRow}>
                <button
                  type="button"
                  className={styles.favoriteButton}
                  onClick={() => addFavoriteFromLocation(weatherQuery.data.location)}
                  disabled={!canAddCurrentCity}
                >
                  {canAddCurrentCity ? 'Add to favorites' : 'Already in favorites'}
                </button>
              </div>
              <ThreeDayForecast snapshot={weatherQuery.data} />
            </>
          )}
        </section>
      </section>
    </main>
  )
}
