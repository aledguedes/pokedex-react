import { useEffect, useState } from 'react';
import { FAVORITES_EVENT, FAVORITES_KEY, getFavorites, toggleFavorite } from '../services/favorites';
import type { PokemonSummary } from '../types/pokemon-summary.types';

export function useFavorites() {
  const [favorites, setFavorites] = useState<PokemonSummary[]>(() => getFavorites());

  useEffect(() => {
    function syncFavorites(event: Event) {
      if (event instanceof StorageEvent && event.key !== FAVORITES_KEY) return;
      setFavorites(getFavorites());
    }

    window.addEventListener(FAVORITES_EVENT, syncFavorites);
    window.addEventListener('storage', syncFavorites);

    return () => {
      window.removeEventListener(FAVORITES_EVENT, syncFavorites);
      window.removeEventListener('storage', syncFavorites);
    };
  }, []);

  return {
    favorites,
    isFavorite: (id: string) => favorites.some((pokemon) => pokemon.id === id),
    toggleFavorite: (pokemon: PokemonSummary) => {
      setFavorites(toggleFavorite(pokemon));
    },
  };
}
