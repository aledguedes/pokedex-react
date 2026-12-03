import type { PokemonDetail } from '../types/pokemonDetail.types';
import type { PokemonSummary } from '../types/pokemon-summary.types';

export const FAVORITES_KEY = 'pokedex-favorites';
export const FAVORITES_EVENT = 'pokedex-favorites-change';

const typeColors: Record<string, string> = {
  grass: 'bg-tertiary-fixed text-on-tertiary-fixed',
  fire: 'bg-error-fixed text-on-error-fixed',
  water: 'bg-primary-fixed text-on-primary-fixed',
  electric: 'bg-yellow-300 text-yellow-950',
  ice: 'bg-cyan-200 text-cyan-950',
  fighting: 'bg-orange-300 text-orange-950',
  poison: 'bg-purple-300 text-purple-950',
  ground: 'bg-amber-300 text-amber-950',
  flying: 'bg-indigo-200 text-indigo-950',
  psychic: 'bg-pink-300 text-pink-950',
  bug: 'bg-lime-300 text-lime-950',
  rock: 'bg-stone-300 text-stone-950',
  ghost: 'bg-violet-300 text-violet-950',
  dragon: 'bg-indigo-400 text-indigo-950',
  dark: 'bg-gray-700 text-gray-100',
  steel: 'bg-slate-300 text-slate-950',
  fairy: 'bg-pink-200 text-pink-950',
  normal: 'bg-gray-200 text-gray-800',
};

function isPokemonSummary(value: unknown): value is PokemonSummary {
  if (!value || typeof value !== 'object') return false;

  const pokemon = value as Partial<PokemonSummary>;
  return (
    typeof pokemon.id === 'string' &&
    typeof pokemon.name === 'string' &&
    typeof pokemon.image === 'string' &&
    Array.isArray(pokemon.types)
  );
}

function sortFavorites(favorites: PokemonSummary[]) {
  return [...favorites].sort((a, b) => Number(a.id) - Number(b.id));
}

function writeFavorites(favorites: PokemonSummary[]) {
  const sorted = sortFavorites(favorites);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(sorted));
  window.dispatchEvent(new Event(FAVORITES_EVENT));
  return sorted;
}

export function getFavorites(): PokemonSummary[] {
  try {
    const raw = localStorage.getItem(FAVORITES_KEY);
    const parsed = raw ? (JSON.parse(raw) as unknown) : [];
    if (!Array.isArray(parsed)) return [];

    return sortFavorites(parsed.filter(isPokemonSummary));
  } catch {
    return [];
  }
}

export function isFavorite(id: string) {
  return getFavorites().some((pokemon) => pokemon.id === id);
}

export function toggleFavorite(pokemon: PokemonSummary) {
  const favorites = getFavorites();
  const exists = favorites.some((item) => item.id === pokemon.id);

  return writeFavorites(
    exists ? favorites.filter((item) => item.id !== pokemon.id) : [...favorites, pokemon],
  );
}

export function favoriteFromDetail(pokemon: PokemonDetail): PokemonSummary {
  return {
    id: String(pokemon.identification.id),
    name: pokemon.identification.name,
    image: pokemon.identification.image,
    types: pokemon.identification.types.map((name, index) => ({
      slot: index + 1,
      color: typeColors[name] ?? 'bg-secondary-fixed text-on-secondary-fixed',
      type: {
        name,
        url: '',
      },
    })),
  };
}
