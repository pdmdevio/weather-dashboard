export interface WeatherLocation {
  query: string
  name: string
  country: string | null
}

export interface CurrentWeather {
  observedAt: Date
  temperatureC: number
  feelsLikeC: number | null
  humidityPct: number | null
  windSpeedKph: number | null
  condition: string | null
  iconCode: string | null
}

export interface ForecastDay {
  date: Date
  minTempC: number
  maxTempC: number
  condition: string | null
  precipitationChancePct: number | null
}

export interface WeatherSnapshot {
  location: WeatherLocation
  current: CurrentWeather
  forecast: ForecastDay[]
}
