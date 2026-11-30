export interface PokemonTypeFiltered {
  id: number;
  name: string;
  damage_relations: Damagerelations;
  past_damage_relations: any[];
  game_indices: Gameindex[];
  generation: Nodamageto;
  move_damage_class: Nodamageto;
  names: Name[];
  pokemon: Pokemon[];
  moves: Nodamageto[];
  sprites: Sprites;
}

export interface Sprites {
  'generation-v': Generationv;
  'generation-iv': Generationiv;
  'generation-ix': Generationix;
  'generation-vi': Generationvi;
  'generation-iii': Generationiii;
  'generation-vii': Generationvii;
  'generation-viii': Generationviii;
}

export interface Generationviii {
  'sword-shield': Champions;
  'legends-arceus': Champions;
  'brilliant-diamond-shining-pearl': Champions;
}

export interface Generationvii {
  'sun-moon': Blackwhite;
  'ultra-sun-ultra-moon': Blackwhite;
  'lets-go-pikachu-lets-go-eevee': Champions;
}

export interface Generationiii {
  xd: Blackwhite;
  emerald: Blackwhite;
  colosseum: Blackwhite;
  'ruby-sapphire': Blackwhite;
  'firered-leafgreen': Blackwhite;
}

export interface Generationvi {
  'x-y': Blackwhite;
  'omega-ruby-alpha-sapphire': Blackwhite;
}

export interface Generationix {
  champions: Champions;
  'scarlet-violet': Champions;
}

export interface Champions {
  name_icon: string;
  symbol_icon: string;
}

export interface Generationiv {
  platinum: Blackwhite;
  'diamond-pearl': Blackwhite;
  'heartgold-soulsilver': Blackwhite;
}

export interface Generationv {
  'black-white': Blackwhite;
  'black-2-white-2': Blackwhite;
}

export interface Blackwhite {
  name_icon: string;
  symbol_icon: null;
}

export interface Pokemon {
  slot: number;
  pokemon: Nodamageto;
}

export interface Name {
  name: string;
  language: Nodamageto;
}

export interface Gameindex {
  game_index: number;
  generation: Nodamageto;
}

export interface Damagerelations {
  no_damage_to: Nodamageto[];
  half_damage_to: Nodamageto[];
  double_damage_to: Nodamageto[];
  no_damage_from: any[];
  half_damage_from: Nodamageto[];
  double_damage_from: Nodamageto[];
}

export interface Nodamageto {
  name: string;
  url: string;
}
