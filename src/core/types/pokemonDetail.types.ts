export interface PokemonDetail {
  identification: {
    id: number;
    name: string;
    image: string;
    pokedexNumber: number;
    generation: string;
    stage: string;
    description: string;
  };

  statistics: {
    name: string;
    value: number;
  }[];

  evolution: {
    stages: EvolutionStage[];
  };

  battleEffectiveness: {
    weaknesses: TypeEffectiveness[];
    resistances: TypeEffectiveness[];
    immunities: string[];
  };
}

export interface EvolutionStage {
  id: number;
  name: string;
  image: string | null;
  types: string[];

  minLevel: number | null;
  trigger: string | null;

  evolutions: EvolutionStage[];
}

export interface TypeEffectiveness {
  name: string;
  multiplier: number;
}
