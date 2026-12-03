import type { IType } from '../types/pokemom-list.types';
import type { PokemonSummary } from '../types/pokemon-summary.types';

interface IGenerationFilteredCache {
  count: number;
  currentPage: number;
  totalPages: number;
  next: string | null;
  previous: number | null;
  results: PokemonSummary[];
}

type IPokemonFilteredCache = Record<string, Record<number, IGenerationFilteredCache>>;

let cachedGenerationList: IType = {
  count: 0,
  next: '',
  previous: null,
  results: []
};
let cachedGenerationPokemons: IPokemonFilteredCache = {};

export function setGenerationFilteredSaved(data: IGenerationFilteredCache, k: string) {
  const keySplit = k.split('/') ?? [];
  const key = `${keySplit[keySplit.length - 3]}_${keySplit[keySplit.length - 2]}`;
  cachedGenerationPokemons = {
    ...cachedGenerationPokemons,
    [key]: {
      ...cachedGenerationPokemons[key],
      [data.currentPage]: data,
    },
  };
}

export function getGenerationFilteredSaved(k: string, page = 1) {
  const keySplit = k.split('/') ?? [];
  const key = `${keySplit[keySplit.length - 3]}_${keySplit[keySplit.length - 2]}`;
  return cachedGenerationPokemons[key]?.[page] ?? null;
}

export function setAllGenerationList(data: IType) {
  cachedGenerationList = data;
}

export function getAllGenerationList() {
  return cachedGenerationList;
}
