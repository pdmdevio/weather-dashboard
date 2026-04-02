import type { FavoriteCity } from '../store/useFavoritesStore'
import styles from './FavoritesList.module.css'

interface FavoritesListProps {
  favorites: FavoriteCity[]
  selectedCityQuery: string
  onSelect: (query: string) => void
  onRemove: (favoriteId: string) => void
}

export function FavoritesList({ favorites, selectedCityQuery, onSelect, onRemove }: FavoritesListProps) {
  if (favorites.length === 0) {
    return (
      <section className={styles.section} aria-label="favorite cities">
        <h3 className={styles.title}>Favorites</h3>
        <p className={styles.empty}>No favorites yet. Add the current city to save it.</p>
      </section>
    )
  }

  return (
    <section className={styles.section} aria-label="favorite cities">
      <h3 className={styles.title}>Favorites</h3>
      <ul className={styles.list}>
        {favorites.map((favorite) => {
          const isSelected = favorite.query.trim().toLowerCase() === selectedCityQuery.trim().toLowerCase()

          return (
            <li key={favorite.id} className={styles.item}>
              <button
                type="button"
                className={isSelected ? `${styles.selectButton} ${styles.selected}` : styles.selectButton}
                onClick={() => onSelect(favorite.query)}
              >
                {favorite.name}
                {favorite.country ? `, ${favorite.country}` : ''}
              </button>
              <button type="button" className={styles.removeButton} onClick={() => onRemove(favorite.id)}>
                Remove
              </button>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
