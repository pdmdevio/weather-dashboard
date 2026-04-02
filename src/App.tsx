import { useState } from 'react'

import styles from './App.module.css'
import { CitySearchForm } from './features/weather/components/CitySearchForm'
import { CurrentWeatherCard } from './features/weather/components/CurrentWeatherCard'
import { useWeatherSnapshotQuery } from './features/weather/query/useWeatherSnapshotQuery'

export function App() {
  const [city, setCity] = useState('')
  const [hasAttemptedSearch, setHasAttemptedSearch] = useState(false)

  const weatherQuery = useWeatherSnapshotQuery(city)

  function handleSearch(nextCity: string) {
    setCity(nextCity)
    setHasAttemptedSearch(true)
  }

  return (
    <main className={styles.page}>
      <section className={styles.panel}>
        <header className={styles.header}>
          <h1 className={styles.title}>Weather Dashboard</h1>
          <p className={styles.subtitle}>Search by city to view current weather conditions.</p>
        </header>

        <CitySearchForm defaultCity={city} onSubmit={handleSearch} isLoading={weatherQuery.isLoading || weatherQuery.isFetching} />

        <section className={styles.resultArea} aria-live="polite">
          {!hasAttemptedSearch && <p className={styles.hint}>Enter a city and press search to load weather data.</p>}

          {hasAttemptedSearch && weatherQuery.isLoading && <p className={styles.hint}>Loading current weather...</p>}

          {hasAttemptedSearch && weatherQuery.isError && (
            <p className={styles.error} role="alert">
              {weatherQuery.error.message}
            </p>
          )}

          {hasAttemptedSearch && !weatherQuery.isLoading && !weatherQuery.isError && !weatherQuery.data && (
            <p className={styles.hint}>No weather data available for that city yet.</p>
          )}

          {weatherQuery.data && <CurrentWeatherCard snapshot={weatherQuery.data} />}
        </section>
      </section>
    </main>
  )
}
