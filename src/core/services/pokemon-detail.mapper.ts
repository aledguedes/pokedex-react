import type {
  Pokemon,
  PokemonAbilityDetails,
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
  abilityDetails: PokemonAbilityDetails[];
};

const generationNames: Record<string, string> = {
  'generation-i': 'Kanto',
  'generation-ii': 'Johto',
  'generation-iii': 'Hoenn',
  'generation-iv': 'Sinnoh',
  'generation-v': 'Unova',
  'generation-vi': 'Kalos',
  'generation-vii': 'Alola',
  'generation-viii': 'Galar',
  'generation-ix': 'Paldea',
};

function mapGeneration(generation: string): string {
  return generationNames[generation] ?? generation;
}

function mapGenus(species: PokemonSpecies): string {
  return (
    species.genera.find((genus) => genus.language.name === 'pt-br')?.genus ??
    species.genera.find((genus) => genus.language.name === 'en')?.genus ??
    'Pokémon'
  );
}

function mapIdentification(
  pokemon: Pokemon,
  species: PokemonSpecies,
  evolutionChain: PokemonEvolution,
): PokemonDetail['identification'] {
  const pokedexEntry = species.pokedex_numbers.find((entry) => entry.pokedex.name === 'national');

  return {
    id: pokemon.id,

    name: species.names.find((item) => item.language.name === 'pt-br')?.name ?? pokemon.name,

    image: pokemon.sprites.other['official-artwork'].front_default || '',

    pokedexNumber: pokedexEntry?.entry_number ?? pokemon.id,

    generation: mapGeneration(species.generation.name),

    stage: mapEvolutionStage(evolutionChain.chain, pokemon.id),

    genus: mapGenus(species),
    description: mapDescription(species),
    types: pokemon.types.map(({ type }) => type.name),
  };
}

function mapEvolutionStage(
  chain: PokemonEvolution['chain'],
  pokemonId: number,
): string {
  function findPath(
    current: PokemonEvolution['chain'],
  ): PokemonEvolution['chain'][] | null {
    const currentId = Number(current.species.url.split('/').filter(Boolean).pop());

    if (currentId === pokemonId) return [current];

    for (const evolution of current.evolves_to) {
      const path = findPath(evolution);
      if (path) return [current, ...path];
    }

    return null;
  }

  const path = findPath(chain);
  if (!path) return '';

  const current = path[path.length - 1];
  if (path.length === 1) {
    return current.evolves_to.length > 0 ? 'Estágio Básico' : 'Sem evolução';
  }

  return current.evolves_to.length > 0 ? 'Estágio Intermediário' : 'Estágio Final';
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

function mapAbilities(
  pokemon: Pokemon,
  abilityDetails: PokemonAbilityDetails[],
): PokemonDetail['abilities'] {
  return pokemon.abilities.map(({ ability, is_hidden }, index) => {
    const details = abilityDetails[index];
    const localizedName =
      details.names.find((name) => name.language.name === 'pt-br')?.name ?? ability.name;
    const englishName =
      details.names.find((name) => name.language.name === 'en')?.name ?? ability.name;
    const localizedEffect =
      details.effect_entries.find((entry) => entry.language.name === 'pt-br') ??
      details.effect_entries.find((entry) => entry.language.name === 'en');

    return {
      name: localizedName,
      englishName,
      effect: localizedEffect?.short_effect || localizedEffect?.effect || '',
      isHidden: is_hidden,
    };
  });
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
  abilityDetails,
}: PokemonMapperData): PokemonDetail {
  return {
    identification: mapIdentification(pokemon, species, evolutionChain),

    statistics: mapStatistics(pokemon),

    physical: {
      height: pokemon.height,
      weight: pokemon.weight,
      baseExperience: pokemon.base_experience,
      captureRate: species.capture_rate,
    },

    abilities: mapAbilities(pokemon, abilityDetails),

    evolution: {
      stages: mapEvolution(evolutionChain, evolutionPokemons),
    },

    battleEffectiveness: mapBattleEffectiveness(typesDamage),
  };
}
