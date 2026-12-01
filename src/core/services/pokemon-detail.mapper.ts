import type {
  Pokemon,
  PokemonEvolution,
  PokemonSpecies,
  TypeDetails,
} from '../types/pokemon.types';

import type {
  PokemonDetail,
  EvolutionStage,
  TypeEffectiveness,
} from '../types/pokemonDetail.types';

type PokemonMapperData = {
  pokemon: Pokemon;
  species: PokemonSpecies;
  evolutionChain: PokemonEvolution;
  typesDamage: TypeDetails[];
  evolutionPokemons: Pokemon[];
};

function mapIdentification(
  pokemon: Pokemon,
  species: PokemonSpecies,
): PokemonDetail['identification'] {
  const pokedexEntry = species.pokedex_numbers.find((entry) => entry.pokedex.name === 'national');

  return {
    id: pokemon.id,

    name: species.names.find((item) => item.language.name === 'pt-br')?.name ?? pokemon.name,

    image: pokemon.sprites.other['official-artwork'].front_default || '',

    pokedexNumber: pokedexEntry?.entry_number ?? pokemon.id,

    generation: species.generation.name,

    stage: '',

    description: mapDescription(species),
  };
}

function mapDescription(species: PokemonSpecies): string {
  const entries = species.flavor_text_entries;
  const findEntry = (language: string) =>
    entries.filter((entry) => entry.language.name === language).at(-1);

  const entry = findEntry('pt-br') ?? findEntry('en');

  return entry ? entry.flavor_text.replace(/\s+/g, ' ').trim() : '';
}

function mapStatistics(pokemon: Pokemon): PokemonDetail['statistics'] {
  const statNames: Record<string, string> = {
    hp: 'HP',
    attack: 'Ataque',
    defense: 'Defesa',
    'special-attack': 'Ataque Especial',
    'special-defense': 'Defesa Especial',
    speed: 'Velocidade',
  };

  return pokemon.stats.map((stat) => ({
    name: statNames[stat.stat.name] ?? stat.stat.name,
    value: stat.base_stat,
  }));
}

function mapEvolution(
  evolutionChain: PokemonEvolution,
  evolutionPokemons: Pokemon[],
): EvolutionStage[] {
  const pokemonById = new Map(evolutionPokemons.map((pokemon) => [pokemon.id, pokemon]));

  function mapStage(
    chain: PokemonEvolution['chain'],
    evolutionDetails?: PokemonEvolution['chain']['evolution_details'][number],
  ): EvolutionStage {
    const pokemonId = Number(chain.species.url.split('/').filter(Boolean).pop());

    const pokemon = pokemonById.get(pokemonId);

    return {
      id: pokemonId,

      name: chain.species.name,

      image:
        pokemon?.sprites.other['official-artwork'].front_default ??
        pokemon?.sprites.front_default ??
        null,

      types: pokemon?.types.map(({ type }) => type.name) ?? [],

      minLevel: evolutionDetails?.min_level ?? null,

      trigger: evolutionDetails?.trigger.name ?? null,

      evolutions: chain.evolves_to.map((evolution) =>
        mapStage(evolution, evolution.evolution_details[0]),
      ),
    };
  }

  return [mapStage(evolutionChain.chain)];
}

function mapBattleEffectiveness(typesDamage: TypeDetails[]): PokemonDetail['battleEffectiveness'] {
  const effectiveness = new Map<string, number>();

  typesDamage.forEach((type) => {
    type.damage_relations.double_damage_from.forEach((item) =>
      effectiveness.set(item.name, (effectiveness.get(item.name) ?? 1) * 2),
    );

    type.damage_relations.half_damage_from.forEach((item) =>
      effectiveness.set(item.name, (effectiveness.get(item.name) ?? 1) * 0.5),
    );

    type.damage_relations.no_damage_from.forEach((item) => effectiveness.set(item.name, 0));
  });

  const weaknesses: TypeEffectiveness[] = [];
  const resistances: TypeEffectiveness[] = [];
  const immunities: string[] = [];

  effectiveness.forEach((multiplier, name) => {
    const item = { name, multiplier };

    if (multiplier === 0) {
      immunities.push(name);
    } else if (multiplier > 1) {
      weaknesses.push(item);
    } else if (multiplier < 1) {
      resistances.push(item);
    }
  });

  return {
    weaknesses,
    resistances,
    immunities,
  };
}

export function mapPokemonDetail({
  pokemon,
  species,
  evolutionChain,
  typesDamage,
  evolutionPokemons,
}: PokemonMapperData): PokemonDetail {
  return {
    identification: mapIdentification(pokemon, species),

    statistics: mapStatistics(pokemon),

    evolution: {
      stages: mapEvolution(evolutionChain, evolutionPokemons),
    },

    battleEffectiveness: mapBattleEffectiveness(typesDamage),
  };
}
