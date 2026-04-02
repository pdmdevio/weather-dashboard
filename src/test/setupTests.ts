import '@testing-library/jest-dom'
import 'whatwg-fetch'

import { act, cleanup } from '@testing-library/react'

import { resetFavoritesStoreForTests } from '../features/favorites/store/useFavoritesStore'
import { resetMswScenarios } from './msw/handlers'
import { server } from './msw/server'

beforeAll(() => {
  server.listen({ onUnhandledRequest: 'error' })
})

afterEach(() => {
  cleanup()

  server.resetHandlers()
  resetMswScenarios()
  window.localStorage.clear()

  act(() => {
    resetFavoritesStoreForTests()
  })
})

afterAll(() => {
  server.close()
})
