import type {
  Pokemon,
  PokemonEvolution,
  PokemonResponse,
  PokemonSpecies,
  TypeDetails,
} from '../core/types/pokemon.types';
import type { PokemonDetail } from '../core/types/pokemonDetail.types';
import { apiFetch } from './api';
import { mapPokemonDetail } from './pokemon-detail.mapper';

// Consultar todos os pokémons
export async function getPokemons(): Promise<Pokemon[]> {
  return apiFetch<Pokemon[]>('/pokemon');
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

function extractIdFromUrl(url: string): number {
  const parts = url.replace(/\/+$/, '').split('/');
  return Number(parts[parts.length - 1]);
}

export async function getPokemonDetails(limit: number, offset: number) {
  const lista = await apiFetch<PokemonResponse>(`/pokemon?limit=${limit}&offset=${offset}`);

  const detalhes = await Promise.all(
    lista.results.map((pokemon) =>
      fetch(pokemon.url).then((response) => {
        if (!response.ok) {
          throw new Error('Erro ao buscar Pokémon');
        }

        console.log('Buscando detalhes do Pokémon:', pokemon.url);
        return response.json();
      }),
    ),
  );

  return {
    count: lista.count,
    next: lista.next,
    previous: lista.previous,
    results: detalhes,
  };
}
