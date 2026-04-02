export interface RuntimeEnv {
  VITE_WEATHER_API_URL_TEMPLATE?: string
  VITE_WEATHER_API_KEY?: string
}

const RUNTIME_ENV_KEY = '__WEATHER_DASHBOARD_RUNTIME_ENV__'

export function setRuntimeEnv(env: RuntimeEnv): void {
  ;(globalThis as Record<string, unknown>)[RUNTIME_ENV_KEY] = env
}

export function getRuntimeEnv(): RuntimeEnv {
  const value = (globalThis as Record<string, unknown>)[RUNTIME_ENV_KEY]
  if (!isRecord(value)) {
    return {}
  }

  return {
    VITE_WEATHER_API_URL_TEMPLATE:
      typeof value.VITE_WEATHER_API_URL_TEMPLATE === 'string'
        ? value.VITE_WEATHER_API_URL_TEMPLATE
        : undefined,
    VITE_WEATHER_API_KEY:
      typeof value.VITE_WEATHER_API_KEY === 'string'
        ? value.VITE_WEATHER_API_KEY
        : undefined,
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}
