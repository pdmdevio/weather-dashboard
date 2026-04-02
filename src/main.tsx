import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { App } from './App'
import { setRuntimeEnv } from './app/config/runtimeEnv'
import { QueryProvider } from './app/providers/QueryProvider'

setRuntimeEnv({
  VITE_WEATHER_API_URL_TEMPLATE: import.meta.env.VITE_WEATHER_API_URL_TEMPLATE,
  VITE_WEATHER_API_KEY: import.meta.env.VITE_WEATHER_API_KEY,
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryProvider>
      <App />
    </QueryProvider>
  </StrictMode>,
)
