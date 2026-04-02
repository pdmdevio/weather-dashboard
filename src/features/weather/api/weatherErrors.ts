export type WeatherApiErrorCode = 'CONFIG' | 'NETWORK' | 'HTTP' | 'PARSE'

export class WeatherApiError extends Error {
  readonly code: WeatherApiErrorCode
  readonly status: number | null

  constructor(code: WeatherApiErrorCode, message: string, status: number | null = null) {
    super(message)
    this.name = 'WeatherApiError'
    this.code = code
    this.status = status
  }
}
