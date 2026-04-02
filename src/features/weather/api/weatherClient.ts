import { parseWeatherResponse, WeatherParseError } from '../parsing/parseWeatherResponse'
import type { WeatherSnapshot } from '../types'
import { getRuntimeEnv } from '../../../app/config/runtimeEnv'
import { WeatherApiError } from './weatherErrors'

interface WeatherRequest {
  city: string
  days?: number
}

interface WeatherApiClient {
  getWeatherPayload(request: WeatherRequest): Promise<unknown>
}

const DEFAULT_FORECAST_DAYS = 3
const DEFAULT_WEATHER_API_URL_TEMPLATE = 'https://wttr.in/{city}?format=j1'

export async function getWeatherSnapshotByCity(city: string): Promise<WeatherSnapshot> {
  const normalizedCity = normalizeCity(city)
  if (normalizedCity === '') {
    throw new WeatherApiError('CONFIG', 'City is required to fetch weather data.')
  }

  const payload = await createDefaultWeatherApiClient().getWeatherPayload({
    city: normalizedCity,
    days: DEFAULT_FORECAST_DAYS,
  })

  try {
    return parseWeatherResponse(payload, { query: normalizedCity })
  } catch (error) {
    if (error instanceof WeatherParseError) {
      throw new WeatherApiError('PARSE', formatParseErrorMessage(error))
    }

    throw error
  }
}

function createDefaultWeatherApiClient(): WeatherApiClient {
  return {
    async getWeatherPayload(request: WeatherRequest): Promise<unknown> {
      const requestUrl = resolveRequestUrl(request)

      let response: Response
      try {
        response = await fetch(requestUrl)
      } catch {
        throw new WeatherApiError('NETWORK', 'Unable to reach weather service. Check your connection and try again.')
      }

      if (!response.ok) {
        throw new WeatherApiError(
          'HTTP',
          `Weather service returned ${response.status}.`,
          response.status,
        )
      }

      try {
        return await response.json()
      } catch {
        throw new WeatherApiError('PARSE', 'Weather service returned invalid JSON.')
      }
    },
  }
}

function resolveRequestUrl(request: WeatherRequest): string {
  const runtimeEnv = getRuntimeEnv()
  const configuredTemplate =
    runtimeEnv.VITE_WEATHER_API_URL_TEMPLATE ??
    process.env.VITE_WEATHER_API_URL_TEMPLATE
  const template = configuredTemplate?.trim() || DEFAULT_WEATHER_API_URL_TEMPLATE
  const apiKey = runtimeEnv.VITE_WEATHER_API_KEY ?? process.env.VITE_WEATHER_API_KEY

  if (template.includes('{apiKey}') && !apiKey) {
    throw new WeatherApiError(
      'CONFIG',
      'VITE_WEATHER_API_KEY is required because template includes {apiKey}.',
    )
  }

  const days = request.days ?? DEFAULT_FORECAST_DAYS

  return template
    .replaceAll('{city}', encodeURIComponent(request.city))
    .replaceAll('{days}', String(days))
    .replaceAll('{apiKey}', encodeURIComponent(apiKey ?? ''))
}

function normalizeCity(value: string): string {
  return value.trim()
}

function formatParseErrorMessage(error: WeatherParseError): string {
  if (error.issues.length === 0) {
    return 'Weather data could not be parsed.'
  }

  const firstIssue = error.issues[0]
  return `${firstIssue.message} (${firstIssue.path})`
}
