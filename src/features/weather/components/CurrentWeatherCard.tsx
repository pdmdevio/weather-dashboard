import { format } from 'date-fns'

import type { WeatherSnapshot } from '../types'
import styles from './CurrentWeatherCard.module.css'

interface CurrentWeatherCardProps {
  snapshot: WeatherSnapshot
}

export function CurrentWeatherCard({ snapshot }: CurrentWeatherCardProps) {
  const { location, current } = snapshot

  return (
    <article className={styles.card}>
      <header className={styles.header}>
        <h2 className={styles.city}>{location.name}</h2>
        <p className={styles.meta}>
          {location.country ? `${location.country} - ` : ''}
          Updated {format(current.observedAt, 'PPpp')}
        </p>
      </header>

      <div className={styles.metrics}>
        <div className={styles.metric}>
          <span className={styles.label}>Temperature</span>
          <strong className={styles.value}>{Math.round(current.temperatureC)} C</strong>
        </div>

        <div className={styles.metric}>
          <span className={styles.label}>Feels Like</span>
          <strong className={styles.value}>{formatOptionalNumber(current.feelsLikeC, ' C')}</strong>
        </div>

        <div className={styles.metric}>
          <span className={styles.label}>Humidity</span>
          <strong className={styles.value}>{formatOptionalNumber(current.humidityPct, '%')}</strong>
        </div>

        <div className={styles.metric}>
          <span className={styles.label}>Wind</span>
          <strong className={styles.value}>{formatOptionalNumber(current.windSpeedKph, ' kph')}</strong>
        </div>
      </div>

      {current.condition && <p className={styles.condition}>{current.condition}</p>}
    </article>
  )
}

function formatOptionalNumber(value: number | null, suffix: string): string {
  if (value === null) {
    return 'N/A'
  }

  return `${Math.round(value)}${suffix}`
}
