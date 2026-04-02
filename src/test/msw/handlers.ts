import { HttpResponse, http } from 'msw'

const successWeatherPayloadByCity: Record<string, unknown> = {
  london: {
    nearest_area: [{ areaName: [{ value: 'London' }], country: [{ value: 'United Kingdom' }] }],
    current_condition: [
      {
        temp_C: '11',
        humidity: '76',
        windspeedKmph: '14',
        weatherDesc: [{ value: 'Partly cloudy' }],
        localObsDateTime: '2026-04-02 09:00 AM',
      },
    ],
    weather: [
      {
        date: '2026-04-03',
        mintempC: '7',
        maxtempC: '14',
        hourly: [{ weatherDesc: [{ value: 'Cloudy' }], chanceofrain: '22' }],
      },
      {
        date: '2026-04-04',
        mintempC: '8',
        maxtempC: '15',
        hourly: [{ weatherDesc: [{ value: 'Sunny' }], chanceofrain: '5' }],
      },
      {
        date: '2026-04-05',
        mintempC: '9',
        maxtempC: '16',
        hourly: [{ weatherDesc: [{ value: 'Rain' }], chanceofrain: '65' }],
      },
    ],
  },
  paris: {
    nearest_area: [{ areaName: [{ value: 'Paris' }], country: [{ value: 'France' }] }],
    current_condition: [
      {
        temp_C: '13',
        humidity: '61',
        windspeedKmph: '10',
        weatherDesc: [{ value: 'Sunny' }],
        localObsDateTime: '2026-04-02 10:00 AM',
      },
    ],
    weather: [
      {
        date: '2026-04-03',
        mintempC: '6',
        maxtempC: '15',
        hourly: [{ weatherDesc: [{ value: 'Sunny' }], chanceofrain: '7' }],
      },
      {
        date: '2026-04-04',
        mintempC: '7',
        maxtempC: '16',
        hourly: [{ weatherDesc: [{ value: 'Cloudy' }], chanceofrain: '20' }],
      },
      {
        date: '2026-04-05',
        mintempC: '8',
        maxtempC: '17',
        hourly: [{ weatherDesc: [{ value: 'Cloudy' }], chanceofrain: '30' }],
      },
    ],
  },
}

let flakyCityAttemptCount = 0

function extractCityFromPath(url: URL): string {
  const segments = url.pathname.split('/').filter(Boolean)
  return decodeURIComponent(segments[0] ?? '').trim().toLowerCase()
}

export const handlers = [
  http.get('https://wttr.in/:city', ({ request }) => {
    const city = extractCityFromPath(new URL(request.url))

    if (city === 'invalidcity') {
      return new HttpResponse('Not Found', { status: 404 })
    }

    if (city === 'malformedcity') {
      return HttpResponse.json({ current_condition: [{}], weather: [{}] })
    }

    if (city === 'serverdown') {
      return new HttpResponse('Server Error', { status: 503 })
    }

    if (city === 'flakycity') {
      flakyCityAttemptCount += 1
      if (flakyCityAttemptCount === 1) {
        return new HttpResponse('Temporary error', { status: 503 })
      }

      return HttpResponse.json(successWeatherPayloadByCity.london as Record<string, unknown>)
    }

    const payload = successWeatherPayloadByCity[city]
    if (!payload) {
      return new HttpResponse('Not Found', { status: 404 })
    }

    return HttpResponse.json(payload)
  }),
]

export function resetMswScenarios() {
  flakyCityAttemptCount = 0
}
