export interface PokemonDetail {
  identification: {
    id: number;
    name: string;
    image: string;
    pokedexNumber: number;
    generation: string;
    stage: string;
    genus: string;
    description: string;
    types: string[];
  };

  physical: {
    height: number;
    weight: number;
    baseExperience: number;
    captureRate: number;
  };

  abilities: {
    name: string;
    englishName: string;
    effect: string;
    isHidden: boolean;
  }[];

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
