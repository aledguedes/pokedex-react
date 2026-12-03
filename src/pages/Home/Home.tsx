import { useEffect, useRef, useState } from 'react';

import { Cards } from '../../components/Cards/Cards';
import { HomeHeader } from '../../components/HomeHeader/HomeHeader';
import { PokeFilters } from '../../components/PokeFilters/PokeFilters';

import {
  combinedKey,
  getCombinedPokemonDetailsPage,
  getPokemonDetails,
  getPokemonGenerationDetailsPage,
  getPokemonTypeDetailsPage,
} from '../../core/services/pokemons';

// import type { Pokemon } from '../../core/types/pokemon.types';
import { CardSkeleton } from '../../components/CardSkeleton/CardSkeleton';
import type { PokemonSummary } from '../../core/types/pokemon-summary.types';
import type { Pokemon } from '../../core/types/pokemon.types';
import {
  getTypesFilteredSaved,
  setTypesFilteredSaved,
} from '../../core/services/types-filtered-saved';
import {
  getGenerationFilteredSaved,
  setGenerationFilteredSaved,
} from '../../core/services/generation-filtered-saved';
import {
  getCombinedFilteredSaved,
  setCombinedFilteredSaved,
} from '../../core/services/combined-filtered-saved';

export function Component() {
  const [pokemons, setPokemons] = useState<PokemonSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  //PAGINATION
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const itemsPerPage = 20;

  const searchController = useRef<AbortController | null>(null);
  const listSource = useRef<'default' | 'type' | 'generation' | 'combined' | 'search'>('default');
  const requestId = useRef(0);

  // FILTROS
  const initialFilters = {
    search: '',
    type: 'all',
    generation: 'all',
  };

  const [filters, setFilters] = useState(initialFilters);
  const filtersRef = useRef(initialFilters);

  function startRequest() {
    requestId.current += 1;
    return requestId.current;
  }

  function isCurrentRequest(id: number) {
    return requestId.current === id;
  }

  async function filteredTypePokemons(value: string) {
    const id = startRequest();
    setLoading(true);

    const cached = await getTypesFilteredSaved(value);
    if (!isCurrentRequest(id)) return;

    if (cached) {
      setPokemons(cached.results);
      setCurrentPage(1);
      setTotalPages(cached.totalPages);
      setLoading(false);
      return;
    }

    try {
      const result = await getPokemonTypeDetailsPage(value, 1, itemsPerPage);
      if (!isCurrentRequest(id)) return;
      const summary = summaryPokemonList(result.results);
      const toFiltered: {
        count: number;
        next: string | null;
        previous: number | null;
        results: PokemonSummary[];
        totalPages: number;
        currentPage: number;
      } = {
        ...result,
        results: summary,
        next: null,
        previous: null,
        count: result.count,
        totalPages: result.totalPages,
        currentPage: result.currentPage,
      };

      setPokemons(summary);
      setTypesFilteredSaved(toFiltered, value);

      setCurrentPage(1);
      setTotalPages(result.totalPages);
    } catch {
      if (!isCurrentRequest(id)) return;
      setError('Não foi possível carregar os Pokémon.');
    } finally {
      if (isCurrentRequest(id)) setLoading(false);
    }
  }

  async function filteredCombinedPokemons(type: string, generation: string) {
    const id = startRequest();
    const key = combinedKey(type, generation);
    setLoading(true);
    setError(null);

    const cached = getCombinedFilteredSaved(key);
    if (!isCurrentRequest(id)) return;

    if (cached) {
      setPokemons(cached.results);
      setCurrentPage(1);
      setTotalPages(cached.totalPages);
      setLoading(false);
      return;
    }

    try {
      const result = await getCombinedPokemonDetailsPage(type, generation, 1, itemsPerPage);
      if (!isCurrentRequest(id)) return;

      const summary = summaryPokemonList(result.results);
      setPokemons(summary);
      setCombinedFilteredSaved(
        {
          ...result,
          results: summary,
          next: null,
          previous: null,
          currentPage: result.currentPage,
        },
        key,
      );
      setCurrentPage(1);
      setTotalPages(result.totalPages);
    } catch {
      if (!isCurrentRequest(id)) return;
      setError('Não foi possível carregar os Pokémon.');
    } finally {
      if (isCurrentRequest(id)) setLoading(false);
    }
  }

  async function filteredGenerationPokemons(value: string) {
    const id = startRequest();
    setLoading(true);

    try {
      const cached = getGenerationFilteredSaved(value);
      if (!isCurrentRequest(id)) return;

      if (cached) {
        setPokemons(cached.results);
        setCurrentPage(1);
        setTotalPages(cached.totalPages);
        return;
      }

      const result = await getPokemonGenerationDetailsPage(value, 1, itemsPerPage);
      if (!isCurrentRequest(id)) return;
      const summary = summaryPokemonList(result.results);
      const toFiltered: {
        count: number;
        next: string | null;
        previous: number | null;
        results: PokemonSummary[];
        totalPages: number;
        currentPage: number;
      } = {
        ...result,
        results: summary,
        next: null,
        previous: null,
        count: result.count,
        totalPages: result.totalPages,
        currentPage: result.currentPage,
      };

      setPokemons(summary);
      setGenerationFilteredSaved(toFiltered, value);

      setCurrentPage(1);
      setTotalPages(result.totalPages);
    } catch {
      if (!isCurrentRequest(id)) return;
      setError('Não foi possível carregar os Pokémon.');
    } finally {
      if (isCurrentRequest(id)) setLoading(false);
    }
  }

  async function handleCombinedPageChange(page: number) {
    const { type, generation } = filtersRef.current;
    const key = combinedKey(type, generation);
    const id = startRequest();
    setLoading(true);

    try {
      const cached = getCombinedFilteredSaved(key, page);
      if (!isCurrentRequest(id)) return;

      if (cached) {
        setPokemons(cached.results);
        setCurrentPage(page);
        setTotalPages(cached.totalPages);
        return;
      }

      const result = await getCombinedPokemonDetailsPage(type, generation, page, itemsPerPage);
      if (!isCurrentRequest(id)) return;

      const summary = summaryPokemonList(result.results);
      setPokemons(summary);
      setCombinedFilteredSaved(
        {
          ...result,
          results: summary,
          next: null,
          previous: null,
          count: result.count,
          totalPages: result.totalPages,
          currentPage: page,
        },
        key,
      );
      setCurrentPage(page);
    } catch {
      if (!isCurrentRequest(id)) return;
      setError('Não foi possível carregar os Pokémon.');
    } finally {
      if (isCurrentRequest(id)) setLoading(false);
    }
  }

  async function handleGenerationPageChange(page: number) {
    const generation = filtersRef.current.generation;
    const id = startRequest();
    setLoading(true);

    try {
      const cached = getGenerationFilteredSaved(generation, page);
      if (!isCurrentRequest(id)) return;

      if (cached) {
        setPokemons(cached.results);
        setCurrentPage(page);
        setTotalPages(cached.totalPages);
        return;
      }

      const result = await getPokemonGenerationDetailsPage(generation, page, itemsPerPage);
      if (!isCurrentRequest(id)) return;
      const summary = summaryPokemonList(result.results);
      const toFiltered: {
        count: number;
        next: string | null;
        previous: number | null;
        results: PokemonSummary[];
        totalPages: number;
        currentPage: number;
      } = {
        ...result,
        results: summary,
        next: null,
        previous: null,
        count: result.count,
        totalPages: result.totalPages,
        currentPage: page,
      };

      setPokemons(summary);
      setGenerationFilteredSaved(toFiltered, generation);
      setCurrentPage(page);
    } catch {
      if (!isCurrentRequest(id)) return;
      setError('Não foi possível carregar os Pokémon.');
    } finally {
      if (isCurrentRequest(id)) setLoading(false);
    }
  }

  async function handleDefaultPageChange(page: number) {
    const id = startRequest();
    setLoading(true);

    try {
      const response = await getPokemonDetails(itemsPerPage, (page - 1) * itemsPerPage, null, null);
      if (!isCurrentRequest(id)) return;

      setPokemons(summaryPokemonList(response.results));
      setCurrentPage(page);
      setTotalPages(Math.ceil(response.count / itemsPerPage));
    } catch {
      if (!isCurrentRequest(id)) return;
      setError('Não foi possível carregar os Pokémon.');
    } finally {
      if (isCurrentRequest(id)) setLoading(false);
    }
  }

  async function handlePageChange(page: number) {
    if (listSource.current === 'default') {
      await handleDefaultPageChange(page);
      return;
    }

    if (listSource.current === 'combined') {
      await handleCombinedPageChange(page);
      return;
    }

    if (listSource.current === 'generation') {
      await handleGenerationPageChange(page);
      return;
    }

    if (listSource.current !== 'type') return;

    const type = filtersRef.current.type;
    const id = startRequest();
    setLoading(true);

    try {
      const result = await getPokemonTypeDetailsPage(type, page, itemsPerPage);
      if (!isCurrentRequest(id)) return;

      const summary = summaryPokemonList(result.results);
      const toFiltered: {
        count: number;
        next: string | null;
        previous: number | null;
        results: PokemonSummary[];
        totalPages: number;
        currentPage: number;
      } = {
        ...result,
        results: summary,
        next: null,
        previous: null,
        count: result.count,
        totalPages: result.totalPages,
        currentPage: page,
      };

      setPokemons(summary);
      setTypesFilteredSaved(toFiltered, type);

      setCurrentPage(page);
    } catch {
      if (!isCurrentRequest(id)) return;
      setError('Não foi possível carregar os Pokémon.');
    } finally {
      if (isCurrentRequest(id)) setLoading(false);
    }
  }

  function applyFilters(next: typeof initialFilters) {
    filtersRef.current = next;
    setFilters(next);
    searchController.current?.abort();

    if (next.search.trim()) {
      listSource.current = 'search';
      searchController.current = new AbortController();
      listPokemons('search', next.search.trim(), searchController.current.signal);
      return;
    }

    if (next.type !== 'all' && next.generation !== 'all') {
      listSource.current = 'combined';
      filteredCombinedPokemons(next.type, next.generation);
      return;
    }

    if (next.type !== 'all') {
      listSource.current = 'type';
      filteredTypePokemons(next.type);
      return;
    }

    if (next.generation !== 'all') {
      listSource.current = 'generation';
      filteredGenerationPokemons(next.generation);
      return;
    }

    listSource.current = 'default';
    listPokemons(null, null);
  }

  const handleFilterChange = (key: string, value: string) => {
    if (key === 'reset') {
      applyFilters(initialFilters);
      return;
    }

    if ((key === 'type' || key === 'generation') && filtersRef.current.search.trim()) return;

    applyFilters({ ...filtersRef.current, [key]: value });
  };

  const switchColor = (type: string) => {
    switch (type) {
      case 'grass':
        return 'bg-tertiary-fixed text-on-tertiary-fixed';

      case 'fire':
        return 'bg-error-fixed text-on-error-fixed';

      case 'water':
        return 'bg-primary-fixed text-on-primary-fixed';

      case 'electric':
        return 'bg-yellow-300 text-yellow-950';

      case 'ice':
        return 'bg-cyan-200 text-cyan-950';

      case 'fighting':
        return 'bg-orange-300 text-orange-950';

      case 'poison':
        return 'bg-purple-300 text-purple-950';

      case 'ground':
        return 'bg-amber-300 text-amber-950';

      case 'flying':
        return 'bg-indigo-200 text-indigo-950';

      case 'psychic':
        return 'bg-pink-300 text-pink-950';

      case 'bug':
        return 'bg-lime-300 text-lime-950';

      case 'rock':
        return 'bg-stone-300 text-stone-950';

      case 'ghost':
        return 'bg-violet-300 text-violet-950';

      case 'dragon':
        return 'bg-indigo-400 text-indigo-950';

      case 'dark':
        return 'bg-gray-700 text-gray-100';

      case 'steel':
        return 'bg-slate-300 text-slate-950';

      case 'fairy':
        return 'bg-pink-200 text-pink-950';

      case 'normal':
        return 'bg-gray-200 text-gray-800';

      default:
        return 'bg-secondary-fixed text-on-secondary-fixed';
    }
  };

  async function listPokemons(key: string | null, value: string | null, signal?: AbortSignal) {
    const id = startRequest();

    try {
      setLoading(true);
      setError(null);
      const response = await getPokemonDetails(itemsPerPage, 0, key, value, signal);

      if (signal?.aborted || !isCurrentRequest(id)) return;

      setPokemons(summaryPokemonList(response.results));
      setTotalPages(Math.ceil(response.count / itemsPerPage));
      setCurrentPage(1);
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') {
        return;
      }
      if (!isCurrentRequest(id)) return;
      setError('Não foi possível carregar os Pokémon.');
    } finally {
      if (!signal?.aborted && isCurrentRequest(id)) {
        setLoading(false);
      }
    }
  }

  function summaryPokemonList(data: Pokemon[]): PokemonSummary[] {
    const list = data.map((pokemon) => ({
      id: pokemon.id.toString(),
      name: pokemon.name,
      image: pokemon.sprites.front_default ?? '',
      types: pokemon.types.map((item) => ({
        ...item,
        color: switchColor(item.type.name),
      })),
    }));
    return list;
  }

  useEffect(() => {
    const controller = new AbortController();

    listPokemons(null, null, controller.signal);

    return () => {
      controller.abort();
    };
  }, []);

  return (
    <>
      <HomeHeader />
      <PokeFilters filters={filters} onFilterChange={handleFilterChange} />

      {loading && <p>Carregando Pokémon...</p>}

      {error && <p>{error}</p>}

      {loading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Array.from({ length: 20 }).map((_, index) => (
            <CardSkeleton key={index} />
          ))}
        </div>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {pokemons.map((pokemon) => (
            <Cards key={pokemon.id} pokemon={pokemon} />
          ))}
        </div>
      )}
      <div className="flex justify-center items-center gap-4 mt-6">
        <button
          disabled={currentPage <= 1 || loading}
          onClick={() => handlePageChange(currentPage - 1)}
          className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Anterior
        </button>

        <span>
          Página {currentPage} de {totalPages}
        </span>

        <button
          disabled={currentPage >= totalPages || loading}
          onClick={() => handlePageChange(currentPage + 1)}
          className="px-4 py-2 rounded bg-blue-600 text-white disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Próxima
        </button>
      </div>
    </>
  );
}
