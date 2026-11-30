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
