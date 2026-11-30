export interface IPokemonList {
  id: number;
  name: string;
  genus: string;
  description: string;
  imageUrl: string;
  types: string[];
  abilities: IAbility[];
  stats: IStats;
  locations: string[];
  color: string;
}

export interface IStats {
  HP: number;
  Attack: number;
  Defense: number;
  'Special Attack': number;
  'Special Defense': number;
  Speed: number;
}

export interface IAbility {
  name: string;
  effect: string;
  description: string;
}

export interface IType {
  count: number;
  next: string;
  previous: null;
  results: IResult[];
}

export interface IResult {
  name: string;
  url: string;
}
