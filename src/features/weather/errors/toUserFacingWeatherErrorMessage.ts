import { WeatherApiError } from '../api/weatherClient'

export function toUserFacingWeatherErrorMessage(error: unknown): string {
  if (!(error instanceof WeatherApiError)) {
    return 'Something went wrong while loading weather data. Please try again.'
  }

  if (error.code === 'CONFIG') {
    return 'Weather service configuration is incomplete. Please check environment settings.'
  }

  if (error.code === 'NETWORK') {
    return 'Network connection failed. Check your internet and try again.'
  }

  if (error.code === 'HTTP') {
    if (error.status === 400 || error.status === 404) {
      return 'City not found. Check spelling and try a nearby major city.'
    }

    if (error.status !== null && error.status >= 500) {
      return 'Weather service is temporarily unavailable. Please retry in a moment.'
    }

    return 'Weather service request failed. Please try again.'
  }

  if (error.code === 'PARSE') {
    return 'Weather data was received but had an unexpected format. Please try again.'
  }

  return 'Unable to load weather data right now. Please try again.'
}
