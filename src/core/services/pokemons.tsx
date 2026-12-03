import type { IResult, IType } from '../types/pokemom-list.types';
import type {
  Pokemon,
  PokemonAbilityDetails,
  PokemonEvolution,
  PokemonResponse,
  PokemonSpecies,
  TypeDetails,
} from '../types/pokemon.types';
import type { PokemonDetail } from '../types/pokemonDetail.types';
import { apiFetch } from './api';
import { mapPokemonDetail } from './pokemon-detail.mapper';
import type { PokemonTypeFiltered } from '../types/pokemon-types-filtered.types';

type PokemonReference = {
  id: number;
  name: string;
  url: string;
};

const typeReferences = new Map<string, PokemonReference[]>();
const generationReferences = new Map<string, PokemonReference[]>();
const combinedReferences = new Map<string, PokemonReference[]>();
let cachedCatalog: IResult[] | null = null;

// Consultar todos os pokémons
export async function getPokemons(offset: number, limit: number): Promise<IType> {
  return apiFetch<IType>(`/pokemon?limit=${limit}&offset=${offset}`);
}

export async function getPokemonCatalog() {
  if (cachedCatalog) return cachedCatalog;

  const response = await getPokemons(0, 1500);
  cachedCatalog = response.results;

  return cachedCatalog;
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

  const abilityDetails = await Promise.all(
    pokemon.abilities.map(({ ability }) =>
      apiFetch<PokemonAbilityDetails>(`/ability/${ability.name}`),
    ),
  );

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
    abilityDetails,
  });
}

export async function getPokemonTypeDetails(value: string | null) {
  const params = value !== null ? `/type/${value}` : '/type';
  return apiFetch<IType>(params);
}

export async function getAllPokemonTypeDetails(value: string) {
  const cached = typeReferences.get(value);
  if (cached) return cached;

  const response = await apiFetch<PokemonTypeFiltered>(`/type/${value}`);
  const references = uniqueReferences(
    (response.pokemon ?? []).map(({ pokemon }) => ({
      id: extractIdFromUrl(pokemon.url),
      name: pokemon.name,
      url: pokemon.url,
    })),
  );

  typeReferences.set(value, references);
  return references;
}

export async function getPokemonTypeDetailsPage(type: string, page: number, limit: number) {
  const references = await getAllPokemonTypeDetails(type);
  const pagination = paginateReferences(references, page, limit);
  const details = (await listByUrl(pagination.results)) as Pokemon[];

  return {
    ...pagination,
    results: details,
  };
}

// CONSULTAR GERAÇÕES
export async function getPokemonGenerations() {
  return apiFetch<IType>(`/generation`);
}

export async function getAllPokemonGenerationDetails(value: string) {
  const cached = generationReferences.get(value);
  if (cached) return cached;

  const response = await listByUrl([{ url: value }]);
  const pokemonSpecies = response[0].pokemon_species ?? [];
  const references = uniqueReferences(
    pokemonSpecies.map((species: { name: string; url: string }) => {
      const url = species.url.replace('/pokemon-species/', '/pokemon/');

      return {
        id: extractIdFromUrl(url),
        name: species.name,
        url,
      };
    }),
  );

  generationReferences.set(value, references);
  return references;
}

export async function getPokemonGenerationDetailsPage(
  generation: string,
  page: number,
  limit: number,
) {
  const references = await getAllPokemonGenerationDetails(generation);
  const pagination = paginateReferences(references, page, limit);
  const details = (await listByUrl(pagination.results)) as Pokemon[];

  return {
    ...pagination,
    results: details,
  };
}

export async function getPokemonDetailsBySpeciesPage(
  speciesList: IResult[],
  page: number,
  limit: number,
  signal?: AbortSignal,
) {
  const references = uniqueReferences(
    speciesList.map((species) => {
      const url = species.url.replace('/pokemon-species/', '/pokemon/');

      return {
        id: extractIdFromUrl(url),
        name: species.name,
        url,
      };
    }),
  );

  const pagination = paginateReferences(references, page, limit);
  const details = (await listByUrl(pagination.results, signal)) as Pokemon[];

  return {
    ...pagination,
    results: details,
  };
}

export async function getCombinedPokemonReferences(type: string, generation: string) {
  const key = combinedKey(type, generation);
  const cached = combinedReferences.get(key);
  if (cached) return cached;

  const [typeList, generationList] = await Promise.all([
    getAllPokemonTypeDetails(type),
    getAllPokemonGenerationDetails(generation),
  ]);
  const generationIds = new Set(generationList.map((item) => item.id));
  const intersection = typeList.filter((item) => generationIds.has(item.id));

  combinedReferences.set(key, intersection);
  return intersection;
}

export async function getCombinedPokemonDetailsPage(
  type: string,
  generation: string,
  page: number,
  limit: number,
) {
  const references = await getCombinedPokemonReferences(type, generation);
  const pagination = paginateReferences(references, page, limit);
  const details = (await listByUrl(pagination.results)) as Pokemon[];

  return {
    ...pagination,
    results: details,
  };
}

export function combinedKey(type: string, generation: string) {
  return `${type}::${generation}`;
}

function paginateReferences(list: PokemonReference[], page: number, limit: number) {
  const start = (page - 1) * limit;

  return {
    results: list.slice(start, start + limit),
    count: list.length,
    totalPages: Math.max(1, Math.ceil(list.length / limit)),
    currentPage: page,
  };
}

function uniqueReferences(items: PokemonReference[]) {
  const byId = new Map<number, PokemonReference>();

  items.forEach((item) => {
    if (!byId.has(item.id)) byId.set(item.id, item);
  });

  return [...byId.values()].sort((a, b) => a.id - b.id);
}

function extractIdFromUrl(url: string): number {
  const parts = url.replace(/\/+$/, '').split('/');
  return Number(parts[parts.length - 1]);
}

export async function listByUrl(lista: { url: string }[], signal?: AbortSignal) {
  return Promise.all(
    lista.map((pokemon) =>
      fetch(pokemon.url, { signal }).then((response) => {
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
