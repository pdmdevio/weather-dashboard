import { useQuery, type UseQueryOptions } from '@tanstack/react-query'

import { getWeatherSnapshotByCity } from '../api/weatherClient'
import { WeatherApiError } from '../api/weatherErrors'
import type { WeatherSnapshot } from '../types'

export type WeatherSnapshotQueryKey = readonly ['weather', 'snapshot', string]

export const weatherQueryKeys = {
  snapshot: (city: string): WeatherSnapshotQueryKey => ['weather', 'snapshot', normalizeCityKey(city)],
}

export function useWeatherSnapshotQuery(
  city: string,
  options?: Omit<
    UseQueryOptions<WeatherSnapshot, WeatherApiError, WeatherSnapshot, WeatherSnapshotQueryKey>,
    'queryKey' | 'queryFn'
  >,
) {
  const normalizedCity = normalizeCityKey(city)
  const { enabled: userEnabled = true, ...restOptions } = options ?? {}

  return useQuery({
    queryKey: weatherQueryKeys.snapshot(normalizedCity),
    queryFn: () => getWeatherSnapshotByCity(normalizedCity),
    enabled: normalizedCity.length > 0 && userEnabled,
    staleTime: 5 * 60 * 1000,
    ...restOptions,
  })
}

function normalizeCityKey(city: string): string {
  return city.trim().toLowerCase()
}
