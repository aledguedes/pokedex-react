import type { IPokemonList, IType } from '../types/pokemom-list.types';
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
let cachedTypePokemons: PokemonTypeFiltered['pokemon'] = [];

// Consultar todos os pokémons
export async function getPokemons(offset: number, limit: number): Promise<IPokemonList[]> {
  return apiFetch<IPokemonList[]>(`/pokemon?limit=${limit}&offset=${offset}`);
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

function extractIdFromUrl(url: string): number {
  const parts = url.replace(/\/+$/, '').split('/');
  return Number(parts[parts.length - 1]);
}

async function listByUrl(lista: { url: string }[]) {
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

export async function getPokemonDetails(limit: number, offset: number) {
  const lista = await apiFetch<PokemonResponse>(`/pokemon?limit=${limit}&offset=${offset}`);

  const detalhes = await listByUrl(lista.results);

  return {
    count: lista.count,
    next: lista.next,
    previous: lista.previous,
    results: detalhes,
  };
}
