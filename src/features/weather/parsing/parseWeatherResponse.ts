import type { CurrentWeather, ForecastDay, WeatherSnapshot } from '../types'

const FORECAST_LENGTH = 3

type ParseErrorCode =
  | 'INVALID_PAYLOAD'
  | 'MISSING_CURRENT_TEMPERATURE'
  | 'MISSING_CURRENT_TIMESTAMP'
  | 'MISSING_FORECAST'

interface ParseIssue {
  code: ParseErrorCode
  path: string
  message: string
}

export class WeatherParseError extends Error {
  readonly issues: ParseIssue[]

  constructor(issues: ParseIssue[]) {
    super('Failed to parse weather response')
    this.name = 'WeatherParseError'
    this.issues = issues
  }
}

interface ParseOptions {
  query?: string
}

type AnyRecord = Record<string, unknown>

export function parseWeatherResponse(payload: unknown, options: ParseOptions = {}): WeatherSnapshot {
  const issues: ParseIssue[] = []

  if (!isRecord(payload)) {
    throw new WeatherParseError([
      {
        code: 'INVALID_PAYLOAD',
        path: '$',
        message: 'Expected object payload.',
      },
    ])
  }

  const location = parseLocation(payload, options.query)
  const current = parseCurrent(payload, issues)
  const forecast = parseForecast(payload, issues)

  if (issues.length > 0) {
    throw new WeatherParseError(issues)
  }

  return {
    location,
    current,
    forecast,
  }
}

export const normalizeWeatherResponse = parseWeatherResponse

function parseLocation(payload: AnyRecord, fallbackQuery: string | undefined) {
  const location = asRecord(payload.location)
  const nearestArea = firstRecord(firstArray(payload.nearest_area)[0])
  const nearestAreaName = firstStringInRecordArray(nearestArea?.areaName, 'value')
  const nearestCountry = firstStringInRecordArray(nearestArea?.country, 'value')
  const query = toStringValue(fallbackQuery) ?? toStringValue(location?.name) ?? toStringValue(payload.name) ?? 'Unknown location'

  return {
    query,
    name: toStringValue(location?.name) ?? toStringValue(payload.name) ?? nearestAreaName ?? query,
    country: toStringValue(location?.country) ?? nearestCountry,
  }
}

function parseCurrent(payload: AnyRecord, issues: ParseIssue[]): CurrentWeather {
  const currentFromArray = firstRecord(firstArray(payload.current_condition)[0])
  const current = firstRecord(payload.current, payload.current_weather, currentFromArray)

  const temperatureC =
    toFiniteNumber(current?.temp_c) ??
    toFiniteNumber(current?.temperature) ??
    toFiniteNumber(current?.temp) ??
    toFiniteNumber(current?.temp_C)

  if (temperatureC === null) {
    issues.push({
      code: 'MISSING_CURRENT_TEMPERATURE',
      path: '$.current.temp_c|$.current.temperature|$.current_weather.temperature',
      message: 'Current temperature is required.',
    })
  }

  const observedAt =
    toDate(current?.last_updated) ??
    toDateFromUnixSeconds(current?.last_updated_epoch) ??
    toDate(current?.time) ??
    toDate(current?.observed_at) ??
    toDate(current?.localObsDateTime)

  if (observedAt === null) {
    issues.push({
      code: 'MISSING_CURRENT_TIMESTAMP',
      path: '$.current.last_updated|$.current.last_updated_epoch|$.current_weather.time',
      message: 'Current weather timestamp is required.',
    })
  }

  return {
    observedAt: observedAt ?? new Date(0),
    temperatureC: temperatureC ?? 0,
    feelsLikeC: toFiniteNumber(current?.feelslike_c),
    humidityPct: toFiniteNumber(current?.humidity),
    windSpeedKph:
      toFiniteNumber(current?.wind_kph) ??
      toFiniteNumber(current?.windspeed) ??
      toFiniteNumber(current?.wind_speed) ??
      toFiniteNumber(current?.windspeedKmph),
    condition: toStringValue(asRecord(current?.condition)?.text) ?? firstStringInRecordArray(current?.weatherDesc, 'value'),
    iconCode: toStringValue(asRecord(current?.condition)?.icon),
  }
}

function parseForecast(payload: AnyRecord, issues: ParseIssue[]): ForecastDay[] {
  const objectArrayForecast = parseObjectArrayForecast(payload)
  if (objectArrayForecast.length >= FORECAST_LENGTH) {
    return objectArrayForecast.slice(0, FORECAST_LENGTH)
  }

  const columnarForecast = parseColumnarForecast(payload)
  if (columnarForecast.length >= FORECAST_LENGTH) {
    return columnarForecast.slice(0, FORECAST_LENGTH)
  }

  issues.push({
    code: 'MISSING_FORECAST',
    path: '$.forecast.forecastday|$.forecast.days|$.daily',
    message: `Expected at least ${FORECAST_LENGTH} forecast entries.`,
  })

  return []
}

function parseObjectArrayForecast(payload: AnyRecord): ForecastDay[] {
  const forecastRoot = asRecord(payload.forecast)
  const forecastDays = firstArray(forecastRoot?.forecastday, forecastRoot?.days, payload.weather)

  return forecastDays
    .map((item) => parseObjectArrayForecastEntry(item))
    .filter((item): item is ForecastDay => item !== null)
}

function parseObjectArrayForecastEntry(entry: unknown): ForecastDay | null {
  const record = asRecord(entry)
  const day = firstRecord(record?.day, record)
  const hourly = firstRecord(firstArray(record?.hourly)[0])

  const date = toDate(record?.date) ?? toDate(day?.date)
  const minTempC =
    toFiniteNumber(day?.mintemp_c) ??
    toFiniteNumber(day?.min_temp_c) ??
    toFiniteNumber(day?.minTempC) ??
    toFiniteNumber(day?.mintempC)
  const maxTempC =
    toFiniteNumber(day?.maxtemp_c) ??
    toFiniteNumber(day?.max_temp_c) ??
    toFiniteNumber(day?.maxTempC) ??
    toFiniteNumber(day?.maxtempC)

  if (date === null || minTempC === null || maxTempC === null) {
    return null
  }

  return {
    date,
    minTempC,
    maxTempC,
    condition:
      toStringValue(asRecord(day?.condition)?.text) ??
      toStringValue(day?.condition) ??
      firstStringInRecordArray(hourly?.weatherDesc, 'value'),
    precipitationChancePct:
      toFiniteNumber(day?.daily_chance_of_rain) ??
      toFiniteNumber(day?.precipitationChancePct) ??
      toFiniteNumber(day?.precipitation_probability) ??
      toFiniteNumber(hourly?.chanceofrain),
  }
}

function parseColumnarForecast(payload: AnyRecord): ForecastDay[] {
  const daily = asRecord(payload.daily)
  const dates = asArray(daily?.time)
  const minTemps = firstArray(daily?.temperature_2m_min, daily?.min_temp_c)
  const maxTemps = firstArray(daily?.temperature_2m_max, daily?.max_temp_c)
  const conditions = firstArray(daily?.condition, daily?.weather)
  const precip = firstArray(daily?.precipitation_probability_max, daily?.precipitation_probability)

  const total = Math.min(dates.length, minTemps.length, maxTemps.length)
  const results: ForecastDay[] = []

  for (let index = 0; index < total; index += 1) {
    const date = toDate(dates[index])
    const minTempC = toFiniteNumber(minTemps[index])
    const maxTempC = toFiniteNumber(maxTemps[index])

    if (date === null || minTempC === null || maxTempC === null) {
      continue
    }

    results.push({
      date,
      minTempC,
      maxTempC,
      condition: toStringValue(conditions[index]),
      precipitationChancePct: toFiniteNumber(precip[index]),
    })
  }

  return results
}

function asRecord(value: unknown): AnyRecord | null {
  if (!isRecord(value)) {
    return null
  }

  return value
}

function asArray(value: unknown): unknown[] {
  if (!Array.isArray(value)) {
    return []
  }

  return value
}

function firstRecord(...values: unknown[]): AnyRecord | null {
  for (const value of values) {
    const record = asRecord(value)
    if (record !== null) {
      return record
    }
  }

  return null
}

function firstArray(...values: unknown[]): unknown[] {
  for (const value of values) {
    if (Array.isArray(value)) {
      return value
    }
  }

  return []
}

function firstStringInRecordArray(value: unknown, key: string): string | null {
  const first = firstRecord(firstArray(value)[0])
  return toStringValue(first?.[key])
}

function isRecord(value: unknown): value is AnyRecord {
  return typeof value === 'object' && value !== null
}

function toFiniteNumber(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) {
    return value
  }

  if (typeof value === 'string' && value.trim() !== '') {
    const parsed = Number(value)
    if (Number.isFinite(parsed)) {
      return parsed
    }
  }

  return null
}

function toStringValue(value: unknown): string | null {
  if (typeof value === 'string') {
    const trimmed = value.trim()
    return trimmed === '' ? null : trimmed
  }

  return null
}

function toDate(value: unknown): Date | null {
  if (typeof value !== 'string') {
    return null
  }

  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) {
    return null
  }

  return parsed
}

function toDateFromUnixSeconds(value: unknown): Date | null {
  const unixSeconds = toFiniteNumber(value)
  if (unixSeconds === null) {
    return null
  }

  const parsed = new Date(unixSeconds * 1000)
  if (Number.isNaN(parsed.getTime())) {
    return null
  }

  return parsed
}
