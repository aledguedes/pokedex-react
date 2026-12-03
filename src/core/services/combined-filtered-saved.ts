import type { PokemonSummary } from '../types/pokemon-summary.types';

interface ICombinedFilteredCache {
  count: number;
  currentPage: number;
  totalPages: number;
  next: string | null;
  previous: number | null;
  results: PokemonSummary[];
}

type IPokemonFilteredCache = Record<string, Record<number, ICombinedFilteredCache>>;

let cachedCombinedPokemons: IPokemonFilteredCache = {};

export function setCombinedFilteredSaved(data: ICombinedFilteredCache, key: string) {
  cachedCombinedPokemons = {
    ...cachedCombinedPokemons,
    [key]: {
      ...cachedCombinedPokemons[key],
      [data.currentPage]: data,
    },
  };
}

export function getCombinedFilteredSaved(key: string, page = 1) {
  return cachedCombinedPokemons[key]?.[page] ?? null;
}
