import type { Pokemon } from './pokemon.types';

export interface PokemonSummaryResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: Pokemon[];
}

export interface PokemonSummary {
  id: string;
  name: string;
  image: string;
  types: PokemonSummaryType[];
}

export interface PokemonSummaryType {
  slot: number;
  color: string;
  type: {
    name: string;
    url: string;
  };
}
