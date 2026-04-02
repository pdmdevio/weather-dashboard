import { useEffect, useState, type FormEvent } from 'react'

import styles from './CitySearchForm.module.css'

interface CitySearchFormProps {
  defaultCity: string
  onSubmit: (city: string) => void
  isLoading: boolean
}

export function CitySearchForm({ defaultCity, onSubmit, isLoading }: CitySearchFormProps) {
  const [cityInput, setCityInput] = useState(defaultCity)
  const [validationMessage, setValidationMessage] = useState<string | null>(null)

  useEffect(() => {
    setCityInput(defaultCity)
  }, [defaultCity])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const normalizedCity = cityInput.trim()
    if (normalizedCity === '') {
      setValidationMessage('Please enter a city name.')
      return
    }

    setValidationMessage(null)
    onSubmit(normalizedCity)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <label className={styles.label} htmlFor="city-search-input">
        City
      </label>
      <div className={styles.inputRow}>
        <input
          id="city-search-input"
          name="city"
          type="text"
          value={cityInput}
          onChange={(event) => setCityInput(event.target.value)}
          placeholder="Ex: London"
          className={styles.input}
          aria-invalid={validationMessage !== null}
          disabled={isLoading}
        />
        <button type="submit" className={styles.button} disabled={isLoading}>
          {isLoading ? 'Searching...' : 'Search'}
        </button>
      </div>
      {validationMessage && (
        <p className={styles.validation} role="alert">
          {validationMessage}
        </p>
      )}
    </form>
  )
}
