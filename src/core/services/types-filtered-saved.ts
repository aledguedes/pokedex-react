import type { PokemonSummary } from '../types/pokemon-summary.types';

interface ITypeFilteredCache {
  count: number;
  currentPage: number;
  totalPages: number;
  next: string | null;
  previous: number | null;
  results: PokemonSummary[];
}

type IPokemonFilteredCache = Record<string, Record<number, ITypeFilteredCache>>;

let cachedTypePokemons: IPokemonFilteredCache = {};

export function setTypesFilteredSaved(data: ITypeFilteredCache, k: string) {
  cachedTypePokemons = {
    ...cachedTypePokemons,
    [k]: {
      ...cachedTypePokemons[k],
      [data.currentPage]: data,
    },
  };
  console.log(cachedTypePokemons);
}

export function getTypesFilteredSaved(key: string, page = 1) {
  return cachedTypePokemons[key]?.[page] ?? null;
}
