import type { IType } from '../types/pokemom-list.types';
import type {
  Pokemon,
  PokemonEvolution,
  PokemonResponse,
  PokemonSpecies,
  TypeDetails,
} from '../types/pokemon.types';
import type { PokemonDetail } from '../types/pokemonDetail.types';
import { apiFetch } from './api';
import { mapPokemonDetail } from './pokemon-detail.mapper';
import type { PokemonTypeFiltered } from '../types/pokemon-types-filtered.types';

// Cache das referências dos Pokémon por tipo
// Cache das referências dos Pokémon por geração
let cachedGenerationPokemons: { name: string; url: string }[] = [];
let cachedTypePokemons: PokemonTypeFiltered['pokemon'] = [];

const cachedGenerations = new Map<string, { name: string; url: string }[]>();

// Consultar todos os pokémons
export async function getPokemons(offset: number, limit: number): Promise<IType> {
  return apiFetch<IType>(`/pokemon?limit=${limit}&offset=${offset}`);
}

// Consultar pokémon por ID
export async function getPokemonById(id: number): Promise<PokemonDetail> {
  const [pokemon, species] = await Promise.all([
    apiFetch<Pokemon>(`/pokemon/${id}`),
    apiFetch<PokemonSpecies>(`/pokemon-species/${id}`),
  ]);

  const chainId = extractIdFromUrl(species.evolution_chain.url);

  const [evolutionChain, typesDamage] = await Promise.all([
    apiFetch<PokemonEvolution>(`/evolution-chain/${chainId}`),

    Promise.all(pokemon.types.map(({ type }) => apiFetch<TypeDetails>(`/type/${type.name}`))),
  ]);

  // Extrai os IDs de todos os Pokémon da cadeia evolutiva.
  const evolutionPokemonIds: number[] = [];

  function extractEvolutionIds(chain: PokemonEvolution['chain']) {
    const pokemonId = extractIdFromUrl(chain.species.url);

    evolutionPokemonIds.push(pokemonId);

    chain.evolves_to.forEach(extractEvolutionIds);
  }

  extractEvolutionIds(evolutionChain.chain);

  // Busca os detalhes de cada Pokémon da cadeia.
  const evolutionPokemons = await Promise.all(
    evolutionPokemonIds.map((pokemonId) => apiFetch<Pokemon>(`/pokemon/${pokemonId}`)),
  );

  return mapPokemonDetail({
    pokemon,
    species,
    evolutionChain,
    typesDamage,
    evolutionPokemons,
  });
}

export async function getPokemonTypeDetails(value: string | null) {
  const params = value !== null ? `/type/${value}` : '/type';
  return apiFetch<IType>(params);
}

//consultar types
export async function getAllPokemonTypeDetails(value: string | null) {
  if (cachedTypePokemons.length > 0) {
    return cachedTypePokemons;
  }
  const params = value !== null ? `/type/${value}` : '/type';

  const response = await apiFetch<PokemonTypeFiltered>(params);

  cachedTypePokemons = response.pokemon ?? [];

  return response;
}

export function getPokemonTypePage(page: number, limit: number) {
  const start = (page - 1) * limit;

  return {
    results: cachedTypePokemons.slice(start, start + limit),
    count: cachedTypePokemons.length,
    totalPages: Math.ceil(cachedTypePokemons.length / limit),
    currentPage: page,
  };
}

export async function getPokemonTypeDetailsPage(page: number, limit: number) {
  const pagination = getPokemonTypePage(page, limit);

  const references = pagination.results.map((item: any) => item.pokemon);

  const details = await listByUrl(references);

  return {
    ...pagination,
    results: details,
  };
}

// CONSULTAR GERAÇÕES
export async function getPokemonGenerations() {
  return apiFetch<IType>(`/generation`);
}

// Consultar a geração e guardar as referências de Pokémon
export async function getAllPokemonGenerationDetails(value: string) {
  const cached = cachedGenerations.get(value);

  if (cached) {
    cachedGenerationPokemons = cached;
    return cached;
  }

  const response = await listByUrl([{ url: value }]);
  const pokemonSpecies = response[0].pokemon_species ?? [];

  const pokemonReferences = pokemonSpecies
    .map((species: { name: string; url: string }) => ({
      name: species.name,
      url: species.url.replace('/pokemon-species/', '/pokemon/'),
    }))
    .sort(
      (a: { url: string }, b: { url: string }) => extractIdFromUrl(a.url) - extractIdFromUrl(b.url),
    );

  cachedGenerations.set(value, pokemonReferences);
  cachedGenerationPokemons = pokemonReferences;

  return pokemonReferences;
}

// Paginação das referências da geração
export function getPokemonGenerationPage(page: number, limit: number) {
  const start = (page - 1) * limit;

  return {
    results: cachedGenerationPokemons.slice(start, start + limit),
    count: cachedGenerationPokemons.length,
    totalPages: Math.ceil(cachedGenerationPokemons.length / limit),
    currentPage: page,
  };
}

// Busca os detalhes da página já cacheada, sem consultar /generation de novo
export async function getPokemonGenerationDetailsPage(page: number, limit: number) {
  const pagination = getPokemonGenerationPage(page, limit);
  const details = await listByUrl(pagination.results);

  return {
    ...pagination,
    results: details,
  };
}

function extractIdFromUrl(url: string): number {
  const parts = url.replace(/\/+$/, '').split('/');
  return Number(parts[parts.length - 1]);
}

export async function listByUrl(lista: { url: string }[]) {
  return Promise.all(
    lista.map((pokemon) =>
      fetch(pokemon.url).then((response) => {
        if (!response.ok) {
          throw new Error('Erro ao buscar Pokémon');
        }

        return response.json();
      }),
    ),
  );
}

export async function getPokemonDetails(
  limit: number,
  offset: number,
  key: string | null,
  value: string | null,
  signal?: AbortSignal,
) {
  const params =
    key === 'search' ? `/pokemon/${value}` : `/pokemon?limit=${limit}&offset=${offset}`;
  const lista = await apiFetch<PokemonResponse>(params, {
    signal,
  });

  if (key === 'search' && value) {
    const pokemon = await apiFetch<Pokemon>(`/pokemon/${value}`, { signal });

    return {
      count: 1,
      next: null,
      previous: null,
      results: [pokemon],
    };
  }

  const detalhes = await listByUrl(lista.results);

  return {
    count: lista.count,
    next: lista.next,
    previous: lista.previous,
    results: detalhes,
  };
}
