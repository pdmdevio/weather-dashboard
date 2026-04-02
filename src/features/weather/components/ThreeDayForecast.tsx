import { format } from 'date-fns'

import type { WeatherSnapshot } from '../types'
import styles from './ThreeDayForecast.module.css'

interface ThreeDayForecastProps {
  snapshot: WeatherSnapshot
}

export function ThreeDayForecast({ snapshot }: ThreeDayForecastProps) {
  return (
    <section className={styles.section} aria-label="3-day forecast">
      <h3 className={styles.title}>3-Day Forecast</h3>

      <div className={styles.grid}>
        {snapshot.forecast.slice(0, 3).map((day) => (
          <article className={styles.card} key={day.date.toISOString()}>
            <p className={styles.dayLabel}>{format(day.date, 'EEE, MMM d')}</p>
            <p className={styles.temperatureRange}>
              <span className={styles.maxTemp}>{Math.round(day.maxTempC)} C</span>
              <span className={styles.separator}>/</span>
              <span className={styles.minTemp}>{Math.round(day.minTempC)} C</span>
            </p>
            <p className={styles.condition}>{day.condition ?? 'Condition unavailable'}</p>
            <p className={styles.precipitation}>Rain chance: {formatPercent(day.precipitationChancePct)}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function formatPercent(value: number | null): string {
  if (value === null) {
    return 'N/A'
  }

  return `${Math.round(value)}%`
}
