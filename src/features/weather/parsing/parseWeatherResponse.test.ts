import { parseWeatherResponse, WeatherParseError } from './parseWeatherResponse'

describe('parseWeatherResponse', () => {
  it('maps a valid payload to normalized weather snapshot', () => {
    const payload = {
      nearest_area: [{ areaName: [{ value: 'London' }], country: [{ value: 'United Kingdom' }] }],
      current_condition: [
        {
          temp_C: '12',
          humidity: '70',
          windspeedKmph: '11',
          weatherDesc: [{ value: 'Cloudy' }],
          localObsDateTime: '2026-04-02 09:00 AM',
        },
      ],
      weather: [
        { date: '2026-04-03', mintempC: '7', maxtempC: '13', hourly: [{ chanceofrain: '15' }] },
        { date: '2026-04-04', mintempC: '8', maxtempC: '14', hourly: [{ chanceofrain: '25' }] },
        { date: '2026-04-05', mintempC: '9', maxtempC: '15', hourly: [{ chanceofrain: '35' }] },
      ],
    }

    const result = parseWeatherResponse(payload, { query: 'London' })

    expect(result.location.name).toBe('London')
    expect(result.current.temperatureC).toBe(12)
    expect(result.current.humidityPct).toBe(70)
    expect(result.forecast).toHaveLength(3)
  })

  it('handles missing optional fields safely', () => {
    const payload = {
      name: 'Sample City',
      current: {
        temp_c: 10,
        last_updated: '2026-04-02T09:00:00Z',
      },
      forecast: {
        forecastday: [
          { date: '2026-04-03', day: { mintemp_c: 4, maxtemp_c: 11 } },
          { date: '2026-04-04', day: { mintemp_c: 5, maxtemp_c: 12 } },
          { date: '2026-04-05', day: { mintemp_c: 6, maxtemp_c: 13 } },
        ],
      },
    }

    const result = parseWeatherResponse(payload)

    expect(result.current.condition).toBeNull()
    expect(result.current.humidityPct).toBeNull()
    expect(result.current.windSpeedKph).toBeNull()
  })

  it('throws controlled error for missing required fields', () => {
    const payload = {
      forecast: {
        forecastday: [{ date: '2026-04-03', day: { mintemp_c: 4, maxtemp_c: 11 } }],
      },
    }

    expect(() => parseWeatherResponse(payload)).toThrow(WeatherParseError)

    try {
      parseWeatherResponse(payload)
    } catch (error) {
      expect(error).toBeInstanceOf(WeatherParseError)
      const parseError = error as WeatherParseError
      expect(parseError.issues.some((issue) => issue.code === 'MISSING_CURRENT_TEMPERATURE')).toBe(true)
      expect(parseError.issues.some((issue) => issue.code === 'MISSING_CURRENT_TIMESTAMP')).toBe(true)
    }
  })

  it('throws controlled error for invalid payload shape', () => {
    expect(() => parseWeatherResponse('bad-payload')).toThrow(WeatherParseError)
  })
})
