export interface NamedAPIResource {
  name: string;
  url: string;
}

export interface PokemonResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: NamedAPIResource[];
}

export interface Pokemon {
  id: number;
  name: string;
  base_experience: number;
  height: number;
  is_default: boolean;
  order: number;
  weight: number;
  abilities: Ability2[];
  past_abilities: Pastability[];
  forms: NamedAPIResource[];
  game_indices: Gameindex[];
  held_items: Type[]; // verificar interface provisória
  location_area_encounters: string;
  moves: Move[];
  species: NamedAPIResource;
  sprites: Sprites;
  cries: Cries;
  stats: Stat[];
  past_stats: Paststat[];
  types: Type[];
  past_types: Type[]; // verificar interface provisória
}

export interface Paststat {
  generation: NamedAPIResource;
  stats: Stat[];
}

export interface Type {
  slot: number;
  type: NamedAPIResource;
}

export interface Stat {
  base_stat: number;
  effort: number;
  stat: NamedAPIResource;
}

export interface Cries {
  latest: string;
  legacy: string;
}

export interface SpriteSet {
  front_default: string | null;
  front_shiny: string | null;
  front_female?: string | null;
  front_shiny_female?: string | null;
  back_default?: string | null;
  back_shiny?: string | null;
  back_female?: string | null;
  back_shiny_female?: string | null;
}

export interface FrontOnlySpriteSet {
  front_default: string | null;
  front_shiny?: string | null;
  front_female?: string | null;
  front_shiny_female?: string | null;
}

export interface Sprites extends SpriteSet {
  other: Other;
  versions: Versions2;
}

export interface Versions2 {
  'generation-i': Generationi2;
  'generation-ii': Generationii2;
  'generation-iii': Generationiii;
  'generation-iv': Generationiv;
  'generation-v': Generationv;
  'generation-vi': Generationvi;
  'generation-vii': Generationvii;
  'generation-viii': Generationviii;
  'generation-ix': Generationix;
}

export interface Generationi2 {
  yellow: Yellow;
  'red-blue': Redblue;
  'red-green-japan': Redgreenjapan;
}

export interface Redgreenjapan {
  back_gray: null;
  front_gray: null;
  back_default: null;
  front_default: null;
}

export interface Redblue extends Redgreenjapan {
  back_transparent: null;
  front_transparent: null;
  back_transparent_gray: null;
  front_transparent_gray: null;
}

export interface Yellow extends Redblue {
  back_gbc: null;
  front_gbc: null;
}

export interface Generationii2 {
  gold: Gold;
  silver: Gold;
  crystal: Crystal;
}

export interface Gold extends SpriteSet {
  back_transparent?: string;
  front_transparent?: string;
  back_shiny_transparent?: string;
  front_shiny_transparent?: string;
}

export interface Crystal extends Gold {
  animated: FrontOnlySpriteSet;
}

export interface Generationiii {
  icons: FrontOnlySpriteSet;
  emerald: Emerald;
  'ruby-sapphire': SpriteSet;
  'firered-leafgreen': SpriteSet;
}

export interface Emerald extends SpriteSet {
  animated: SpriteSet;
}

export interface Generationiv {
  icons: FrontOnlySpriteSet;
  platinum: Platinum;
  'diamond-pearl': Platinum;
  'heartgold-soulsilver': Platinum;
}

export interface Platinum extends SpriteSet {
  animated: FrontOnlySpriteSet;
}

export interface Generationv {
  icons: Icons;
  'black-white': Blackwhite;
}

export interface Blackwhite extends SpriteSet {
  animated: SpriteSet;
}

export interface Icons {
  animated: FrontOnlySpriteSet;
  front_default: string;
}

export interface Generationvi {
  'x-y': SpriteSet;
  icons: FrontOnlySpriteSet;
  'omega-ruby-alpha-sapphire': SpriteSet;
}

export interface Generationvii {
  icons: FrontOnlySpriteSet;
  'ultra-sun-ultra-moon': SpriteSet;
  'lets-go-pikachu-lets-go-eevee': NullSpriteSet;
}

export interface NullSpriteSet {
  icons: FrontOnlySpriteSet;
  back_shiny: null;
  back_female: null;
  front_shiny: null;
  back_default: null;
  front_female: null;
  front_default: null;
  back_shiny_female: null;
  front_shiny_female: null;
}

export interface Generationviii {
  'sword-shield': NullSpriteSet;
  'legends-arceus': Legendsarceus;
  'brilliant-diamond-shining-pearl': SpriteSet;
}

export interface Legendsarceus extends SpriteSet {
  icons: FrontOnlySpriteSet;
}

export interface Generationix {
  champions: Champions;
  'legends-za': Legendsza;
  'scarlet-violet': Scarletviolet;
}

export interface Scarletviolet extends SpriteSet {
  icons: FrontOnlySpriteSet;
}

export interface Legendsza {
  icons: Icons3;
  back_shiny: null;
  back_female: null;
  front_shiny: null;
  back_default: null;
  front_female: null;
  front_default: null;
  back_shiny_female: null;
  front_shiny_female: null;
}

export interface Icons3 {
  front_shiny: null;
  front_female: null;
  front_default: null;
  front_shiny_female: null;
}

export interface Champions {
  icons: Icons2;
  back_shiny: null;
  back_female: null;
  front_shiny: null;
  back_default: null;
  front_female: null;
  front_default: null;
  back_shiny_female: null;
  front_shiny_female: null;
}

export interface Icons2 {
  front_shiny: null;
  front_default: null;
}

export interface Other {
  home: FrontOnlySpriteSet;
  showdown: SpriteSet;
  dream_world: FrontOnlySpriteSet;
  'official-artwork': Officialartwork;
}

export interface Officialartwork extends FrontOnlySpriteSet {
  versions: Versions;
}

export interface Versions {
  'generation-i': Generationi;
  'generation-ii': Generationii;
}

export interface Generationii {
  'gold-and-silver': FrontOnlySpriteSet;
}

export interface Generationi {
  'red-and-blue': FrontOnlySpriteSet;
  'red-and-green': FrontOnlySpriteSet;
}

export interface Move {
  move: NamedAPIResource;
  version_group_details: Versiongroupdetail[];
}

export interface Versiongroupdetail {
  level_learned_at: number;
  version_group: NamedAPIResource;
  move_learn_method: NamedAPIResource;
  order: number | null;
  enhancement_level: number | null;
}

export interface Gameindex {
  game_index: number;
  version: NamedAPIResource;
}

export interface Pastability {
  generation: NamedAPIResource;
  abilities: Ability3[];
}

export interface Ability3 {
  is_hidden: boolean;
  slot: number;
  ability: NamedAPIResource | null;
}

export interface Ability2 {
  is_hidden: boolean;
  slot: number;
  ability: NamedAPIResource;
}

export interface PokemonAbilityDetails {
  names: Name[];
  effect_entries: {
    effect: string;
    short_effect: string;
    language: NamedAPIResource;
  }[];
}

export interface PokemonSpecies {
  id: number;
  name: string;
  order: number;
  gender_rate: number;
  capture_rate: number;
  base_happiness: number;
  is_baby: boolean;
  is_legendary: boolean;
  is_mythical: boolean;
  hatch_counter: number;
  has_gender_differences: boolean;
  forms_switchable: boolean;
  growth_rate: NamedAPIResource;
  pokedex_numbers: Pokedexnumber[];
  egg_groups: NamedAPIResource[];
  color: NamedAPIResource;
  shape: NamedAPIResource;
  evolves_from_species: NamedAPIResource | null;
  evolution_chain: Evolutionchain;
  habitat: NamedAPIResource | null;
  generation: NamedAPIResource;
  names: Name[];
  pal_park_encounters: Palparkencounter[];
  form_descriptions: unknown[];
  flavor_text_entries: Flavortextentry[];
  genera: Genus[];
  varieties: Variety[];
}

export interface Variety {
  is_default: boolean;
  pokemon: NamedAPIResource;
}

export interface Genus {
  genus: string;
  language: NamedAPIResource;
}

export interface Flavortextentry {
  flavor_text: string;
  language: NamedAPIResource;
  version: NamedAPIResource;
}

export interface Palparkencounter {
  base_score: number;
  rate: number;
  area: NamedAPIResource;
}

export interface Name {
  name: string;
  language: NamedAPIResource;
}

export interface Evolutionchain {
  url: string;
}

export interface Pokedexnumber {
  entry_number: number;
  pokedex: NamedAPIResource;
}

export interface PokemonEvolution {
  id: number;
  baby_trigger_item: NamedAPIResource | null;
  chain: EvolutionLink;
}

export interface EvolutionLink {
  is_baby: boolean;
  species: NamedAPIResource;
  evolution_details: Evolutiondetail[];
  evolves_to: EvolutionLink[];
}

export interface Evolutiondetail {
  version_group?: NamedAPIResource;
  is_default?: boolean;
  item: NamedAPIResource | null;
  trigger: NamedAPIResource;
  gender: number | null;
  held_item: NamedAPIResource | null;
  known_move: NamedAPIResource | null;
  known_move_type: NamedAPIResource | null;
  location: NamedAPIResource | null;
  min_level: number | null;
  min_happiness: number | null;
  min_beauty: number | null;
  min_affection: number | null;
  near_special_rock?: boolean;
  needs_multiplayer?: boolean;
  needs_overworld_rain?: boolean;
  party_species: NamedAPIResource | null;
  party_type: NamedAPIResource | null;
  relative_physical_stats: number | null;
  time_of_day: string;
  trade_species: NamedAPIResource | null;
  turn_upside_down?: boolean;
  region?: NamedAPIResource | null;
  required_pokemon_form?: NamedAPIResource | null;
  evolved_pokemon_form?: NamedAPIResource | null;
  used_move?: NamedAPIResource | null;
  min_move_count?: number | null;
  min_steps?: number | null;
  min_damage_taken?: number | null;
  allowed_natures?: NamedAPIResource[] | null;
  condition_expression?: string | null;
}

export interface TypeDamageRelations {
  double_damage_from: NamedAPIResource[];
  half_damage_from: NamedAPIResource[];
  no_damage_from: NamedAPIResource[];
  double_damage_to?: NamedAPIResource[];
  half_damage_to?: NamedAPIResource[];
  no_damage_to?: NamedAPIResource[];
}

export interface TypeDetails {
  id: number;
  name: string;
  damage_relations: TypeDamageRelations;
}

export interface PokemonWithDetails {
  pokemonDetails: Pokemon;
  speciesDetails: PokemonSpecies;
  evolutionChain: PokemonEvolution;
  typesDamage: TypeDetails[];
}
