import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { App } from './App'

function renderApp() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        retry: false,
      },
    },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <App />
    </QueryClientProvider>,
  )
}

describe('App integration', () => {
  it('searches a city and renders current weather with forecast', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.type(screen.getByLabelText('City'), 'London')
    await user.click(screen.getByRole('button', { name: 'Search' }))

    await screen.findByRole('heading', { name: 'London' })
    expect(screen.getByRole('heading', { name: '3-Day Forecast' })).toBeInTheDocument()
    expect(screen.getByText('Cloudy')).toBeInTheDocument()
    expect(screen.getByText('Rain')).toBeInTheDocument()
  })

  it('adds/removes favorites and re-selects favorite city', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.type(screen.getByLabelText('City'), 'Paris')
    await user.click(screen.getByRole('button', { name: 'Search' }))

    await screen.findByRole('heading', { name: 'Paris' })
    await user.click(screen.getByRole('button', { name: 'Add to favorites' }))

    const favoritesSection = screen.getByRole('region', { name: 'favorite cities' })
    const favoriteButton = within(favoritesSection).getByRole('button', { name: 'Paris, France' })
    expect(favoriteButton).toBeInTheDocument()

    await user.click(within(favoritesSection).getByRole('button', { name: 'Remove' }))
    expect(screen.getByText('No favorites yet. Add the current city to save it.')).toBeInTheDocument()
  })

  it('shows invalid city error message', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.type(screen.getByLabelText('City'), 'InvalidCity')
    await user.click(screen.getByRole('button', { name: 'Search' }))

    expect(await screen.findByText('City not found. Check spelling and try a nearby major city.')).toBeInTheDocument()
  })

  it('retries after transient server failure', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.type(screen.getByLabelText('City'), 'FlakyCity')
    await user.click(screen.getByRole('button', { name: 'Search' }))

    expect(await screen.findByText('Weather service is temporarily unavailable. Please retry in a moment.')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Retry' }))

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'London' })).toBeInTheDocument()
    })
  })

  it('shows controlled parse failure message for malformed payload', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.type(screen.getByLabelText('City'), 'MalformedCity')
    await user.click(screen.getByRole('button', { name: 'Search' }))

    expect(await screen.findByText('Weather data was received but had an unexpected format. Please try again.')).toBeInTheDocument()
  })
})
